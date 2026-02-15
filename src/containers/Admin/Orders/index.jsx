import * as React from 'react';
import { useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

import { Row } from './row.jsx';
import { api } from '../../../services/api';
import { orderStatusOptions } from './orderStatus.js';
import { Filter, FilteredOption } from './styles.js';


export function Orders() {
    const [orders, setOrders] = React.useState([]);
    const [filteredOrders, setFilteredOrders] = React.useState([]);
    const [activeStatus, setActiveStatus] = React.useState(0);

    const [rows, setRows] = React.useState([]);


    useEffect(() => {
        async function loadOrders() {
            const { data } = await api.get('/orders');

            setOrders(data);
            setFilteredOrders(data);
        }

        loadOrders();
    }, []);


    const createData = useCallback((order) => {
        return {
            name: order.user.name,
            orderId: order._id,
            date: order.createdAt,
            status: order.status,
            products: order.products,
        };
    }, []);

    useEffect(() => {
        const newRows = filteredOrders.map((order) => createData(order));
        setRows(newRows);
    }, [filteredOrders, createData]);


    Row.propTypes = {
        orders: PropTypes.array.isRequired,
        setOrders: PropTypes.func.isRequired,
        row: PropTypes.shape({
            orderId: PropTypes.string.isRequired,
            name: PropTypes.string.isRequired,
            date: PropTypes.string.isRequired,
            products: PropTypes.arrayOf(
                PropTypes.shape({
                    id: PropTypes.string.isRequired,
                    category: PropTypes.string.isRequired,
                    name: PropTypes.string.isRequired,
                    price: PropTypes.number.isRequired,
                    quantity: PropTypes.number.isRequired,
                    url: PropTypes.string.isRequired,
                }),
            ).isRequired,
            status: PropTypes.string.isRequired,
        }).isRequired,
    };

    function handleStatus(status) {
        setActiveStatus(status.id);
        if (status.id === 0) {
            setFilteredOrders(orders);
            return;
        } else {
            const newOrders = orders.filter((order) => order.status === status.value);

            setFilteredOrders(newOrders);
        }
        setActiveStatus(status.id);
    }

    useEffect(() => {
        if(activeStatus === 0) {
            setFilteredOrders(orders);
        } else {
            const statusIndex = orderStatusOptions.findIndex((item) => item.id === activeStatus);
            const newFilteredOrders = orders.filter((order) => order.status === orderStatusOptions[statusIndex].value);
            
            setFilteredOrders(newFilteredOrders);
        }
    }, [orders]);

    return (
        <>
            <Filter>
                {orderStatusOptions.map((status) => (
                    <FilteredOption
                        key={status.id}
                        onClick={() => handleStatus(status)}
                        $isActive={activeStatus === status.id}
                    >
                        {status.label}
                    </FilteredOption>
                ))}
            </Filter>

            <TableContainer component={Paper}>
                <Table aria-label="collapsible table">
                    <TableHead>
                        <TableRow>
                            <TableCell />
                            <TableCell>Pedido</TableCell>
                            <TableCell>Cliente</TableCell>
                            <TableCell>Data do Pedido</TableCell>
                            <TableCell>Status</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {rows.map((row) => (
                            <Row key={row.orderId} row={row} orders={orders} setOrders={setOrders} />
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </>
    );
}
