import { useContext } from 'react';

import { Link, useNavigate } from 'react-router-dom';

import CartContext from '../context/CartContext';
import AuthContext from '../context/AuthContext';
import OrdersContext from '../context/OrdersContext';

import OrderSummary from '../components/OrderSummary';

function CheckoutPage() {

    const { cart, cartTotal, clearCart } =
        useContext(CartContext);

    const { user } = useContext(AuthContext);

    const { createOrder } = useContext(OrdersContext);

    const navigate = useNavigate();

    function handlePayment() {

        if (cart.length === 0 || !user) {
            return;
        }

        // Registrar el pedido simulado
        createOrder(user.id, cart);

        // Mostrar confirmación
        window.alert(
            'El pedido se ha realizado correctamente.'
        );

        // Vaciar el carrito
        clearCart();

        // Redirigir al catálogo
        navigate('/books', { replace: true });
    }

    if (cart.length === 0) {

        return (
            <main className="checkout-page">

                <h1 className="checkout-title">
                    Finalizar compra
                </h1>

                <div className="checkout-empty">

                    <h2>Tu carrito está vacío</h2>

                    <p>
                        Añade algunos libros para realizar
                        una compra.
                    </p>

                    <Link
                        to="/books"
                        className="checkout-confirm-button"
                    >
                        Regresar al catálogo
                    </Link>

                </div>

            </main>
        );
    }

    return (
        <main className="checkout-page">

            <Link
                to="/books"
                className="back-link"
            >
                ← Regresar al catálogo
            </Link>

            <h1 className="checkout-title">
                Finalizar compra
            </h1>

            <div className="checkout-layout">

                {/* Resumen de los libros */}

                <section className="checkout-panel">

                    <h2>Resumen del pedido</h2>

                    <OrderSummary cart={cart} />

                </section>

                {/* Información del comprador */}

                <section className="checkout-panel">

                    <h2>Datos de compra</h2>

                    <div className="checkout-customer">

                        <strong>{user.name}</strong>

                        <p>{user.email}</p>

                        <p>{user.city}</p>

                    </div>

                    <div className="checkout-total">

                        <span>Total a pagar</span>

                        <strong>
                            ${cartTotal.toFixed(2)}
                        </strong>

                    </div>

                    <p className="payment-notice">
                        El pago es una simulación académica.
                        No se realizará ningún cobro real.
                    </p>

                    <button
                        type="button"
                        className="checkout-confirm-button"
                        onClick={handlePayment}
                    >
                        Confirmar pago
                    </button>

                </section>

            </div>

        </main>
    );
}

export default CheckoutPage;