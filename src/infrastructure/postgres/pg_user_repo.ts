import { UserRepository } from "../../domain/repositories/user_repository";
import { UserData } from "../../domain/entities/user";
import { db } from "./client";
import { users } from "./schema";
import { eq, count } from "drizzle-orm";
import { UserType, UpdateUserType } from "../../application/types/user_type";
import { UserTypeToUserData } from "../../application/helpers/user_type_to_user_data";

export class PgUserRepository implements UserRepository {
    private readonly defaultUser: UserType;
    constructor() {
        this.defaultUser = {
                        id: "",
                        username: "",
                        password_hash: "",
                        email: null,
                        is_admin: false,
                        is_enabled: false,
                        country: "",
                        updated_at: new Date(),
                        created_at: new Date(),
                    };
    }

    createUser(username: string, passwordhash: string, isadmin: boolean, country?: string): Promise<UserData> {
        return new Promise<UserData>((resolve, reject) => {
            db.insert(users).values({
                username: username,
                password_hash: passwordhash,
                is_admin: isadmin,
                country: country
            }).returning().then(res => {
                if (res.length > 0) {
                    let result = res[0] || this.defaultUser;
                    resolve(UserTypeToUserData(result));
                } else {
                    reject(new Error("user creation failed"))
                }
            })
            .catch(err => reject(err))
        });
    }

    getUser(nameOrEmail: string): Promise<UserData> {
        return new Promise<UserData>(async (resolve, reject) => {
            if (nameOrEmail.includes("@")) {
                const res = await db.select()
                .from(users)
                .where(eq(users.email, nameOrEmail));

                if (res.length > 0) {
                    let result = res[0] || this.defaultUser;
                    resolve(UserTypeToUserData(result));
                } else {
                    reject(new Error("user does not exists"))
                }
            } else {
                const res = await db.select()
                .from(users)
                .where(eq(users.username, nameOrEmail));

                if (res.length > 0) {
                    let result = res[0] || this.defaultUser;
                    resolve(UserTypeToUserData(result));
                } else {
                    reject(new Error("user does not exists"))
                }
            }
        });
    }

    getUserById(id: string): Promise<UserData> {
        return new Promise<UserData>(async (resolve, reject) => {
            const res = await db.select()
            .from(users)
            .where(eq(users.id, id));

            if (res.length > 0) {
                let result = res[0] || this.defaultUser;
                resolve(UserTypeToUserData(result));
            } else {
                reject(new Error("user does not exists"))
            }
        });
    }

    updateUser(user: UpdateUserType, identifier: string): Promise<UserData> {
        return new Promise<UserData>(async (resolve, reject) => {
            const res = await db.update(users).set(user).where(eq(users.id, identifier)).returning();

            if (res.length > 0) {
                let result = res[0] || this.defaultUser;
                resolve(UserTypeToUserData(result));
            } else {
                reject(new Error("user does not exists"))
            }
        });
    }

    deleteUser(id: string): Promise<UserData> {
        return new Promise<UserData>(async (resolve, reject) => {
            const res = await db.delete(users).where(eq(users.id, id)).returning();

            if (res.length > 0) {
                let result = res[0] || this.defaultUser;
                resolve(UserTypeToUserData(result));
            } else {
                reject(new Error("user does not exists"))
            }
        });
    }

    countAdmins(): Promise<number> {
        return new Promise<number>((resolve, reject) => {
            db.select().from(users).where(eq(users.is_admin, true))
            .then(res => resolve(res.length))
            .catch(err => reject(err));
        });
    }
}
