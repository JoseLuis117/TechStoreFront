import { LoginResponse } from "../../interfaces/authUser.interface";

export async function Login({ email, password }: { email: string, password: string }): Promise<LoginResponse> {
    const CONFIRMATION_DOMAIN = import.meta.env.VITE_CONFIRMATION_DOMAIN;

    const request = await fetch(`${CONFIRMATION_DOMAIN}/api/auth/login`, {
        body: JSON.stringify({ email, password }),
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        credentials: 'include'
    })

    const loginResponse: LoginResponse = await request.json();
    return loginResponse;
}