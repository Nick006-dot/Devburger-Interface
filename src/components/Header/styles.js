import { Link } from "react-router-dom";
import styled from "styled-components";

export const Container = styled.header`
    background-color: ${props => props.theme.mainBlack};
    width: 100%;
    height: 72px;
    padding: 0 56px;
`;

export const Content = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;

    width: 100%;
    max-width: 1280px;
    margin: 0 auto;
`

export const Navigation = styled.nav`
    display: flex;
    align-items: center;
    justify-content: center;
    height: 72px;

    div {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 25px;
    }

    hr {
        height: 24px;
        border: 1px solid #625E5E;
    }
`;


export const Options = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 48px;
`;

export const Profile = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
    font: 14px;

    p {
        color: #fff;
        line-height: 90%;
        font-weight: 300;

        span {
            font-weight: 700;
            color: #9758a6;
        }
    }
`;

export const LinkContainer = styled.div`
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
`;

export const HeaderLink = styled(Link)`
    color: ${props => props.$isActive ? (props) => props.theme.purple : (props) => props.theme.white};
    border-bottom: ${props => props.$isActive ? `1px solid ${props.theme.purple}` : 'none'};
    padding-bottom: 5px;
    text-decoration: none;
    font-size: 14px;
    transition: color 0.2s ease-in-out;

    &:hover {
        color: #9758a6;
    }
`;

export const LogOut = styled.button`
    color: #ff3205;
    text-decoration: none;
    font-weight: 700;
    background: transparent;
    border: none;

    &:hover {
        cursor: pointer;
        text-decoration: underline;
    }
`;

export const CartBadge = styled.span`
  position: absolute;
  top: -10px;  /* mais negativo = mais pra cima */
  left: -10px; /* mais negativo = mais pra direita */; /* mude de left para right */
  background-color: #ffd700;
  color: #000;
  border-radius: 50%;
  min-width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: bold;
  border: 2px solid #1f1f1f; /* ajuste para a cor do seu background */
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  z-index: 10;
`;