export interface ILoginRequestBody {
    email: string;
    password: string;
}

export interface IRegisterRequestBody {
    name: string;
    email: string;
    password: string;
    avatar: string
}

export interface IGetProfile {
    id: string;
    name: string;
    email: string;
    avatar: string | null;
    created_at: Date;
    updated_at: Date | null;
    deleted_at: Date | null;
}
