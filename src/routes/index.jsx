import { createBrowserRouter, Routes, Route } from "react-router-dom";

import { Home, Login, Menu, Register, Cart, Checkout, CompletePayment, Orders, Products, NewProduct, EditProducts } from "../containers";
import { Header, Footer, Button, CardProduct, CartButton, CategoriesCarousel, OffersCarousel} from "../components";
import { UserLayout } from "../layouts/UserLayout/index.jsx";
import { AdminLayout } from "../layouts/AdminLayout/index.jsx";



export function Router() {
    return (
        <Routes>
            <Route path="/" element={<UserLayout />}>
                <Route path="/home" element={<Home />} />
                <Route path="/cardapio" element={<Menu />} />
                <Route path="/pedidos" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/pagamento" element={<CompletePayment />} />
            </Route>

            <Route path="/admin" element={<AdminLayout />}>
                <Route path="/admin/pedidos" element={<Orders />} />
                <Route path="/admin/novo-produto" element={<NewProduct />} />
                <Route path="/admin/editar-produto" element={<EditProducts />} />
                <Route path="/admin/produtos" element={<Products />} />
            </Route>


            <Route path="/login" element={<Login />} />
            <Route path="/cadastro" element={<Register />} />

        </Routes>
    )
}

// export const router = createBrowserRouter([
    
//     {
//         path: "/login",
//         element: <Login />
//     },

//     {
//         path: "/cadastro",
//         element: <Register />
//     },

//     {
//         path: "/home",
//         element: (
//             <>
//             <Header />
//              <Home />
//             <Footer />
//             </>
//         ) 
//     },

//     {
//         path: "/cardapio",
//         element: (
//             <>
//             <Header />
//              <Menu />
//             </>
//         ) 
//     },

//     {
//         path: "/pedidos",
//         element: <Cart />
        
//     },
//     {
//         path: "/checkout",
//         element: <Checkout />
//     },
//     {
//         path: "/pagamento",
//         element: <CompletePayment />
//     }
// ]);