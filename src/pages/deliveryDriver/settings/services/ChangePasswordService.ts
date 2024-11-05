export async function changePasswordService({ token, newPassword }: { token: string, newPassword: string }) {
    const apiUrl = import.meta.env.VITE_CONFIRMATION_DOMAIN;
    const response = await fetch(`${apiUrl}/api/delivery-drivers/password`, {
        method: 'PATCH',
        body: JSON.stringify({ newPassword }),
        credentials: 'include',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
    })
    const newPasswordResponse = await response.json();
    console.log(newPasswordResponse);
    return newPasswordResponse;
}