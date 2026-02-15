import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


import {
	Container,
	LeftContainer,
	RightContainer,
	Title,
	Form,
	InputContainer,
} from "./styles";
import Logo from "../../assets/logo.svg";
import { Button } from "../../components/Button";
import { api } from "../../services/api";
import { Link } from "react-router-dom";

export function Register() {
	const navigate = useNavigate();
	const schema = yup
		.object({
			name: yup.string().required("Nome é obrigatório"),
			email: yup
				.string()
				.email("Digite um email válido")
				.required("Email é obrigatório"),
			password: yup
				.string()
				.min(6, "A senha deve ter pelo menos 6 caracteres")
				.required("Senha é obrigatória"),
			confirmPassword: yup
				.string()
				.oneOf([yup.ref("password")], "As senhas devem corresponder")
				.required("Confirmação de senha é obrigatória"),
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

		try {
			const {status} = await toast.promise(
			api.post("/users", {
				name: data.name,
				email: data.email,
				password: data.password,
			},
			{
				validateStatus: () => true,
			}
		),
		);

		if (status === 200 || status === 201) {
			setTimeout(() => {
				navigate("/login");
			}, 2000);
			toast.success("Conta criada com sucesso!");
			return;
		} else if (status === 409) {
			toast.error("Email já cadastrado!");
			return;
		} else {
			throw new Error();
			
		}
		} catch {
			toast.error("Erro ao criar conta!");
		}
		
	};

	return (
		<Container>
			<LeftContainer>
				<img src={Logo} alt="Logo-DevBurger" />
			</LeftContainer>
			<RightContainer>
				<Title>
					Criar conta
				</Title>
				<Form onSubmit={handleSubmit(onSubmit)}>
					<InputContainer>
						<label htmlFor="name">Nome</label>
						<input type="text" {...register("name")} />
						<p>{errors?.name?.message}</p>
					</InputContainer>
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
					<InputContainer>
						<label htmlFor="confirmPassword">Confirmar Senha</label>
						<input type="password" {...register("confirmPassword")} />
						<p>{errors?.confirmPassword?.message}</p>
					</InputContainer>
					<Button type="submit">Cadastrar</Button>
				</Form>
				<p>
					Já possui conta? <Link to="/login">Clique aqui.</Link>
				</p>
			</RightContainer>
		</Container>
	);
}
