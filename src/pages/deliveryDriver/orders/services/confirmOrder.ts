export async function confirmOrder({ id_order, token }: { id_order: number, token: string }) {
    const apiUrl = import.meta.env.VITE_CONFIRMATION_DOMAIN;
    const response = await fetch(`${apiUrl}/api/delivery-driver/order/status`, {
        method:'PATCH',
        body: JSON.stringify({ id_order }),
        credentials: 'include',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
    })
    const orderResponse = await response.json();
    return orderResponse;
}