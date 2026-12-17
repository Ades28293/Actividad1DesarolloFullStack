import { useContext } from 'react';
import { Link, useParams } from 'react-router-dom';

import { getBookById } from '../services/catalogueService';

import CartContext from '../context/CartContext';

import BookCover from '../components/BookCover';

function BookDetailPage() {

    const { bookId } = useParams();

    const { cart, addBook } = useContext(CartContext);

    const book = getBookById(bookId);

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

    const cartItem = cart.find(
        (item) => item.id === book.id
    );

    const quantityInCart = cartItem
        ? cartItem.quantity
        : 0;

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

                        <span className="detail-price">
                            ${book.price.toFixed(2)}
                        </span>

                        <button
                            type="button"
                            className="detail-add-button"
                            onClick={() => addBook(book)}
                            disabled={quantityInCart >= book.stock}
                        >
                            {quantityInCart >= book.stock
                                ? 'Sin más unidades disponibles'
                                : 'Añadir al carrito'}
                        </button>

                        <p
                            className="detail-cart-quantity"
                            aria-live="polite"
                        >
                            Unidades en tu carrito: {quantityInCart}
                        </p>

                    </div>

                </div>

            </article>

        </main>
    );
}

export default BookDetailPage;