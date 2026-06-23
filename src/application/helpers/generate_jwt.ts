import { sign } from "jsonwebtoken";
import { AuthenticationPair } from "../dto";

export function GenerateJsonWebToken(key: string): AuthenticationPair {
    const token = sign(
        { key }, 
        process.env.JWT_SECRET || "token-secret",
        { expiresIn: '5m', });

    const refresh = sign(
        { key }, 
        process.env.JWT_REFRESH || "refresh-secret",
        { expiresIn: '1y', });

    return { token, refresh };
}