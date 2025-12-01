import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, RedisClientType } from 'redis';

@Injectable()
export class CacheService implements OnModuleInit, OnModuleDestroy {
  public redisClient: RedisClientType;
  constructor(private readonly configService: ConfigService) {
    this.redisClient = createClient({
      username: this.configService.get<string>('REDIS_USER'),
      password: this.configService.get<string>('REDIS_PASSWORD'),
      socket: {
        host: this.configService.get<string>('REDIS_HOST'),
        port: this.configService.get<number>('REDIS_PORT'),
      },
    });
  }

  async onModuleInit() {
    await this.redisClient.connect();
  }

  onModuleDestroy() {
    this.redisClient.quit();
  }
}
