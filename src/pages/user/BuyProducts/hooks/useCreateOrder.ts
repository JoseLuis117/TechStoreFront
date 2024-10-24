import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
import { useNavigate } from "react-router-dom";

export function useCreateOrder() {
    const { accessToken: token } = useSelector((state: RootState) => state.userReducer);
    const { products } = useSelector((state: RootState) => state.cartReducer);
    const navigate = useNavigate();

    async function createOrder({ payment_intent }: { payment_intent: string }) {
        const apiUrl = import.meta.env.VITE_CONFIRMATION_DOMAIN;
        const response = await fetch(`${apiUrl}/api/customer/order`, {
            method:'POST',
            body: JSON.stringify({ products, payment_intent }),
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            credentials: 'include'
        })
        const { message, status } = await response.json();
        if (status === 200) {
            navigate('/user/orders')
        } else {
            console.log("Error al hacer esto");
        }
    }

    return {
        createOrder
    }
}