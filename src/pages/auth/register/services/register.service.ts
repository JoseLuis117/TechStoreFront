import { RegisterUserResponse } from "../../interfaces/authUser.interface";

export interface RegisterUserProps {
    first_name: string,
    last_name: string,
    password: string;
    email: string;
}

export async function registerUserService({ first_name, last_name, password, email }: RegisterUserProps): Promise<RegisterUserResponse> {
    const CONFIRMATION_DOMAIN = import.meta.env.VITE_CONFIRMATION_DOMAIN;
    const response = await fetch(`${CONFIRMATION_DOMAIN}/api/auth/register`, {
        method: 'POST',
        body: JSON.stringify({ first_name, last_name, password, email }),
        headers: {
            'Content-Type': 'application/json'
        }
    });

    const registrationResponse: RegisterUserResponse = await response.json();
    return registrationResponse;
}