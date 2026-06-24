import { UserData } from "../entities/user";
import { UpdateUserType } from "../../application/types/user_type";

export interface UserRepository {
    createUser(username: string, passwordhash: string, isadmin: boolean, country?: string): Promise<UserData>
    getUser(nameOrEmail: string): Promise<UserData>
    getUserById(id: string): Promise<UserData>
    updateUser(user: UpdateUserType, identifier: string): Promise<UserData>
    deleteUser(id: string): Promise<UserData>
    countAdmins(): Promise<number>
}
