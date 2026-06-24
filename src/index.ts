import 'dotenv/config';
import { NatsInputManager } from './infrastructure/nats/nats';
import { createNatsConnection } from './infrastructure/nats/create_nats_connection';
import { 
    CreateUserUseCase, 
    InitializeDbUseCase
} from './application/use-cases';
import { PgUserRepository } from './infrastructure/postgres/pg_user_repo';
import { RedisCacheService } from './infrastructure/redis/redis';

async function bootstrap() {
    try {
        // storage
        const database = new PgUserRepository();
        const cache = new RedisCacheService();

        // use cases
        const initializeDB = new InitializeDbUseCase(database);
        const createUser = new CreateUserUseCase(database, cache);

        //nats
        const natsConnection = await createNatsConnection();
        const natsManager = new NatsInputManager(
            natsConnection,
            createUser,
            initializeDB
        );

        console.log("hello, expansion");
        await natsManager.execute();
    } 
    catch(_) {}
}

bootstrap();