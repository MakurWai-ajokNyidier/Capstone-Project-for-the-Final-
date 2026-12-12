import { Module } from '@nestjs/common';

import { AlertsController } from './alert.controller.ts';

import { AlertsService } from './alert.service';

import { PrismaModule } from './prisma.module.ts';

@Module({

  imports: [PrismaModule],

  controllers: [AlertsController],

  providers: [AlertsService]

})
export class AlertsModule {}