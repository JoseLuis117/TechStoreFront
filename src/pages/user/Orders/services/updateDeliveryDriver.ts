export async function updateDeliveryDriver({order_id, delivery_driver_id, token}:{order_id:number, delivery_driver_id:number, token:string}):Promise<string>{
    const apiUrl = import.meta.env.VITE_CONFIRMATION_DOMAIN;
    const response = await fetch(`${apiUrl}/api/admin/delivery-driver/order`,{
        method:'PATCH',
        body:JSON.stringify({id_order:order_id, delivery_driver_id}),
        headers:{
            'Authorization':`Bearer ${token}`,
            'Content-Type':'application/json'
        },
        credentials:'include'
    })
    const updateDeliveryDriveResponse = await response.json();
    if(updateDeliveryDriveResponse.message){
        return updateDeliveryDriveResponse.message;
    }
    return updateDeliveryDriveResponse.accessToken;
}