import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
  BadRequestException
} from '@nestjs/common';

import { AlertsService } from './alert.service.ts';

import { JwtAuthGuard } from './jwt.auth.guard.ts';

import { RolesGuard } from './role.guard.ts';

import { Roles } from './role.decorator.ts';

class CreateAlertDto {
  title!: string;
  message!: string;
  severity!: string;
  location!: string;
}

function validateCreateAlert(data: CreateAlertDto) {
  if (
    typeof data?.title !== 'string' || data.title.trim() === '' ||
    typeof data?.message !== 'string' || data.message.trim() === '' ||
    typeof data?.location !== 'string' || data.location.trim() === ''
  ) {
    throw new BadRequestException('title, message, and location must be non-empty strings');
  }

  if (!['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'].includes(data.severity)) {
    throw new BadRequestException('Invalid severity');
  }
}

@Controller('alerts')

@UseGuards(JwtAuthGuard)

export class AlertsController {

  constructor(
    private alertsService: AlertsService
  ) {}

  @Get()
  findAll() {
    return this.alertsService.findAll();
  }

  @Post()
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  // @ts-ignore - NestJS parameter decorators require experimentalDecorators in tsconfig.json
  create(@Body() data: CreateAlertDto) {
    validateCreateAlert(data);
    return this.alertsService.create(data);
  }

  @Patch(':id/resolve')
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  resolve(
    // @ts-ignore - NestJS parameter decorators require experimentalDecorators in tsconfig.json
    @Param('id', ParseIntPipe) id: number
  ) {
    return this.alertsService.resolve(id);
  }
}