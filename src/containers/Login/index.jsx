import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useUser } from "../../hooks/UserContext";

import {
	Container,
	LeftContainer,
	RightContainer,
	Title,
	Form,
	InputContainer,
} from "./styles";
import Logo from "../../assets/logo-devburger.png";
import { Button } from "../../components/Button";
import { api } from "../../services/api";
import { Link } from "react-router-dom";

export function Login() {
	const navigate = useNavigate();
	const { putUserData } = useUser();

	const schema = yup
		.object({
			email: yup
				.string()
				.email("Digite um email válido")
				.required("Email é obrigatório"),
			password: yup
				.string()
				.min(6, "A senha deve ter pelo menos 6 caracteres")
				.required("Senha é obrigatória"),
		})
		.required();

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: yupResolver(schema),
	});


	const onSubmit = async (data) => {
		const {
			data: userData
		} = await toast.promise(
			api.post("/sessions", {
				email: data.email,
				password: data.password,
			}),
			{
				pending: "Fazendo login...",
				success: {
					render() {
						setTimeout(() => {
							if (userData?.admin) {
								navigate("/admin/Pedidos");
							}
							navigate("/Home");
							
						}, 2000);
						return "Seja bem-vindo(a) ao Dev Burger! 🚀";
					},
				},
				error: "Erro ao realizar login 🤯",
			},
		);

		putUserData(userData);
	};

	return (
		<Container>
			<LeftContainer>
				<img src={Logo} alt="Logo-DevBurger" />
			</LeftContainer>
			<RightContainer>
				<Title>
					Olá, seja bem vindo ao <span>Dev Burguer!</span>
					<br />
					Acesse com seu <span>Login e senha.</span>
				</Title>
				<Form onSubmit={handleSubmit(onSubmit)}>
					<InputContainer>
						<label htmlFor="email">Email</label>
						<input type="email" {...register("email")} />
						<p>{errors?.email?.message}</p>
					</InputContainer>
					<InputContainer>
						<label htmlFor="password">Senha</label>
						<input type="password" {...register("password")} />
						<p>{errors?.password?.message}</p>
					</InputContainer>
					<Button type="submit">Entrar</Button>
				</Form>
				<p>
					Não possui conta? <Link to="/register">Clique aqui.</Link>
				</p>
			</RightContainer>
		</Container>
	);
}
