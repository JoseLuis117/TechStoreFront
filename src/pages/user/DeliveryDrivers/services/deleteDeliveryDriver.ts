export async function deleteDeliveryDriverService({ id_driver, token }: { id_driver: number, token: string}) {
    const apiUrl = import.meta.env.VITE_CONFIRMATION_DOMAIN;
    const response = await fetch(`${apiUrl}/api/admin/delivery-driver`, {
        body: JSON.stringify({id_driver}),
        method:'DELETE',
        credentials:'include',
        headers:{
            'Authorization':`Bearer ${token}`,
            'Content-Type':'application/json'
        }
    })
    console.log("Response in delete")
    const deleteDriverResponse =await response.json();
    console.log(deleteDriverResponse);
    return deleteDriverResponse;
}