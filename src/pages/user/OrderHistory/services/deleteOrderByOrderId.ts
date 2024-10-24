export async function deleteOrderByOrderId({ id_order, token }: { id_order: number, token:string }){
    const apiUrl = import.meta.env.VITE_CONFIRMATION_DOMAIN;
    const response = await fetch(`${apiUrl}/api/customer/order`, {
        method: 'DELETE',
        body: JSON.stringify({ id_order }),
        credentials:'include',
        headers:{
            'Authorization':`Bearer ${token}`,
            'Content-Type':'application/json'
        }
    })
    const deleteResponse = await response.json();
    return deleteResponse;
}