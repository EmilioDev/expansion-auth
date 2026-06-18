import * as argon from "argon2";

export function VerifyPassword(candidatePassword: string, passwordHash: string): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
        argon.verify(passwordHash, candidatePassword)
        .then(result => resolve(result))
        .catch(err => reject(err));
    })
}