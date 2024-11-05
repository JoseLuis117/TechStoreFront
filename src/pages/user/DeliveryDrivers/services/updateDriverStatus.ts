export async function updateDriverStatusService({ id_driver, id_driver_status, token }: { id_driver: number, id_driver_status: number, token: string }) {
    const apiUrl = import.meta.env.VITE_CONFIRMATION_DOMAIN;
    const response = await fetch(`${apiUrl}/api/admin/drivers-status`, {
        method: 'PATCH',
        body: JSON.stringify({ id_driver, driver_status_id:id_driver_status }),
        credentials:'include',
        headers:{
            'Authorization':`Bearer ${token}`,
            'Content-Type':'application/json'
        }
    })
    const updateStatusResponse = await response.json();
    return updateStatusResponse;
}