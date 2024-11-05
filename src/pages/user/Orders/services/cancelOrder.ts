export async function cancelOrderService({ id_order, token }: { id_order: number, token:string }) {
    const apiUrl = import.meta.env.VITE_CONFIRMATION_DOMAIN;
    const response = await fetch(`${apiUrl}/api/admin/order`,{
        method:'PATCH',
        body:JSON.stringify({id_order}),
        credentials:'include',
        headers:{
            'Authorization':`Bearer ${token}`,
            'Content-Type':'application/json'
        },
    })
    const cancelOrderResponse = await response.json();
    console.log(cancelOrderResponse);
    return cancelOrderResponse;
}