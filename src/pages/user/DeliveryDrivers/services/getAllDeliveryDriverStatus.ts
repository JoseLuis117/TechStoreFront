export async function getAllDeliveryDriverStatus({ token }: { token: string }) {
    const apiUrl = import.meta.env.VITE_CONFIRMATION_DOMAIN;
    const response = await fetch(`${apiUrl}/api/admin/drivers-status`, {
        method: 'GET',
        credentials: 'include',
        headers: {
            'Authorization': `Bearer ${token}`
        }
    })
    const driverStatus = await response.json();
    return driverStatus;
}