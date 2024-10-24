import { PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js"
import { useState } from "react";
import { ButtonCustomPrime } from "../../../../components/buttons/ButtonCustomPrime";
import { useCreateOrder } from "../hooks/useCreateOrder";
import { useDispatch } from "react-redux";
import { deleteCart } from "../../../../redux/slices/cartSlice";

export const CheckOutForm = () => {
    const stripe = useStripe();
    const elements = useElements();
    const { createOrder } = useCreateOrder();

    const [errorMessage, setErrorMessage] = useState<string | undefined>(undefined);
    const dispatch = useDispatch();
    const handleSubmit = async (event: any) => {

        event.preventDefault();
        if (!stripe || !elements) {
            return;
        }

        const { error, paymentIntent } = await stripe.confirmPayment({
            elements,
            confirmParams: {
                return_url: 'http://localhost:5173/user/orders',
            },
            redirect: 'if_required'
        });
        if (error) {
            setErrorMessage(error.message);
        } else {
            await createOrder({ payment_intent: paymentIntent.id })
            dispatch(deleteCart());
        }
    };
    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-8">
            <PaymentElement />
            {/* <button disabled={!stripe}>Submit</button> */}
            <ButtonCustomPrime disabled={!stripe} text="Hacer pago" typeButton="NORMAL" />
            {/* Show error message to your customers */}
            {errorMessage && <div>{errorMessage}</div>}
        </form >
    )
}
