
import AuthContext from './AuthContext';

import useLocalStorage from '../hooks/useLocalStorage';

import {
    authenticateUser,
    getUserById
} from '../services/authService';

function AuthProvider({ children }) {

    const [userId, setUserId] = useLocalStorage(
        'relatos-de-papel:userId',
        null
    );

    const user = getUserById(userId);

    const isAuthenticated = user !== null;

    // Inicio de sesión simulado
    function login(email, password) {

        const authenticatedUser = authenticateUser(
            email,
            password
        );

        if (!authenticatedUser) {
            return false;
        }

        setUserId(authenticatedUser.id);

        return true;
    }

    // Cierre de sesión
    function logout() {
        setUserId(null);
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;
