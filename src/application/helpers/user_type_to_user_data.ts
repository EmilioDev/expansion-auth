import { UserData } from "../../domain/entities/user";
import { UserType } from "../types/user_type";

export function UserTypeToUserData(result: UserType): UserData {
    return new UserData(
        result.id,
        result.username,
        result.is_admin,
        result.is_enabled,
        result.country,
        result.created_at,
        result.updated_at,
        result.email || undefined
    );
}