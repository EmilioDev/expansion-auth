import { NatsConnection, JSONCodec, NatsError, Msg } from "nats";
import { 
    CreateUserUseCase, 
    InitializeDbUseCase
} from "../../application/use-cases";
import { CreateUserDTO, RegisterUserDTO } from "../../application/dto";
import { 
    GenerateIdentifier, 
    ConcatenateStrings,
    ValidateUsernameAndPassword,
    GenerateJsonWebToken,
} from "../../application/helpers";

export class NatsInputManager {
    private readonly serviceID: string;
    constructor(
        private readonly nats: NatsConnection,
        private readonly createUser: CreateUserUseCase,
        private readonly initializeDB: InitializeDbUseCase,
    ) {
        this.serviceID = GenerateIdentifier();
    }

    async execute() {
        // we first initialize the db
        await this.initializeDB.execute();

        // create user
        this.nats.subscribe(
            "input.v1.gateway.*.*.@./authentication/register",
            {
                queue: "register",
                callback: this.register
            }
        );
    }

    // ==== subscribers ====

    // register
    async register(err: NatsError | null, msg: Msg) {
        if (!err) {
            const createUserDecoder = JSONCodec<RegisterUserDTO>();

            // first we extract the connection id and the gateway id
            const partialSubject = (msg.subject.split("@")[0] || "").split(".");

            if (partialSubject.length < 5) {
                return;
            }

            const gateway = Number(partialSubject[3]); // gateway
            const connectionId = Number(partialSubject[4]); // connection id

            try {
                // now we extract the auth data
                const input = createUserDecoder.decode(msg.data);

                // validate the username and the password
                if(!ValidateUsernameAndPassword(input.username, input.password)) {
                    this.invalidUserOrPassword(connectionId, gateway);
                    return;
                }

                // then we build the final object
                const data: CreateUserDTO = {
                    ...input,
                    connectionId,
                    gateway
                }

                // we store the value
                const sessionID = await this.createUser.execute(data);

                // we generate the token
                const token = GenerateJsonWebToken(sessionID);

                // and then we publish it
                this.publishToSpecificGateway(gateway, connectionId, JSON.stringify(token));
            } 
            catch(err) {
                this.invalidUserOrPassword(connectionId, gateway);
            }
        }
    }

    // ==== helpers ====

    // publish specific message to a specific gateway
    publishToSpecificGateway(gatewayID: number, connectionID: number, content: string) {
        this.nats.publish(
            ConcatenateStrings(["output.v1.authentication.", gatewayID.toString(), ".", connectionID.toString(), ".@./authentication/messages/", connectionID.toString()]),
            content
        )
    }

    // publishes a message to all gateways
    publishToAllGateways(content: string) {
        this.nats.publish(// fix this
            ConcatenateStrings(["output.v1.authentication.", this.serviceID, ".@./authentication/messages"]),
            content
        );
    }

    // publishes to a specific user the "invalid user or password" error
    invalidUserOrPassword(connectionID: number, gatewayID: number) {
        this.publishToSpecificGateway(gatewayID, connectionID, "{ message: Invalid user or password }")
    }
}