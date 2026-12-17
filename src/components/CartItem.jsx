import BookCover from './BookCover';

function CartItem({ item, onRemove }) {

    return (
        <article className="drawer-item">

            <div className="drawer-item-cover">
                <BookCover book={item} />
            </div>

            <div className="drawer-item-info">

                <h3>{item.title}</h3>

                <p className="drawer-item-quantity">
                    Cantidad: {item.quantity}
                </p>

                <p className="drawer-item-unit-price">
                    Precio unitario: ${item.price.toFixed(2)}
                </p>

                <strong className="drawer-item-subtotal">
                    ${(item.price * item.quantity).toFixed(2)}
                </strong>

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