
function SearchBar({ value, onSearchChange }) {
    return (
        <div className="search-bar">

            <label htmlFor="book-search">
                Buscar libros
            </label>

            <input
                id="book-search"
                type="search"
                placeholder="Buscar por título..."
                value={value}
                onChange={(event) => onSearchChange(event.target.value)}
            />

        </div>
    );
}

export default SearchBar;
