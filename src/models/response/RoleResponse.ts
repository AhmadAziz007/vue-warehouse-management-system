import { Role } from "@/models/role";
import { Permission } from "@/models/permission";

export interface RolesResponse {
    Code: number;
    Status: string;
    Data: Role[];
}

export interface RoleResponse {
    Code: number;
    Status: string;
    Data: Role & { permissions: Permission[] };
}
