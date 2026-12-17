import BookCover from './BookCover';

function OrderSummary({ cart }) {

    return (
        <div className="checkout-products">

            {cart.map((item) => (

                <article
                    className="checkout-product"
                    key={item.id}
                >

                    <div className="checkout-product-cover">
                        <BookCover book={item} />
                    </div>

                    <div className="checkout-product-info">

                        <h3>{item.title}</h3>

                        <p>
                            Cantidad: {item.quantity}
                        </p>

                        <p>
                            Precio unitario:
                            ${item.price.toFixed(2)}
                        </p>

                        <strong>
                            Subtotal:
                            ${(item.price * item.quantity).toFixed(2)}
                        </strong>

                    </div>

                </article>

            ))}

        </div>
    );
}

export default OrderSummary;