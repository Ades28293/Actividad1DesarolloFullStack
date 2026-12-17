
import OrdersContext from './OrdersContext';

import initialOrders from '../mocks/orders';

import useLocalStorage from '../hooks/useLocalStorage';

function OrdersProvider({ children }) {

    const [orders, setOrders] = useLocalStorage(
        'relatos-de-papel:orders',
        initialOrders
    );

    // Crear un pedido a partir del carrito
    function createOrder(userId, cart) {

        const items = cart.map((book) => ({
            bookId: book.id,
            title: book.title,
            quantity: book.quantity,
            unitPrice: book.price
        }));

        const total = items.reduce(
            (sum, item) =>
                sum + Math.round(item.unitPrice * 100) * item.quantity,
            0
        ) / 100;

        const newOrder = {
            id: `PED-${crypto.randomUUID()}`,
            userId,
            date: new Date().toISOString(),
            status: 'Completado',
            items,
            total
        };

        setOrders((previousOrders) => [
            newOrder,
            ...previousOrders
        ]);

        return newOrder;
    }

    // Obtener los últimos cinco pedidos del usuario
    function getRecentOrders(userId) {

        return orders
            .filter((order) => order.userId === userId)
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 5);
    }

    return (
        <OrdersContext.Provider
            value={{
                orders,
                createOrder,
                getRecentOrders
            }}
        >
            {children}
        </OrdersContext.Provider>
    );
}

export default OrdersProvider;
