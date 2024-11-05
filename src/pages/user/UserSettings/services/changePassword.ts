export async function changePasswordService({ id_customer, token, newPassword }: { id_customer:number, token:string, newPassword:string }) {
    const apiUrl = import.meta.env.VITE_CONFIRMATION_DOMAIN;
    
    const response = await fetch(`${apiUrl}/api/customer`,{
        method:'PATCH',
        body:JSON.stringify({id_customer, newPassword}),
        credentials:'include',
        headers:{
            'Authorization':`Bearer ${token}`,
            'Content-Type':'application/json'
        }
    })
    console.log(response);
    const changePasswordResponse = await response.json();
    return changePasswordResponse;
}