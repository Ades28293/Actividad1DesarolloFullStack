import { useState } from 'react';

import {
    Outlet,
    useLocation
} from 'react-router-dom';

import Header from '../components/Header';
import Footer from '../components/Footer';
import CartDrawer from '../components/CartDrawer';

function MainLayout() {

    const { key } = useLocation();

    const [isCartOpen, setIsCartOpen] = useState(false);

    const [locationKey, setLocationKey] = useState(key);

    if (locationKey !== key) {
        setLocationKey(key);
        setIsCartOpen(false);
    }

    function openCart() {
        setIsCartOpen(true);
    }

    function toggleCart() {
        setIsCartOpen(
            (previousValue) => !previousValue
        );
    }

    function closeCart() {
        setIsCartOpen(false);
    }

    return (
        <div className="site-shell">
            <Header
                isCartOpen={isCartOpen}
                onToggleCart={toggleCart}
            />

            {isCartOpen && (
                <CartDrawer onClose={closeCart} />
            )}

            <div className="site-content">
                <Outlet context={{ openCart }} />
            </div>

            <Footer />

        </div>
    );
}

export default MainLayout;