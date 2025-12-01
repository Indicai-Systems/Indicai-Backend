import { Global, Module } from '@nestjs/common';
import { SqlPrismaService } from './services/sql-prisma.service';
import { MongoPrismaService } from './services/mongo-prisma.service';

@Global()
@Module({
  providers: [SqlPrismaService, MongoPrismaService],
  exports: [SqlPrismaService, MongoPrismaService],
})
export class PrismaModule {}
