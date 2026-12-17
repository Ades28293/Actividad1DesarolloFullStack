import { Link } from "react-router-dom";
import BookCover from "./BookCover";
import QuantitySelector from "./QuantitySelector";

function CartItem({
    item,
    catalogueSearch,
    onRemove,
    onIncrease,
    onDecrease
}) {

    return (
        <article className="drawer-item">

            {/* Portada del libro */}

            <div className="drawer-item-cover">

                <BookCover book={item} />

            </div>

            {/* Información del producto */}

            <div className="drawer-item-info">

                <h3>{item.title}</h3>

                {/* Precio unitario */}

                <p className="drawer-item-unit-price">
                    Precio unitario: ${item.price.toFixed(2)}
                </p>

                {/* Selector de cantidades */}

                <QuantitySelector
                    quantity={item.quantity}
                    maxQuantity={item.stock}
                    onIncrease={onIncrease}
                    onDecrease={onDecrease}
                    label={`Cantidad de ${item.title}`}
                />

                {!onIncrease && (
                    <Link
                        className="back-link"
                        to={`/books/${item.id}`}
                        state={{ catalogueSearch }}
                        aria-label={`Ver detalle de ${item.title} para añadir unidades`}
                    >
                        Ver detalle para añadir unidades
                    </Link>
                )}

                {/* Subtotal del producto */}

                <strong className="drawer-item-subtotal">
                    ${(item.price * item.quantity).toFixed(2)}
                </strong>

                {/* Eliminar todas las unidades */}

                <button
                    type="button"
                    className="drawer-remove-button"
                    onClick={() => onRemove(item.id)}
                >
                    Eliminar
                </button>

            </div>

        </article>
    );
}

export default CartItem;