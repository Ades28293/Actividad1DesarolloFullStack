import {
    useContext,
    useEffect,
    useRef
} from "react";

import { Link, useLocation } from "react-router-dom";

import CartContext from "../context/CartContext";
import CartItem from "./CartItem";

function CartDrawer({ onClose, detailBookId }) {
    const { search, state } = useLocation();
    const catalogueSearch = state?.catalogueSearch ?? search;

    // Obtener el estado y las funciones del carrito

    const {
        cart,
        addBook,
        decreaseBook,
        removeBook,
        cartCount,
        cartTotal
    } = useContext(CartContext);

    const dialogRef = useRef(null);

    useEffect(() => {

        const dialog = dialogRef.current;

        const previousOverflow =
            document.body.style.overflow;

        dialog.showModal();

        document.body.style.overflow = "hidden";

        return () => {

            dialog.close();

            document.body.style.overflow =
                previousOverflow;
        };

    }, []);

    // Cerrar mediante la tecla Escape

    function handleCancel(event) {
        event.preventDefault();
        onClose();
    }

    // Cerrar al pulsar fuera del panel

    function handleBackdropClick(event) {

        if (event.target !== event.currentTarget) {
            return;
        }

        const rect =
            event.currentTarget.getBoundingClientRect();

        const clickedOutside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;

        if (clickedOutside) {
            onClose();
        }
    }

    return (
        <dialog
            ref={dialogRef}
            className="cart-drawer"
            aria-labelledby="cart-title"
            onCancel={handleCancel}
            onClick={handleBackdropClick}
        >

            <div className="drawer-panel">

                {/* Cabecera del carrito */}

                <div className="drawer-heading">

                    <h2 id="cart-title">
                        Mi carrito ({cartCount})
                    </h2>

                    <button
                        type="button"
                        className="drawer-close-button"
                        onClick={onClose}
                        aria-label="Cerrar carrito"
                    >
                        ×
                    </button>

                </div>

                {/* Productos del carrito */}

                <div className="drawer-items">

                    {cart.length === 0 ? (

                        <div className="drawer-empty">

                            <h3>Tu carrito está vacío</h3>

                            <p>
                                Añade tus libros favoritos
                                para comenzar una compra.
                            </p>

                            <Link
                                to="/books"
                                className="drawer-checkout"
                                onClick={onClose}
                            >
                                Explorar catálogo
                            </Link>

                        </div>

                    ) : (

                        cart.map((item) => (

                            <CartItem
                                key={item.id}
                                item={item}
                                onRemove={removeBook}
                                catalogueSearch={catalogueSearch}
                                onIncrease={item.id === detailBookId
                                    ? () => addBook(item)
                                    : undefined}
                                onDecrease={() => decreaseBook(item.id)}
                            />

                        ))
                    )}

                </div>

                {/* Resumen de compra */}

                {cart.length > 0 && (

                    <div className="drawer-summary">

                        <div className="drawer-total">

                            <span>Total</span>

                            <strong>
                                ${cartTotal.toFixed(2)}
                            </strong>

                        </div>

                        <Link
                            to="/checkout"
                            className="drawer-checkout"
                            onClick={onClose}
                        >
                            Finalizar compra
                        </Link>

                    </div>

                )}

            </div>

        </dialog>
    );
}

export default CartDrawer;