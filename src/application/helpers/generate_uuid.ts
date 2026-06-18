import { v4 as generate_uuid } from "uuid";

export function GenerateIdentifier(): string {
    return generate_uuid();
}