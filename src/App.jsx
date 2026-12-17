
import AppRouter from './routes/AppRouter';

import AuthProvider from './context/AuthProvider';
import CartProvider from './context/CartProvider';
import OrdersProvider from './context/OrdersProvider';

function App() {
    return (
        <AuthProvider>

            <CartProvider>

                <OrdersProvider>

                    <AppRouter />

                </OrdersProvider>

            </CartProvider>

        </AuthProvider>
    );
}

export default App;
