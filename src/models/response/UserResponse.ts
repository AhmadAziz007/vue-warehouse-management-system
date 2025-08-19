import { User } from "@/models/user";

export interface Meta {
    last_page: number;
    page: number;
    total: number;
}

export interface UsersResponse {
    Code: number;
    Status: string;
    Data: User[];
    Meta: Meta;
}

export interface UserResponse {
    Code: number;
    Status: string;
    Data: User;
}