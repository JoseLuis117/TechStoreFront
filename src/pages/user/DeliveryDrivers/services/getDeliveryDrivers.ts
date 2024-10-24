import { DeliveryDrivers } from "../../../../interfaces/deliveryDrivers.interface";

export async function getDeliveryDrivers({ token, status }: { token: string, status?:number }): Promise<DeliveryDrivers[] | string> {
    const apiUrl = import.meta.env.VITE_CONFIRMATION_DOMAIN;
    const endpoint = `${apiUrl}/api/delivery-drivers?${status?'status='+status:''}`;
    const response = await fetch(endpoint, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        credentials: 'include'
    })
    const deliveryDriversResponse = await response.json();
    if (Array.isArray(deliveryDriversResponse)) {
        const deliveryDrivers: DeliveryDrivers[] = deliveryDriversResponse;
        return deliveryDrivers;
    }
    const accessToken: string = deliveryDriversResponse.accessToken;
    return accessToken;
}