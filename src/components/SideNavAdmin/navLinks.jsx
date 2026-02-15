import { Receipt, List, ListPlus } from "@phosphor-icons/react";

export const NavLinks = [
    {
        id: 1,
        label: 'Pedidos',
        path: '/admin/pedidos',
        icon: <Receipt />
    },
    {
        id: 2,
        label: 'Produtos',
        path: '/admin/produtos',
        icon: <List />
    },
    {
        id: 3,
        label: 'Novo-Produto',
        path: '/admin/novo-produto',
        icon: <ListPlus />
    },
]