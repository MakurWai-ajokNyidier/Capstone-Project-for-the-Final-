import { Injectable } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReportsService {

  constructor(
    private prisma: PrismaService
  ) {}

  async generateReport(start: string, end: string) {

    const startDate = new Date(start);
    const endDate = new Date(end);

    endDate.setUTCHours(23, 59, 59, 999);

    const records = await this.prisma.choleraCase.findMany({

      where: {
        reportDate: {
          gte: startDate,
          lte: endDate
        }
      },

      select: {
        patientCode: true,
        age: true,
        sex: true,
        village: true,
        payam: true,
        facility: true,
        status: true,
        outcome: true,
        reportDate: true
      }

    });

    return {
      period: {
        start,
        end
      },

      totalCases: records.length,

      deaths: records.filter(
        x => x.outcome === 'DECEASED'
      ).length,

      recovered: records.filter(
        x => x.outcome === 'RECOVERED'
      ).length,

      suspected: records.filter(
        x => x.status === 'SUSPECTED'
      ).length,

      confirmed: records.filter(
        x => x.status === 'CONFIRMED'
      ).length,

      records
    };
  }
}