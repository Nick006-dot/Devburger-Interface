import { useState, useEffect } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { useNavigate } from "react-router-dom";

import { api } from "../../services/api";
import {
	CategoryButton,
	Container,
	ContainerItens,
	Title,
} from "../CategoriesCarousel/styles.js";

export function CategoriesCarousel() {
	const [categories, setCategories] = useState([]);
	const navigate = useNavigate();

	useEffect(() => {
		async function loadCategories() {
			try {
				const { data } = await api.get("/categories");
				setCategories(data);
			} catch (error) {
				console.error("Erro ao carregar categorias:", error);
			}
		}

		loadCategories();
	}, []);

	const responsive = {
		desktop: {
			breakpoint: { max: 3000, min: 1024 },
			items: 3,
			slidesToSlide: 3,
		},
		tablet: {
			breakpoint: { max: 1024, min: 464 },
			items: 2,
			slidesToSlide: 2,
		},
		mobile: {
			breakpoint: { max: 464, min: 0 },
			items: 1,
			slidesToSlide: 1,
		},
	};

	return (
		<Container>
			<Title>CATEGORIAS</Title>

			<Carousel
				responsive={responsive}
				infinite
				partialVisible={false}
				itemClass="carousel-item"
			>
				{categories.map((category) => (
					<ContainerItens
						key={category.id}
						$imageUrl={category.url}
					>
						<CategoryButton to={`/cardapio?category=${category.id}`}>
							{category.name}
						</CategoryButton>
					</ContainerItens>
				))}
			</Carousel>
		</Container >
	);
}
