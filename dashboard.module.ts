import { Module } from '@nestjs/common';

import { DashboardController } from './dashboard.controller';

import { DashboardService } from './Dashboard.service.ts';

import { PrismaModule } from './prisma.module';

@Module({

  imports: [PrismaModule],

  controllers: [DashboardController],

  providers: [DashboardService]

})
export class DashboardModule {}