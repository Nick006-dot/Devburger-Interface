import Logo from '../../assets/logo.svg'
import { Container, Banner, Title, Content } from './styles'
import {CartItens, CartResume} from '../../components'

export function Cart () {
    return (
        <Container>
            <Banner>
                <img src={Logo} alt="Logo DevBurger" />
            </Banner>
            <Title>Checkout - Pedido</Title>
            <Content>
                <CartItens />
                <CartResume /> 
            </Content>
        </Container>
    )
}