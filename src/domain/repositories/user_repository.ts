import { UserData } from "../entities/user";

export interface UserRepository {
    createUser(username: string, passwordhash: string, isadmin: boolean, country?: string): Promise<UserData>
    getUser(nameOrEmail: string): Promise<UserData>
    getUserById(id: string): Promise<UserData>
    updateUser(user: UserData): Promise<UserData>
    deleteUser(id: string): Promise<void>
}
