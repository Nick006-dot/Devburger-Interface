import styled from "styled-components";
import Texture from "../../assets/texture.svg";
import background from "../../assets/background.svg"

export const Container = styled.div`
    width: 100%;
    background-color: #f0f0f0;
    min-height: 100vh;
    background: linear-gradient(rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.5)), url('${background}');
`;

export const Banner = styled.div`
    background: url(${Texture});
    background-size: cover;
    background-position: center;
    background-color: #f1f1f1;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    height: 180px;

    img {
        height: 165px;
    }
`;

export const Title = styled.div`
    font-size: 32px;
    font-weight: 800;
    padding-bottom: 12px;
    color: #61A120;
    text-align: center;
    position: relative;

    &::after {
        position: absolute;
        left: calc(50%  - 28px);
        bottom: 0;
        content: '';
        width: 56px;
        height: 4px;
        background-color: #61A120;
    }
`;

export const Content = styled.div`
    display: grid;
    grid-template-columns: 1fr 30%;
    gap: 40px;
    width: 100%;
    max-width: 1280px;
    padding: 40px;
    margin: 0 auto;
`;
