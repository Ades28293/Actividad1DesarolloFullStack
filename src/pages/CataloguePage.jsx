
import { useState } from 'react';

import BookList from '../components/BookList';
import Pagination from '../components/Pagination';
import SearchBar from '../components/SearchBar';


import { getBooks } from '../services/catalogueService';

const PAGE_SIZE = 20;

function CataloguePage() {

    // Estado del buscador
    const [search, setSearch] = useState('');

    const [page, setPage] = useState(1);

    function handleSearch(value) {
        setSearch(value);
        setPage(1);
    }

    const query = search.trim().toLowerCase();
    const books = getBooks();

    // Filtrar únicamente por título
    const filteredBooks = books.filter((book) =>
        book.title.toLowerCase().includes(query)
    );

    const total = filteredBooks.length;
    const totalPages = Math.ceil(total / PAGE_SIZE);
    const start = (page - 1) * PAGE_SIZE;
    const end = Math.min(start + PAGE_SIZE, total);
    const visibleBooks = filteredBooks.slice(start, end);

    return (
        <main className="catalogue-page">

            <h1>Catálogo de libros</h1>

            <p>Encuentra tu próxima lectura.</p>

            <SearchBar
                value={search}
                onSearchChange={handleSearch}
            />

            <p aria-live="polite">
                {total === 0
                    ? '0 libros encontrados'
                    : `Mostrando ${start + 1}-${end} de ${total} ${total === 1 ? 'libro' : 'libros'}`}
            </p>

            <BookList books={visibleBooks} />

            <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
            />

        </main>
    );
}

export default CataloguePage;
