import { Module } from '@nestjs/common';
import { CacheService } from 'src/shared/modules/cache/services';
import { DatabaseModule } from 'src/shared/modules/database/database.module';

@Module({
  imports: [DatabaseModule, CacheService],
})
export class AuthModule {}
