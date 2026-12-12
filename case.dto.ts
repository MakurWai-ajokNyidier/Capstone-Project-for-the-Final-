import {
  IsString,
  IsInt,
  IsEnum,
  IsOptional,
  IsNumber,
  IsDateString,
  Min,
  Max,
  IsNotEmpty
} from 'class-validator';

import {
  Sex,
  CaseStatus,
  PatientOutcome
} from '@prisma/client';

export class CreateCaseDto {

  @IsString()
  @IsNotEmpty()
  patientCode: string;

  @IsOptional()
  @IsString()
  patientName?: string;

  @IsInt()
  @Min(0)
  @Max(120)
  age: number;

  @IsEnum(Sex)
  sex: Sex;

  @IsString()
  village: string;

  @IsString()
  payam: string;

  @IsString()
  facility: string;

  @IsString()
  symptoms: string;

  @IsDateString()
  onsetDate: string;

  @IsOptional()
  @IsEnum(CaseStatus)
  status?: CaseStatus;

  @IsOptional()
  @IsEnum(PatientOutcome)
  outcome?: PatientOutcome;

  @IsOptional()
  @IsNumber()
  latitude?: number;

  @IsOptional()
  @IsNumber()
  longitude?: number;

  @IsOptional()
  @IsString()
  notes?: string;

}