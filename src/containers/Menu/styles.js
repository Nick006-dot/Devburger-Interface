import styled from "styled-components";

import BannerMenu from "../../assets/banner-menu.svg";
import background from "../../assets/background.svg";
import { Link } from "react-router-dom";

export const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  background-color: #f0f0f0;

  &.page-exit {
        animation: slideOutLeft 300ms ease-out forwards;
    }
    
    @keyframes slideOutLeft {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(-100%);
        }
    }

  background: linear-gradient(rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.5)), url('${background}');
`;

export const Banner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 480px;
  position: relative;

  background: url('${BannerMenu}');
  background-color: #1f1f1f;
  background-position: center;
  background-size: cover;

  h1 {
    font-family: 'Road Rage', sans-serif;
    font-size: 80px;
    line-height: 65px;
    color: #fff;
    position: absolute;

    right: 20%;
    top: 30%;
  }

  span {
    display: block;
    color: #fff;
    font-size: 20px;
  }
`;

export const CategoryMenu = styled.div`
  display: flex;
  justify-content: center;
  gap: 50px;
  margin-top: 30px;
`;

export const CategoryButton = styled(Link)`
  text-decoration: none;
  cursor: pointer;
  background: none;
  color: ${props => props.$isActiveCategory ? "#9758a6" : "#696969"};
  font-size: 24px;
  font-weight: 500;
  padding: 5px;
  line-height: 20px;
  border: none;
  border-bottom: ${props => props.$isActiveCategory && "3px solid #9758a6"};
`;

export const ProductsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  padding: 40px;
  gap: 60px;
  justify-content: center;
  max-width: 1280px;
  margin: 50px auto;
`;

export const GoHome = styled(Link)`
    display: flex;
    justify-content: center;
    margin: 0 auto 50px auto;
    padding: 10px 20px;
    font-size: 16px;
    font-weight: 600;
    line-height: 81%;
    color: #5C2669;
    background: none;
    border: none;
    text-decoration: none;
    cursor: pointer;
   transition: opacity 0.25s ease-out;

  .arrow {
    display: inline-block;
    transition: transform 0.25s ease-out;
  }

    &:hover {
        opacity: 0.85;

    .arrow {
      transform: translateX(-6px);
    }
    }

    span {
        font-weight: 600;
    }
`;
