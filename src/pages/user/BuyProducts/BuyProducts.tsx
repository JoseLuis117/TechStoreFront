import { useSelector } from "react-redux"
import { RootState } from "../../../redux/store"
import { useStripePaymentIntent } from "./hooks/useStripePaymentIntent";
import { Elements } from "@stripe/react-stripe-js";
import { CheckOutForm } from "./components/CheckOutForm";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export const BuyProducts = () => {
    const { customer } = useSelector((state: RootState) => state.userReducer);
    const navigate = useNavigate();
    useEffect(() => {
        if (customer.delivery_address === null) {
            navigate("/user/Pleas add your address to continue");
        }
    }, [customer.delivery_address])
    const cart = useSelector((state: RootState) => state.cartReducer);
    const darkmode = useSelector((state: RootState) => state.isDarkMode);
    const { options, stripePromise } = useStripePaymentIntent(cart.products, customer.delivery_address, customer.id_customer);

    return (
        <main className="h-[550px] p-8">
            {cart.products.length === 0 &&
                <div className="flex items-center justify-center h-full">
                    <h1 className="font-medium">No products in cart</h1>
                </div>
            }
            {options?.clientSecret &&
                <div className="flex flex-col gap-8">
                    <h2 className="text-3xl font-semibold">Complete Your Payment</h2>
                    <p>Total Amount: {cart.subTotal.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}</p>
                    <div className="flex flex-col gap-2">
                        <h3 className="text-2xl font-normal">Card Information</h3>
                    </div>
                    <Elements stripe={stripePromise} options={{ clientSecret: options?.clientSecret, appearance: { theme: darkmode.isDarkMode ? 'night' : 'stripe', labels: 'floating' } }}>
                        <CheckOutForm />
                    </Elements>
                </div>
            }
        </main>
    )
}
