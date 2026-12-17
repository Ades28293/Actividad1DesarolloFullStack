
import BookCard from './BookCard';

function BookList({ books }) {

    if (books.length === 0) {
        return (
            <p className="empty-results">
                No se encontraron libros con ese título.
            </p>
        );
    }

    return (
        <section className="book-list">

            {books.map((book) => (
                <BookCard
                    key={book.id}
                    book={book}
                />
            ))}

        </section>
    );
}

export default BookList;
