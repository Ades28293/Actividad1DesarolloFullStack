
import { useState, useContext } from 'react';

import { useNavigate } from 'react-router-dom';

import AuthContext from '../context/AuthContext';

function LoginForm() {

    const [email, setEmail] = useState('');

    const [password, setPassword] = useState('');

    const [error, setError] = useState('');

    const { login } = useContext(AuthContext);

    const navigate = useNavigate();

    function handleSubmit(event) {

        event.preventDefault();

        setError('');

        const success = login(email, password);

        if (success) {

            navigate('/profile', { replace: true });

        } else {

            setError('Correo electrónico o contraseña incorrectos.');
        }
    }

    return (
        <form
            className="login-form"
            onSubmit={handleSubmit}
        >

            <label htmlFor="email">
                Correo electrónico
            </label>

            <input
                id="email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
            />

            <label htmlFor="password">
                Contraseña
            </label>

            <input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
            />

            {error && (
                <p className="form-error" role="alert">
                    {error}
                </p>
            )}

            <button
                type="submit"
                className="primary-button"
            >
                Iniciar sesión
            </button>

        </form>
    );
}

export default LoginForm;
