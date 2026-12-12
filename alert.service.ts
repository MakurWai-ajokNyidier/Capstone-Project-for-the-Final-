import {
  Injectable,
  NotFoundException
} from '@nestjs/common';

import { PrismaService } from './prisma.service';

@Injectable()
export class AlertsService {

  constructor(
    private prisma: PrismaService
  ) {}

  // Create a new alert
  create(data: any) {

    return this.prisma.alert.create({
      data
    });
  }

  // Display all alerts
  findAll() {

    return this.prisma.alert.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });
  }

  // Resolve an alert
  async resolve(id: number) {

    const alert = await this.prisma.alert.findUnique({
      where: { id }
    });

    if (!alert) {
      throw new NotFoundException('Alert not found');
    }

    return this.prisma.alert.update({

      where: { id },

      data: {
        resolved: true
      }

    });
  }
}