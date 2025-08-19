export interface Role {
    id: number;
    name: string;
}

export class User {
    constructor(
        public id : number,
        public first_name: string,
        public last_name: string,
        public email: string,
        public role_id: number,
        public role?: Role
    ) {
    }
}