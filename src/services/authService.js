
import users from '../mocks/users';

// Devolver únicamente los datos del perfil
function toPublicUser(user) {

    return {
        id: user.id,
        name: user.name,
        email: user.email,
        city: user.city
    };
}

// Validar credenciales
export function authenticateUser(email, password) {

    const user = users.find((item) =>
        item.email.toLowerCase() === email.trim().toLowerCase()
        && item.password === password
    );

    return user ? toPublicUser(user) : null;
}

// Buscar un usuario por identificador
export function getUserById(id) {

    const user = users.find((item) => item.id === id);

    return user ? toPublicUser(user) : null;
}
