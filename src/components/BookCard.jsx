import { Link, useLocation } from 'react-router-dom';
import BookCover from './BookCover';

function BookCard({ book }) {
    const { search } = useLocation();

    return (
        <article className="catalogue-card">

            <Link
                to={`/books/${book.id}`}
                state={{ catalogueSearch: search }}
                className="catalogue-card-link"
            >

                <div className="catalogue-cover">
                    <BookCover book={book} />
                </div>

                <div className="catalogue-card-body">

                    <span className="book-category">
                        {book.category}
                    </span>

                    <h2 className="book-title">
                        {book.title}
                    </h2>

                    <p className="book-author">
                        {book.author}
                    </p>

                    <div className="book-card-bottom">

                        <span className="book-price">
                            ${book.price.toFixed(2)}
                        </span>

                        <span className="book-details-link">
                            Ver detalles →
                        </span>

                    </div>

                </div>

            </Link>

        </article>
    );
}

export default BookCard;