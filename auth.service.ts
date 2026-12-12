import {
  Injectable,
  UnauthorizedException
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import { PrismaService } from './prisma.service';
import { LoginDto } from './login.dto';

import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {

  constructor(
    private prisma: PrismaService,
    private jwt: JwtService
  ) {}

  async login(dto: LoginDto) {

    const user = await this.prisma.user.findUnique({
      where: { email: dto.email }
    });

    if (!user || !user.active) {
      throw new UnauthorizedException(
        'Invalid credentials or inactive account'
      );
    }

    const validPassword = await bcrypt.compare(
      dto.password,
      user.password
    );

    if (!validPassword) {
      throw new UnauthorizedException(
        'Invalid email or password'
      );
    }

    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role
    };

    return {
      access_token: await this.jwt.signAsync(payload),

      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role
      }
    };
  }
}