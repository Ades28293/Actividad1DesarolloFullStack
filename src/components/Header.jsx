
import { useContext } from 'react';

import {
    Link,
    NavLink,
    useNavigate
} from 'react-router-dom';

import CartContext from '../context/CartContext';
import AuthContext from '../context/AuthContext';

function Header({ canShowCart, isCartOpen, onToggleCart }) {

    const { cartCount } = useContext(CartContext);

    const { isAuthenticated, logout } =
        useContext(AuthContext);

    const navigate = useNavigate();

    function handleLogout() {

        logout();

        navigate('/books');
    }

    return (
    <header className="site-header">

        <div className="header-inner">

            <Link to="/" className="brand">
                Relatos <span>de papel</span>
            </Link>

            <nav
                className="main-nav"
                aria-label="Navegación principal"
            >
                <NavLink to="/" end>
                    Inicio
                </NavLink>

                <NavLink to="/books">
                    Catálogo
                </NavLink>

                {isAuthenticated ? (
                    <>
                        <NavLink to="/profile">
                            Mi perfil
                        </NavLink>

                        <button
                            type="button"
                            className="nav-action"
                            onClick={handleLogout}
                        >
                            Cerrar sesión
                        </button>
                    </>
                ) : (
                    <NavLink to="/login">
                        Iniciar sesión
                    </NavLink>
                )}

                {canShowCart && (
                    <button
                        type="button"
                        className="cart-button"
                        onClick={onToggleCart}
                        aria-expanded={isCartOpen}
                    >
                        Carrito

                        <span className="cart-count">
                            {cartCount}
                        </span>

                    </button>
                )}

            </nav>

        </div>

    </header>
);
}

export default Header;
