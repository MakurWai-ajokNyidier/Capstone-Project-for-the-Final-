import { Module } from '@nestjs/common';

import { CasesController } from './cases.controller';
import { CasesService } from './cases.service';

import { PrismaModule } from './prisma.module.ts';

@Module({

  imports: [PrismaModule],

  controllers: [CasesController],

  providers: [CasesService]

})
export class CasesModule {}