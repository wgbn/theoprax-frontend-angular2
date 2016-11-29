export interface User {
    id:             number;
    email:          string;
    password:       string;
    remember_token: string;
    deleted_at:     Date;
    created_at:     Date;
    updated_at:     Date;
}
