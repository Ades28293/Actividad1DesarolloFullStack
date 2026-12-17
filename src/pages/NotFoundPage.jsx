import { Link } from 'react-router-dom';

function NotFoundPage() {
    return (
        <main className="catalogue-page not-found">
            <h1>404 · Página no encontrada</h1>
            <p>La página solicitada no existe. Comprueba la dirección o explora nuestros libros.</p>
            <nav aria-label="Opciones de navegación">
                <Link className="back-link" to="/">Regresar al inicio</Link>
                <Link className="back-link" to="/books">Explorar el catálogo</Link>
            </nav>
        </main>
    );
}

export default NotFoundPage;
