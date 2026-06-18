import { CreateUserDTO } from "../dto/create_user_dto";
import { UserRepository } from "../../domain/repositories/user_repository";
import { CachePort } from "../ports/cache_port";
import { BaseUseCase } from "./base_use_case";
import { ConnectedUser } from "../../domain/entities/connected_user";
import { 
    GenerateIdentifier, 
    HashPasword 
} from "../helpers";


export class CreateUserUseCase implements BaseUseCase<CreateUserDTO, string> {
    constructor(
        private readonly userRepo: UserRepository,
        private readonly cache: CachePort
    ) {}

    async execute(data: CreateUserDTO): Promise<string> {
        try {
            let hash = await HashPasword(data.password);
            let user = await this.userRepo.createUser(data.username, hash, data.isAdmin === true, data.country);

            let id = GenerateIdentifier();

            await this.cache.set(id, JSON.stringify(new ConnectedUser(data.gateway, data.connectionId, user)));

            console.log(user);

            return id;
        }
        catch(err) {
            throw new Error("user creation failed");
        }
    }

    
}