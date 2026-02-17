import { Routes, Route } from "react-router-dom";

import {
  Home,
  Login,
  Menu,
  Register,
  Cart,
  Checkout,
  CompletePayment,
  Orders,
  Products,
  NewProduct,
  EditProducts
} from "../containers";

import { UserLayout } from "../layouts/UserLayout";
import { AdminLayout } from "../layouts/AdminLayout";

export function Router() {
  return (
    <Routes>
      {/* Rotas públicas */}
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Register />} />

      {/* Layout do usuário */}
      <Route path="/" element={<UserLayout />}>
        <Route index element={<Home />} />
        <Route path="home" element={<Home />} />
        <Route path="cardapio" element={<Menu />} />
        <Route path="pedidos" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="complete" element={<CompletePayment />} />
      </Route>

      {/* Layout do admin */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="pedidos" element={<Orders />} />
        <Route path="produtos" element={<Products />} />
        <Route path="novo-produto" element={<NewProduct />} />
        <Route path="editar-produto" element={<EditProducts />} />
      </Route>
    </Routes>
  );
}
