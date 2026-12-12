import {
  Controller,
  Get,
  Query,
  UseGuards
} from '@nestjs/common';

import { ReportsService } from './reports.service';

import { JwtAuthGuard } from './jwt.auth.guard';

@Controller('reports')

@UseGuards(JwtAuthGuard)

export class ReportsController {

  constructor(
    private reportsService: ReportsService
  ) {}

  @Get()
  generate(
    @Query('start') start: string,
    @Query('end') end: string
  ) {

    return this.reportsService.generateReport(
      start,
      end
    );
  }
}