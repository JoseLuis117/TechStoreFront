import { Order } from "../../../../interfaces/orders.interface";

export async function getOrdersByCustomerId({token}:{token:string}):Promise<Order[] | string>{
    const apiUrl = import.meta.env.VITE_CONFIRMATION_DOMAIN;

    const response = await fetch(`${apiUrl}/api/customer/orders`,{
        method:'GET',
        headers:{
            'Authorization':`Bearer ${token}`,
            'Content-Type':'application/json'
        },
        credentials:'include'
    })
    const data = await response.json();
    if(Array.isArray(data)){
        const orders:Order[] = data;
        return orders;
    }
    return data.accessToken;
}