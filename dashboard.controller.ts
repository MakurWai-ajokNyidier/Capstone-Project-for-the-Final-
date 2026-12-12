import {
  Controller,
  Get,
  UseGuards
} from '@nestjs/common';

import { DashboardService } from './Dashboard.service.ts';

import { JwtAuthGuard } from './jwt.auth.guard.ts';

@Controller('dashboard')

@UseGuards(JwtAuthGuard)

export class DashboardController {

  constructor(
    private dashboardService: DashboardService
  ) {}

  @Get('statistics')
  statistics() {
    return this.dashboardService.getStatistics();
  }

  @Get('trends')
  trends() {
    return this.dashboardService.getDailyTrends();
  }

}