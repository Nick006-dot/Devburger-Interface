import {
  PaymentElement,
  useStripe,
  useElements
} from "@stripe/react-stripe-js";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { api } from "../../../services/api";
import { useCart } from "../../../hooks/CartContext";
import { useState } from "react";
import "../../Stripe/styles.css"

export default function CheckoutForm() {
  const { cartProducts, clearCart } = useCart()
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    setIsLoading(true);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
    });

    if (error) {
      toast.error(error.message || "Erro ao processar pagamento");
      setIsLoading(false);
      return;
    }

    const products = cartProducts.map((product) => ({
      id: product.id,
      quantity: product.quantity,
      price: product.price,
    }));

    try {
      const response = await api.post("/orders", { products });

      if (response.status === 200 || response.status === 201) {
        clearCart();
        toast.success("Pedido realizado com sucesso!");
        setTimeout(() => {
          navigate(`/complete/?payment_intent_client_secret=${paymentIntent.client_secret}`);
        }, 3000);
      } else {
        toast.error("Falha ao realizar seu pedido!");
      }
    } catch {
      toast.error("Falha no sistema! Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const paymentElementOptions = {
    layout: "accordion"
  }

  return (
    <div className="container">
      <form onSubmit={handleSubmit}>
        <PaymentElement options={paymentElementOptions} />

        <button type="submit" disabled={isLoading || !stripe || !elements} className="button">
          {isLoading ? "Processando..." : "Pagar agora"}
        </button>
      </form>
    </div>
  );
}