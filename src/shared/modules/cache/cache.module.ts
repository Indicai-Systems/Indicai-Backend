import { Module } from '@nestjs/common';
import { UserTokenRepository } from './repositories/user-token.repository';

@Module({
  providers: [UserTokenRepository],
  exports: [UserTokenRepository],
})
export class CacheModule {}
