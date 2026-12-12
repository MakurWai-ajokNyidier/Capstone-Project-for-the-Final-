import {
  Injectable,
  NotFoundException
} from '@nestjs/common';

import { PrismaService } from './prisma.service';

import { CreateCaseDto } from './case.dto';

@Injectable()
export class CasesService {

  constructor(
    private prisma: PrismaService
  ) {}

  // Register a new cholera case
  async create(dto: CreateCaseDto, userId: number) {

    return this.prisma.choleraCase.create({

      data: {
        ...dto,

        onsetDate: new Date(dto.onsetDate),

        reportedById: userId
      }

    });
  }

  // Display all registered cases
  async findAll() {

    return this.prisma.choleraCase.findMany({

      include: {
        reportedBy: {
          select: {
            fullName: true
          }
        }
      },

      orderBy: {
        reportDate: 'desc'
      }

    });
  }

  // Display an individual case
  async findOne(id: number) {

    const record = await this.prisma.choleraCase.findUnique({
      where: { id }
    });

    if (!record) {
      throw new NotFoundException('Case not found');
    }

    return record;
  }

  // Update patient information and outcome
  async update(id: number, data: Partial<CreateCaseDto>) {

    await this.findOne(id);

    return this.prisma.choleraCase.update({

      where: { id },

      data: {
        ...data,

        ...(data.onsetDate && {
          onsetDate: new Date(data.onsetDate)
        })
      }

    });
  }

  // Delete an incorrect record
  async remove(id: number) {

    await this.findOne(id);

    return this.prisma.choleraCase.delete({
      where: { id }
    });
  }

}