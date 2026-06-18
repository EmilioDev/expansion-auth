import * as argon from "argon2";

export function HashPasword(password: string): Promise<string> {
    return new Promise<string>((resolve, reject) => {
        argon.hash(password, {
            type: argon.argon2id,
            memoryCost: 2**16,
            timeCost: 3,
            parallelism: 1
        }).then(result => resolve(result))
        .catch(err => reject(err));
    });
}