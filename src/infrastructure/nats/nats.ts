import { NatsConnection, JSONCodec } from "nats";
import { CreateUserUseCase } from "../../application/use-cases";
import { CreateUserDTO, RegisterUserDTO } from "../../application/dto";
import { GenerateIdentifier } from "../../application/helpers/generate_uuid";

export class NatsInputManager {
    private readonly serviceID: string;
    constructor(
        private readonly nats: NatsConnection,
        private readonly createUser: CreateUserUseCase
    ) {
        this.serviceID = GenerateIdentifier();
    }

    async execute() {
        const createUserDecoder = JSONCodec<RegisterUserDTO>();

        // create user
        this.nats.subscribe(
            "input.v1.gateway.*.*.@./authentication/register",
            {
                callback: async (err, msg) => {
                    if (!err) {
                        try {
                            // first we extract the connection id and the gateway id
                            const partialSubject = (msg.subject.split("@")[0] || "").split(".");

                            if (partialSubject.length < 5) {
                                return;
                            }

                            const gateway = Number(partialSubject[3])
                            const connectionId = Number(partialSubject[4]);

                            // now we extract the auth data
                            const input = createUserDecoder.decode(msg.data);
                            // validate the username and the password

                            // then we build the final object
                            const data: CreateUserDTO = {
                                ...input,
                                connectionId,
                                gateway
                            }

                            // we store the value
                            const sessionID = await this.createUser.execute(data);
                        } 
                        catch(err) {}
                    }
                }
            }
        );
    }
}