import { BaseUseCase } from "./base_use_case";

export class HashPasswordUseCase implements BaseUseCase<string, string> {
    async execute(data: string): Promise<string> {
        return data;
    }
    
}