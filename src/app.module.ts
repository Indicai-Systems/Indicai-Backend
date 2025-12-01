import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './shared/modules/database/database.module';
import { PrismaModule } from './shared/modules/prisma/prisma.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    PrismaModule,
  ],
  exports: [ConfigModule],
})
export class AppModule {}
