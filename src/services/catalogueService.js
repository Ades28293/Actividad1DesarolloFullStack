
import books from '../mocks/books';

export function getBooks() {
    return books;
}

export function getBookById(id) {
    return books.find((book) => book.id === Number(id));
}
