import { Order } from "../../../../interfaces/orders.interface";

export async function getAllOrders({accessToken}:{accessToken:string}):Promise<Order[] | string>{
    const apiUrl = import.meta.env.VITE_CONFIRMATION_DOMAIN;
    const response = await fetch(`${apiUrl}/api/orders`,{
        method:'GET',
        headers:{
            'Authorization':`Bearer ${accessToken}`,
            'Content-Type':'application/json'
        },
        credentials:'include'
    })
    const responseGetAllOrders = await response.json();
    if(Array.isArray(responseGetAllOrders)){
        return responseGetAllOrders
    }
    return responseGetAllOrders.accessToken;
}