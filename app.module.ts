import { Module } from '@nestjs/common';

import { ConfigModule } from '@nestjs/config';

import { PrismaModule } from './prisma.module';

import { AuthModule } from './auth.module';

import { CasesModule } from './cases.module';

import { DashboardModule } from './dashboard.module';

import { ReportsModule } from './reports.module';

import { AlertsModule } from './alert.module';

import { UsersModule } from './users.module';

@Module({

  imports: [

    ConfigModule.forRoot({
      isGlobal: true
    }),

    PrismaModule,

    AuthModule,

    CasesModule,

    DashboardModule,

    ReportsModule,

    AlertsModule,

    UsersModule

  ]

})
export class AppModule {}