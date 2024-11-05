export async function updateDeliveryTimeService({ id_order, estimated_delivery_time, token }: { id_order: number, estimated_delivery_time: string, token: string }) {
    const apiUrl = import.meta.env.VITE_CONFIRMATION_DOMAIN;
    const response = await fetch(`${apiUrl}/api/admin/order/delivery-time`, {
        method: 'PATCH',
        body: JSON.stringify({ id_order, estimated_delivery_time }),
        credentials: 'include',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    })
    const deliveryTimeResponse = await response.json();
    console.log("update delivery time");
    console.log(deliveryTimeResponse);
    return deliveryTimeResponse
}