import { NatsConnection, JSONCodec } from "nats";
import { CreateUserUseCase } from "../../application/use-cases";
import { CreateUserDTO } from "../../application/dto/create_user_dto";

export class NatsInputManager {
    constructor(
        private readonly nats: NatsConnection,
        private readonly createUser: CreateUserUseCase
    ) {}

    async execute() {
        const createUserDecoder = JSONCodec<CreateUserDTO>();

        // create user
        this.nats.subscribe(
            "input.v1.gateway.*.*.@./authentication/register",
            {
                callback: async (err, msg) => {
                    if (!err) {
                        try {
                            const data = createUserDecoder.decode(msg.data);
                            delete(data.isAdmin);

                            await this.createUser.execute(data);
                        } 
                        catch(err) {}
                    }
                }
            }
        );
    }
}