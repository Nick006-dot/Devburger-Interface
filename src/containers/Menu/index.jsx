import { useEffect, useState } from "react";
import { api } from "../../services/api";
import {
  Container,
  Banner,
  CategoryMenu,
  CategoryButton,
  ProductsContainer,
  GoHome
} from "./styles";
import { CardProduct } from "../../components/CardProduct";
import { formatPrice } from "../../utils/formatPrice.js";
import { useLocation, useNavigate } from "react-router-dom";

export function Menu() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState(0);
  const [isExisting, setIsExisting] = useState(false);

  const navigate = useNavigate();
  const { search } = useLocation();

  useEffect(() => {
    const queryParams = new URLSearchParams(search);
    const categoryFromUrl = Number(queryParams.get("category")) || 0;
    setActiveCategory(categoryFromUrl);
  }, [search]);

  useEffect(() => {
    async function loadCategories() {
      const { data } = await api.get("/categories");
      const newCategories = [{ id: 0, name: "Todas" }, ...data];
      setCategories(newCategories);
    }

    async function loadProducts() {
      const { data } = await api.get("/products");

      const newProducts = data
        .filter(product => product.offer)
        .map(product => ({
          ...product,
          currencyValue: formatPrice(product.price),
        }));

      setProducts(newProducts);
    }

    loadCategories();
    loadProducts();
  }, []);

  useEffect(() => {
    if (activeCategory === 0) {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(
        product => product.category_id === activeCategory
      );
      setFilteredProducts(filtered);
    }
  }, [products, activeCategory]);

  const handleCategoryClick = (categoryId) => {
    setActiveCategory(categoryId);

    navigate(
      {
        pathname: "/cardapio",
        search: `?category=${categoryId}`,
      },
      { replace: true }
    );
  };

  const handleGoHome = () => {
    setIsExisting(true);

    setTimeout(() => {
      navigate("/home");
    }, 300);
  };

  return (
    <Container className={isExisting ? "page-exit" : ""}>
      <Banner>
        <h1>
          O MELHOR
          <br />
          HAMBURGER
          <br />
          ESTÁ AQUI!
          <span>Esse cardápio está irresistível!</span>
        </h1>
      </Banner>

      <CategoryMenu>
        {categories.map(category => (
          <CategoryButton
            key={category.id}
            $isActiveCategory={activeCategory === category.id}
            onClick={() => handleCategoryClick(category.id)}
          >
            {category.name}
          </CategoryButton>
        ))}
      </CategoryMenu>

      <ProductsContainer>
        {filteredProducts.map(product => (
          <CardProduct key={product.id} product={product} />
        ))}
      </ProductsContainer>

      <GoHome onClick={handleGoHome}>
        <span className="arrow">&lt;</span> Voltar
      </GoHome>
    </Container>
  );
}
