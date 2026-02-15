import { useState, useEffect } from "react";
import Carousel from "react-multi-carousel";
import 'react-multi-carousel/lib/styles.css';

import { api } from "../../services/api";
import { Container, Title } from "./styles.js";
import { CardProduct } from "../CardProduct";
import { formatPrice } from "../../utils/formatPrice.js";

export function OffersCarousel() {
	const [offers, setOffers] = useState([]);

	useEffect(() => {
		async function loadProducts() {
			const { data } = await api.get("/products");
			
			const onlyOffers = data.filter((product) => product.offer).map(product => (
				{currencyValue: formatPrice(product.price), ...product,}
			));
			
			setOffers(onlyOffers);
		}

		loadProducts();
	}, []);

	const responsive = {
		desktop: {
			breakpoint: { max: 3000, min: 1024 },
			items: 3,
			slidesToSlide: 3, // optional, default to 1.
		},
		tablet: {
			breakpoint: { max: 1024, min: 464 },
			items: 2,
			slidesToSlide: 2, // optional, default to 1.
		},
		mobile: {
			breakpoint: { max: 464, min: 0 },
			items: 1,
			slidesToSlide: 1, // optional, default to 1.
		},
	};

	return (
		<Container>
			<Title>OFERTAS DO DIA</Title>

            <Carousel responsive={responsive} infinite={true} partialVisbile={false} itemClass="carousel-item" >
				{offers.map((product) => (
					<CardProduct key={product.id} product={product} />
				))}
            </Carousel>
		</Container>
	);
}
