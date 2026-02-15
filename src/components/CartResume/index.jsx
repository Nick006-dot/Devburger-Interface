import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { api } from "../../services/api";
import { Button } from "../Button";
import { Container } from "./styles"
import { useCart } from "../../hooks/CartContext";
import { formatPrice } from "../../utils/formatPrice";

export function CartResume() {
	const [finalPrice, setFinalPrice] = useState(0)
	const [deliveryTax] = useState(500)

	const navigate = useNavigate()

	const { cartProducts, clearCart } = useCart()

	useEffect(() => {
		const sumAllItens = cartProducts.reduce((acc, current) => {
			return current.price * current.quantity + acc;
		}, 0)

		setFinalPrice(sumAllItens)
	}, [cartProducts])

	const submitOrder = async () => {
		const products = cartProducts.map((product) => {
			return { id: product.id, quantity: product.quantity, price: product.price }
		});

		try {
			const {data} = await api.post("/create-payment-intent", { products });
			
			navigate("/checkout", { state: data, });
		} catch (error) {
			toast.error('Erro! Tente novamente.', {
				position: "top-right",
				autoClose: 5000,
				hideProgressBar: false,
				closeOnClick: false,
				pauseOnHover: true,
				draggable: true,
				progress: undefined,
				theme: "light"
			});
		}

		

	}


	return (
		<div>
			<Container>
				<div className="container-top">
					<h2 className="title">Resumo do pedido</h2>
					<p className="itens">Itens</p>
					<p className="itens-price">R$ 98,70</p>
					<p className="delivery-tax">Taxa de Entrega</p>
					<p className="delivery-tax-price">R$ 5,00</p>
				</div>
				<div className="container-bottom">
					<p>Total</p>
					<p>{formatPrice(finalPrice + deliveryTax)}</p>
				</div>
			</Container>
			<Button onClick={submitOrder}>Finalizar Pedido</Button>
		</div>
	);
}
