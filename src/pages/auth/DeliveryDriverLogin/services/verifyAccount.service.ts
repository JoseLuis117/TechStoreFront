import { VerifyResponse } from "../../interfaces/authUser.interface";

export async function verifyAccount({ token, endpoint }: { token: string, endpoint: string }): Promise<VerifyResponse> {
    const CONFIRMATION_DOMAIN = import.meta.env.VITE_CONFIRMATION_DOMAIN;
    const res = await fetch(`${CONFIRMATION_DOMAIN}${endpoint}`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`
        }
    })
    const verifyAccountResponse: VerifyResponse = await res.json();
    return verifyAccountResponse;
}