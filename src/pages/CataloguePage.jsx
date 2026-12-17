
import { useState } from 'react';

import BookList from '../components/BookList';
import SearchBar from '../components/SearchBar';


import { getBooks } from '../services/catalogueService';

function CataloguePage() {

    // Estado del buscador
    const [search, setSearch] = useState('');

    // Obtener todos los libros
    const books = getBooks();

    // Filtrar únicamente por título
    const filteredBooks = books.filter((book) =>
        book.title.toLowerCase().includes(
            search.trim().toLowerCase()
        )
    );

    return (
        <main className="catalogue-page">

            <h1>Catálogo de libros</h1>

            <p>Encuentra tu próxima lectura.</p>

            <SearchBar
                value={search}
                onSearchChange={setSearch}
            />

            <p aria-live="polite">
                Libros encontrados: {filteredBooks.length} de {books.length}
            </p>

            <BookList books={filteredBooks} />

        </main>
    );
}

export default CataloguePage;
