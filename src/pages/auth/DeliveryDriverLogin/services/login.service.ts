import { LoginDeliveryDriverResponse } from "../../../../interfaces/deliveryDriver.interface";
import { LoginResponse } from "../../interfaces/authUser.interface";

export async function Login({ email, password }: { email: string, password: string }): Promise<LoginDeliveryDriverResponse> {
    const CONFIRMATION_DOMAIN = import.meta.env.VITE_CONFIRMATION_DOMAIN;

    const request = await fetch(`${CONFIRMATION_DOMAIN}/api/delivery-driver/login`, {
        body: JSON.stringify({ email, password }),
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        credentials: 'include'
    })

    const loginResponse: LoginDeliveryDriverResponse = await request.json();
    return loginResponse;
}