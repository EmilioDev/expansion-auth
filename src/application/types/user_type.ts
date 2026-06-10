export type UserType = {
    id: string;
    username: string;
    password_hash: string;
    email: string | null;
    is_admin: boolean;
    is_enabled: boolean;
    country: string;
    updated_at: Date;
    created_at: Date;
};

export type UpdateUserType = {
    username: string | undefined;
    password_hash: string | undefined;
    email: string | undefined;
    is_admin: boolean | undefined;
    is_enabled: boolean | undefined;
    country: string | undefined;
};