import { UserData } from "./user";

export class ConnectedUser {
    constructor(
        public readonly gatewayId: number,
        public readonly connectionId: number,
        public userData: UserData
    ) {}
}