import { CreateUserDTO } from "../dto/create_user_dto";
import { UserRepository } from "../../domain/repositories/user_repository";
import { CachePort } from "../ports/cache_port";
import { BaseUseCase } from "./base_use_case";
import { HashPasswordUseCase } from "./hash_password";
import { ConnectedUser } from "../../domain/entities/connected_user";


export class CreateUserUseCase implements BaseUseCase<CreateUserDTO, string> {
    private readonly hasher: HashPasswordUseCase;
    constructor(
        private readonly userRepo: UserRepository,
        private readonly cache: CachePort
    ) {
        this.hasher = new HashPasswordUseCase();
    }

    async execute(data: CreateUserDTO): Promise<string> {
        try {
            let hash = await this.hasher.execute(data.password);
            let user = await this.userRepo.createUser(data.username, hash, data.isAdmin === true, data.country);

            let id = this.generateSessionIdentifier();

            await this.cache.set(id, JSON.stringify(new ConnectedUser(data.gateway, data.connectionId, user)));

            return id;
        }
        catch(err) {
            throw new Error("user creation failed");
        }
    }

    generateSessionIdentifier(): string {
        return "session-identifier-01";
    }
}