import { RepositoryInterface } from '../interfaces';
import { CacheService } from '../services';

type userTokenKey = `user:token:${string}`;
export class UserTokenRepository implements RepositoryInterface<
  userTokenKey,
  string
> {
  constructor(private readonly cacheService: CacheService) {}

  async get(key: userTokenKey): Promise<string | null> {
    return await this.cacheService.redisClient.get(key);
  }

  async set(
    key: userTokenKey,
    value: string,
    seconds?: number,
  ): Promise<string | null> {
    return await this.cacheService.redisClient.set(
      key,
      value,
      ...(seconds ? [{ EX: seconds }] : []),
    );
  }
}
