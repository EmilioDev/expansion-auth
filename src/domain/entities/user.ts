export class UserData {
    constructor(
        public readonly id: string,
        public username: string,
        public is_admin: boolean,
        public is_enabled: boolean,
        public country: string,
        public created_at: Date,
        public updated_at: Date,
        public email?: string,
    ){}
}