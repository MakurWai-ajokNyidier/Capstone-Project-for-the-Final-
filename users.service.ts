import {
  Injectable,
  ConflictException,
  NotFoundException
} from '@nestjs/common';

import { PrismaService } from './prisma.service';

import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {

  constructor(
    private prisma: PrismaService
  ) {}

  // Administrator creates a new user
  async create(data: any) {

    const existing = await this.prisma.user.findUnique({
      where: {
        email: data.email
      }
    });

    if (existing) {
      throw new ConflictException('Email already exists');
    }

    const password = await bcrypt.hash(
      data.password,
      12
    );

    const user = await this.prisma.user.create({

      data: {
        fullName: data.fullName,
        email: data.email,
        password,
        role: data.role
      }

    });

    const { password: hidden, ...result } = user;

    return result;
  }

  // Display all users
  async findAll() {

    return this.prisma.user.findMany({

      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        active: true,
        createdAt: true
      }

    });
  }

  // Activate or deactivate a user
  async updateStatus(id: number, active: boolean) {

    const user = await this.prisma.user.findUnique({
      where: { id }
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.prisma.user.update({

      where: { id },

      data: { active },

      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        active: true
      }

    });
  }
}