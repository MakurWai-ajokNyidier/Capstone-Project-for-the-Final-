import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
  Req
} from '@nestjs/common';

import { CasesService } from './cases.service.ts';

import { CreateCaseDto } from './case.dto.ts';

import { JwtAuthGuard } from './jwt.auth.guard.ts';

import { Roles } from './role.decorator.ts';
import { RolesGuard } from './role.guard.ts';

@Controller('cases')

@UseGuards(JwtAuthGuard)

export class CasesController {

  constructor(
    private casesService: CasesService
  ) {}

  @Post()
  @UseGuards(RolesGuard)
  @Roles('ADMIN', 'HEALTH_WORKER')
  create(
    @Body() dto: CreateCaseDto,
    @Req() req: any
  ) {

    return this.casesService.create(
      dto,
      req.user.userId
    );
  }

  @Get()
  findAll() {
    return this.casesService.findAll();
  }

  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number
  ) {
    return this.casesService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles('ADMIN', 'HEALTH_WORKER')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: Partial<CreateCaseDto>
  ) {

    return this.casesService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  remove(
    @Param('id', ParseIntPipe) id: number
  ) {

    return this.casesService.remove(id);
  }

}