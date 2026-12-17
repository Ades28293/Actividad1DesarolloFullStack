function OrderHistory({ orders }) {

    if (orders.length === 0) {

        return (
            <div className="orders-empty">

                <h3>Todavía no tienes pedidos</h3>

                <p>
                    Tus compras aparecerán aquí
                    cuando realices un pedido.
                </p>

            </div>
        );
    }

    return (
        <div className="orders-grid">

            {orders.map((order) => (

                <article
                    className="order-card"
                    key={order.id}
                >

                    <div className="order-card-heading">

                        <h3>
                            Pedido {order.id.slice(0, 12)}
                        </h3>

                        <span
                            className={
                                order.status === 'Completado'
                                    ? 'order-status completed'
                                    : 'order-status'
                            }
                        >
                            {order.status}
                        </span>

                    </div>

                    <p className="order-date">

                        Fecha: {
                            new Date(order.date)
                                .toLocaleDateString('es-EC')
                        }

                    </p>

                    <div className="order-products">

                        <h4>Libros adquiridos</h4>

                        <ul>

                            {order.items.map((item) => (

                                <li key={item.bookId}>

                                    <span>{item.title}</span>

                                    <strong>
                                        × {item.quantity}
                                    </strong>

                                </li>

                            ))}

                        </ul>

                    </div>

                    <div className="order-total">

                        <span>Total del pedido</span>

                        <strong>
                            ${order.total.toFixed(2)}
                        </strong>

                    </div>

                </article>

            ))}

        </div>
    );
}

export default OrderHistory;