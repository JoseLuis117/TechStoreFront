import { Customer } from "../../../interfaces/users.interface";

export interface RegisterUserResponse {
    message: string,
    status: number
}
export interface VerifyResponse {
    message: string,
    status: number
}



export interface LoginResponse {
    customer: Customer;
    accessToken: string,
    message: string,
    status: number
}