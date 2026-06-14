import Redis from 'ioredis';
import { CachePort } from '../../application/ports/cache_port';

export class RedisCacheService implements CachePort {
    private redis: Redis;

    constructor() {
        this.redis = new Redis({
            host: process.env.REDIS_HOST,
            port: Number(process.env.REDIS_PORT),
            retryStrategy: (times) => {
                const delay = Math.min(times*50, 2000);
                return delay;
            }
        });
    }

    async set(key: string, value: string): Promise<boolean> {
        try {
            await this.redis.set(key, value);
            return true;
        } catch(_) {}

        return false;
    }

    async get(key: string): Promise<string | null> {
        try {
            let result = await this.redis.get(key);
            return result;
        } catch(_) {}

        return null;
    }

    async disconnect(): Promise<void> {
        await this.redis.quit();
    }
}