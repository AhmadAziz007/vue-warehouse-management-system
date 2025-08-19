import { Permission } from "@/models/permission";

export interface PermissionsResponse {
    Code: number;
    Status: string;
    Data: Permission[];
}
