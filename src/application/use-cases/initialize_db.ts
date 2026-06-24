import { BaseUseCase } from "./base_use_case";
import { UserRepository } from "../../domain/repositories/user_repository";
import { HashPasword } from "../helpers";

export class InitializeDbUseCase implements BaseUseCase<undefined, void> {
    constructor(private readonly repo: UserRepository) {}

    async execute(): Promise<void> {
        const admins = await this.repo.countAdmins();

        if(admins === 0) {
            const username: string = process.env.ADMIN_NAME || "bismarck";
            const password: string = process.env.ADMIN_PASSWORD || "a_R3ally+secured@p4ssw0rD.";
            const country: string = process.env.ADMIN_COUNTRY || "Zimbawe";
            const password_hash: string = await HashPasword(password);

            console.log("\n\nusername: %s\npassword: %s\n", username, password);

            await this.repo.createUser(username, password_hash, true, country);
        } else {
            console.log("no default admin added");
        }
    }
    
}