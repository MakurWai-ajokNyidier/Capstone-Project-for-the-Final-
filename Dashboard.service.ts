import { Injectable } from '@nestjs/common';

import {
  PatientOutcome,
  CaseStatus
} from '@prisma/client';

import { PrismaService } from './prisma.service';

@Injectable()
export class DashboardService {

  constructor(
    private prisma: PrismaService
  ) {}

  async getStatistics() {

    const [
      affected,
      deaths,
      recovered,
      treatment,
      confirmed,
      suspected,
      locations
    ] = await Promise.all([

      // All registered cases
      this.prisma.choleraCase.count(),

      // Deaths
      this.prisma.choleraCase.count({
        where: {
          outcome: PatientOutcome.DECEASED
        }
      }),

      // Recovered patients
      this.prisma.choleraCase.count({
        where: {
          outcome: PatientOutcome.RECOVERED
        }
      }),

      // Patients receiving treatment
      this.prisma.choleraCase.count({
        where: {
          outcome: PatientOutcome.UNDER_TREATMENT
        }
      }),

      // Confirmed cases
      this.prisma.choleraCase.count({
        where: {
          status: CaseStatus.CONFIRMED
        }
      }),

      // Suspected cases
      this.prisma.choleraCase.count({
        where: {
          status: CaseStatus.SUSPECTED
        }
      }),

      // Cases grouped by village
      this.prisma.choleraCase.groupBy({
        by: ['village'],
        _count: {
          id: true
        }
      })

    ]);

    return {

      affected,
      deaths,
      recovered,
      treatment,
      confirmed,
      suspected,

      locations: locations.map((location: {
        village: string | null;
        _count: { id: number };
      }) => ({
        village: location.village,
        total: location._count.id
      }))

    };
  }

  // Daily case statistics for trend analysis
  async getDailyTrends() {

    const cases = await this.prisma.choleraCase.findMany({
      select: {
        reportDate: true,
        status: true
      },
      orderBy: {
        reportDate: 'asc'
      }
    });

    const grouped: Record<string, number> = {};

    for (const item of cases) {

      const date = item.reportDate
        .toISOString()
        .slice(0, 10);

      if (!grouped[date]) {
        grouped[date] = 0;
      }

      grouped[date]++;
    }

    return Object.entries(grouped).map(
      ([date, total]) => ({
        date,
        total
      })
    );
  }
}