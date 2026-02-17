import { Elements } from "@stripe/react-stripe-js";
import { useLocation } from "react-router-dom"
import stripePromise from "../../config/stripeConfig";
import CheckoutForm from "../../components/Stripe/CheckoutForm";
import { CheckoutContainer } from "./styles";

export function Checkout() {
    const { state: { clientSecret } } = useLocation();

    if (!clientSecret) {
        return <div>Loading...</div>;
    }

    return (
        <CheckoutContainer>
            <Elements stripe={stripePromise} options={{ clientSecret }}>
                <CheckoutForm />
            </Elements>
        </CheckoutContainer>
    )
}