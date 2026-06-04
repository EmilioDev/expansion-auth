import { User } from "../entities/user";

export interface UserRepository {
    createUser(username: string, password: string, isadmin: boolean, country?: string): Promise<User>
    getUser(nameOrEmail: string): Promise<User>
    getUserById(id: string): Promise<User>
    updateUser(user: User): Promise<User>
    deleteUser(id: string): Promise<void>
}
