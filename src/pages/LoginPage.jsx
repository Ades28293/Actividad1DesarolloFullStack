import { useContext } from 'react';

import { Navigate } from 'react-router-dom';

import AuthContext from '../context/AuthContext';

import LoginForm from '../components/LoginForm';

import loginImage from '../assets/landing-hero.png';

function LoginPage() {

    const { isAuthenticated } = useContext(AuthContext);

    if (isAuthenticated) {
        return <Navigate to="/profile" replace />;
    }

    return (
        <main className="login-page">

            <section className="login-layout">

                {/* Formulario de inicio de sesión */}

                <div className="login-content">

                    <h1 className="login-title">
                        Bienvenido de nuevo
                    </h1>

                    <p className="login-description">
                        Inicia sesión para acceder a tu cuenta,
                        consultar tus pedidos y realizar compras.
                    </p>

                    <LoginForm />

                </div>

                {/* Imagen decorativa */}

                <div className="login-visual">

                    <img
                        src={loginImage}
                        alt=""
                        className="login-image"
                    />

                </div>

            </section>

        </main>
    );
}

export default LoginPage;