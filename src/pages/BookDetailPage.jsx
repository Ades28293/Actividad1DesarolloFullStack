import { useContext } from "react";

import { Link, useParams } from "react-router-dom";

import { getBookById } from "../services/catalogueService";

import CartContext from "../context/CartContext";

import BookCover from "../components/BookCover";
import QuantitySelector from "../components/QuantitySelector";

function BookDetailPage() {

    const { bookId } = useParams();

    const {
        cart,
        addBook,
        decreaseBook
    } = useContext(CartContext);

    const book = getBookById(bookId);

    // Validar que el libro exista
    if (!book) {

        return (
            <main className="book-detail-page">

                <h1>Libro no encontrado</h1>

                <p>El libro solicitado no existe.</p>

                <Link to="/books">
                    Regresar al catálogo
                </Link>

            </main>
        );
    }

    // Buscar el libro dentro del carrito
    const cartItem = cart.find(
        (item) => item.id === book.id
    );

    // Obtener la cantidad actual
    const quantityInCart = cartItem
        ? cartItem.quantity
        : 0;

    // Validar el límite de existencias
    const stockLimitReached =
        quantityInCart >= book.stock;

    return (
        <main className="book-detail-page">

            <Link
                to="/books"
                className="back-link"
            >
                ← Regresar al catálogo
            </Link>

            <article className="book-detail-layout">

                {/* Portada del libro */}

                <div className="book-detail-cover">

                    <BookCover book={book} />

                </div>

                {/* Información del libro */}

                <div className="book-detail-info">

                    <span className="detail-category">
                        {book.category}
                    </span>

                    <h1 className="detail-title">
                        {book.title}
                    </h1>

                    <p className="detail-author">
                        {book.author}
                    </p>

                    <p className="detail-code">
                        Código: {book.code}
                    </p>

                    <div className="detail-description">

                        <h2>Descripción</h2>

                        <p>{book.description}</p>

                    </div>

                    <p className="detail-stock">
                        Disponibilidad: {book.stock} unidades
                    </p>

                    <div className="detail-purchase">

                        {/* Precio */}

                        <span className="detail-price">
                            ${book.price.toFixed(2)}
                        </span>

                        {/* Selector de cantidades */}

                        <div className="detail-quantity">

                            <span className="detail-cart-quantity">
                                Unidades en tu carrito
                            </span>

                            <QuantitySelector
                                quantity={quantityInCart}
                                maxQuantity={book.stock}
                                onIncrease={() => addBook(book)}
                                onDecrease={() => decreaseBook(book.id)}
                                label={`Cantidad de ${book.title} en el carrito`}
                            />

                        </div>

                        {/* Botón para añadir una unidad */}

                        <button
                            type="button"
                            className="detail-add-button"
                            onClick={() => addBook(book)}
                            disabled={stockLimitReached}
                        >
                            {stockLimitReached
                                ? "Sin más unidades disponibles"
                                : "Añadir al carrito"}
                        </button>

                    </div>

                </div>

            </article>

        </main>
    );
}

export default BookDetailPage;