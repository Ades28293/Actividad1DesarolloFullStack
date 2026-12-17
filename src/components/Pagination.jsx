function Pagination({ page, totalPages, onPageChange }) {
    if (totalPages <= 1) return null;

    const pages = [];
    for (let number = 1; number <= totalPages; number++) {
        if (number === 1 || number === totalPages || Math.abs(number - page) <= 1) {
            pages.push(number);
        } else if (pages.at(-1) !== null) {
            pages.push(null);
        }
    }

    return (
        <nav className="pagination" aria-label="Páginas del catálogo">
            <button
                type="button"
                aria-label="Página anterior"
                disabled={page === 1}
                onClick={() => onPageChange(page - 1)}
            >
                ‹
            </button>

            {pages.map((number, index) => number === null ? (
                <span key={`gap-${index}`} aria-hidden="true">…</span>
            ) : (
                <button
                    key={number}
                    type="button"
                    aria-label={`Página ${number}`}
                    aria-current={number === page ? 'page' : undefined}
                    onClick={() => onPageChange(number)}
                >
                    {number}
                </button>
            ))}

            <button
                type="button"
                aria-label="Página siguiente"
                disabled={page === totalPages}
                onClick={() => onPageChange(page + 1)}
            >
                ›
            </button>
        </nav>
    );
}

export default Pagination;
