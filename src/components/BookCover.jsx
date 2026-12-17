// Portadas existentes de public/covers, organizadas por género.
const coversByCategory = {
    'Novela': [1, 17],
    'Ciencia ficción': [2, 9, 16, 30],
    'Fantasía': [3, 7, 12, 20, 28],
    'Historia': [4, 13, 24],
    'Misterio': [5, 14, 23],
    'Desarrollo personal': [6, 15, 29],
    'Romance': [8, 11, 19, 26],
    'Aventura': [10, 18, 25],
    'Tecnología': [21, 22, 27]
};

function getCoverCode(book) {
    const bookId = Number(book.id);

    // Los primeros 30 libros mantienen su portada original.
    if (Number.isInteger(bookId) && bookId >= 1 && bookId <= 30) {
        return 'LIB-' + String(bookId).padStart(3, '0');
    }

    // Para los libros adicionales, seleccionamos una portada
    // existente de la misma categoría y la rotamos por grupos.
    const covers = coversByCategory[book.category] ?? [1];
    const group = Number.isInteger(bookId) && bookId > 30
        ? Math.floor((bookId - 31) / 30)
        : 0;

    const coverNumber = covers[group % covers.length];

    return 'LIB-' + String(coverNumber).padStart(3, '0');
}

function BookCover({ book }) {

    const coverCode = getCoverCode(book);
    const coverUrl =
        `${import.meta.env.BASE_URL}covers/${coverCode}.webp`;

    return (
        <img
            src={coverUrl}
            alt=""
            className="book-cover"
            loading="lazy"
            width={322}
            height={483}
        />
    );
}

export default BookCover;
