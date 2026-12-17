import { useState } from 'react';

import {
    Outlet,
    useLocation,
    useMatch
} from 'react-router-dom';

import Header from '../components/Header';
import Footer from '../components/Footer';
import CartDrawer from '../components/CartDrawer';

function MainLayout() {

    const { key } = useLocation();
    const catalogue = useMatch('/books');
    const detail = useMatch('/books/:bookId');
    const canShowCart = Boolean(catalogue || detail);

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
                canShowCart={canShowCart}
                isCartOpen={isCartOpen}
                onToggleCart={toggleCart}
            />

            {canShowCart && isCartOpen && (
                <CartDrawer
                    onClose={closeCart}
                    detailBookId={Number(detail?.params.bookId)}
                />
            )}

            <div className="site-content">
                <Outlet context={{ openCart }} />
            </div>

            <Footer />

        </div>
    );
}

export default MainLayout;