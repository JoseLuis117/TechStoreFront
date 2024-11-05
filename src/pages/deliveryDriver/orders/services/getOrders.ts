export async function getOrders({ token, id_driver }: { token: string, id_driver: number }) {
    const apiUrl = import.meta.env.VITE_CONFIRMATION_DOMAIN;
    const response = await fetch(`${apiUrl}/api/delivery-driver/orders?id_driver=${id_driver}`,{
        method:'GET',
        credentials:'include',
        headers:{
            'Authorization':`Bearer ${token}`,
            'Content-Type':'application/jon'
        }
    })
    const ordersReponse = await response.json();
    return ordersReponse;
}