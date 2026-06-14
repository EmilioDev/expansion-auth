import { connect, NatsConnection, credsAuthenticator } from "nats";
import { readFileSync, existsSync } from "fs";

// recommended to use a path set in the environment
export async function createNatsConnection(): Promise<NatsConnection> {
    return new Promise((resolve, reject) => {
        const pathToCredsFile = process.env.NATS_CERT_FILE || "";

        try {
            if (pathToCredsFile.length > 0 && existsSync(pathToCredsFile)) {
                let credsContent = readFileSync(pathToCredsFile);

                connect({
                    servers: process.env.NATS_URL || "nats://localhost:4222",
                    authenticator: credsAuthenticator(credsContent)
                }).then(res => resolve(res))
                .catch(err => reject(err));
            } else {
                connect({
                    servers: process.env.NATS_URL || "nats://localhost:4222",
                }).then(res => resolve(res))
                .catch(err => reject(err));
            }
        } catch(err) {
            reject(err);
        }
    });
}
