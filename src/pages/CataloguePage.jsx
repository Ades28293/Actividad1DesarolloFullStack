
import { useSearchParams } from 'react-router-dom';

import BookList from '../components/BookList';
import Pagination from '../components/Pagination';
import SearchBar from '../components/SearchBar';


import { getBooks } from '../services/catalogueService';

const PAGE_SIZE = 20;

function CataloguePage() {

    const [params, setParams] = useSearchParams();
    const search = params.get('search') ?? '';

    function handleSearch(value) {
        const next = new URLSearchParams(params);
        if (value) next.set('search', value);
        else next.delete('search');
        next.delete('page');
        // Reemplazar la entrada evita un paso de historial por cada tecla.
        setParams(next, { replace: true });
    }

    function handlePageChange(number) {
        if (number === page) return;

        const next = new URLSearchParams(params);
        if (number === 1) next.delete('page');
        else next.set('page', String(number));
        setParams(next);
    }

    const query = search.trim().toLowerCase();
    const books = getBooks();

    // Filtrar únicamente por título
    const filteredBooks = books.filter((book) =>
        book.title.toLowerCase().includes(query)
    );

    const total = filteredBooks.length;
    const totalPages = Math.ceil(total / PAGE_SIZE);

    // Validar sobre el total filtrado antes de calcular los índices.
    const rawPage = params.get('page') ?? '1';
    const requested = Number(rawPage);
    const page = /^\d+$/.test(rawPage) && requested >= 1 && requested <= totalPages
        ? requested
        : 1;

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
                onPageChange={handlePageChange}
            />

        </main>
    );
}

export default CataloguePage;
