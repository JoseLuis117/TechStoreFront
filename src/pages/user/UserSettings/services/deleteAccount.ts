export async function deleteAccountService({ id_customer, token }: { id_customer: number, token: string }) {
    const apiUrl = import.meta.env.VITE_CONFIRMATION_DOMAIN;
    const response = await fetch(`${apiUrl}/api/customer`, {
        method: 'DELETE',
        body: JSON.stringify({ id_customer }),
        credentials: 'include',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    })
    const deleteAccountResponse = await response.json();
    console.log("Delete account response")
    console.log(deleteAccountResponse);
    return deleteAccountResponse;
}