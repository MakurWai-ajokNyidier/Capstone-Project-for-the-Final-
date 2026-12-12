import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  ParseIntPipe,
  UseGuards
} from '@nestjs/common';

import {
  IsEmail,
  IsString,
  IsEnum,
  MinLength,
  IsBoolean
} from 'class-validator';

import { UserRole } from '@prisma/client';

import { UsersService } from './users.service';

import { JwtAuthGuard } from './jwt.auth.guard';

import { RolesGuard } from './role.guard';

import { Roles } from './role.decorator';

class CreateUserDto {

  @IsString()
  fullName: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(10)
  password: string;

  @IsEnum(UserRole)
  role: UserRole;
}

class UpdateUserStatusDto {

  @IsBoolean()
  active: boolean;
}

@Controller('users')

@UseGuards(JwtAuthGuard, RolesGuard)

@Roles('ADMIN')

export class UsersController {

  constructor(
    private usersService: UsersService
  ) {}

  @Post()
  create(@Body() data: CreateUserDto) {
    return this.usersService.create(data);
  }

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateUserStatusDto
  ) {
    return this.usersService.updateStatus(
      id,
      data.active
    );
  }
}