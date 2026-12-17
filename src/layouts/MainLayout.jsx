import { useState } from 'react';

import {
    Outlet,
    useLocation
} from 'react-router-dom';

import Header from '../components/Header';
import Footer from '../components/Footer';
import CartDrawer from '../components/CartDrawer';

function HeaderWithCart() {

    const [isCartOpen, setIsCartOpen] = useState(false);

    function toggleCart() {
        setIsCartOpen(
            (previousValue) => !previousValue
        );
    }

    function closeCart() {
        setIsCartOpen(false);
    }

    return (
        <>
            <Header
                isCartOpen={isCartOpen}
                onToggleCart={toggleCart}
            />

            {isCartOpen && (
                <CartDrawer onClose={closeCart} />
            )}
        </>
    );
}

function MainLayout() {

    const location = useLocation();

    return (
        <div className="site-shell">

            <HeaderWithCart key={location.key} />

            <div className="site-content">
                <Outlet />
            </div>

            <Footer />

        </div>
    );
}

export default MainLayout;