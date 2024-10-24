import { loadStripe, StripeElementsOptions } from "@stripe/stripe-js";
import { useEffect, useState } from "react";
import { ProductsCart } from "../../../../interfaces/products.interface";
import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";

const pk_stripe = import.meta.env.VITE_STRIPE_PK;
const stripePromise = loadStripe(pk_stripe)

export function useStripePaymentIntent(products: ProductsCart[], deliveryAddress: string, id_customer: number) {
    const [options, setOptions] = useState<StripeElementsOptions>();
    const { accessToken: token } = useSelector((state: RootState) => state.userReducer);
    useEffect(() => {
        const apiUrl = import.meta.env.VITE_CONFIRMATION_DOMAIN;
        async function createIntent() {
            console.log(products);
            const response = await fetch(`${apiUrl}/api/createPaymentIntent`, {
                body: JSON.stringify({ products: products, delivery_address: deliveryAddress, id_customer }),
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                credentials: 'include'
            })
            const { message, clientSecret, order_id } = await response.json();
            if (clientSecret) {
                setOptions({
                    clientSecret
                })
            }
        }
        createIntent();
    }, [])
    return {
        options,
        stripePromise,
    }
}