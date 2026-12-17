import { useContext } from 'react';

import AuthContext from '../context/AuthContext';
import OrdersContext from '../context/OrdersContext';

import OrderHistory from '../components/OrderHistory';

function ProfilePage() {

    const { user } = useContext(AuthContext);
    const { getRecentOrders } = useContext(OrdersContext);

    const recentOrders = getRecentOrders(user.id);

    // Obtener las iniciales del usuario
    const initials = user.name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((name) => name.charAt(0))
        .join('')
        .toUpperCase();

    return (
        <main className="profile-page">

            <h1 className="profile-title">
                Mi perfil
            </h1>

            {/* Información del usuario */}

            <section className="profile-summary">

                <div
                    className="profile-avatar"
                    aria-hidden="true"
                >
                    {initials}
                </div>

                <div className="profile-information">

                    <h2>{user.name}</h2>

                    <p>
                        <strong>Correo electrónico:</strong>
                        {' '}{user.email}
                    </p>

                    <p>
                        <strong>Ciudad:</strong>
                        {' '}{user.city}
                    </p>

                </div>

            </section>

            {/* Historial de pedidos */}

            <section className="profile-orders">

                <h2 className="profile-section-title">
                    Últimos cinco pedidos
                </h2>

                <OrderHistory orders={recentOrders} />

            </section>

        </main>
    );
}

export default ProfilePage;