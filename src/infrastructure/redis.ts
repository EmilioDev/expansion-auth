import Redis from 'ioredis';

export class CacheService {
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

    async disconnect(): Promise<void> {
        await this.redis.quit();
    }
}