import {
	Container,
	Navigation,
	Options,
	Profile,
	LinkContainer,
	HeaderLink,
	LogOut,
	Content,
	CartBadge,
} from "./styles";
import { UserIcon, NotePencilIcon } from "@phosphor-icons/react";
import { useNavigate, useResolvedPath } from "react-router-dom";
import { useUser } from "../../hooks/UserContext";
import { useCart } from "../../hooks/CartContext";

export function Header() {
	const navigate = useNavigate();
	
	const { pathname } = useResolvedPath();
	const { logout, userInfo } = useUser();
	const { cartProducts } = useCart(); // Use cartProducts ao invés de cart

	function logoutUser() {
		logout();
		navigate("/login");
	}

	// Calcule a quantidade total de itens (somando as quantidades)
	const totalItems = cartProducts.reduce((acc, product) => acc + product.quantity, 0);

	return (
		<Container>
			<Content>
				<Navigation>
					<div>
						<HeaderLink to={"/home"} $isActive={pathname === "/home"}>Home</HeaderLink>
						<hr></hr>
						<HeaderLink to={"/cardapio"} $isActive={pathname === "/cardapio"}>Cardápio</HeaderLink>
					</div>
				</Navigation>
				<Options>
					<Profile>
						<UserIcon size={24} color="#fff" />
						<div>
							<p>
								Olá, <span>{userInfo?.name}</span>
							</p>
							<LogOut onClick={logoutUser}>Sair</LogOut>
						</div>
					</Profile>
					<LinkContainer>
						<NotePencilIcon size={24} color="#fff" />
						{totalItems > 0 && (
							<CartBadge>{totalItems}</CartBadge>
						)}
						<HeaderLink to={"/pedidos"}>Pedidos</HeaderLink>
					</LinkContainer>
				</Options>
			</Content>
		</Container>
	);
}