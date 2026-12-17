
import {
    BrowserRouter,
    Routes,
    Route
} from 'react-router-dom';

import MainLayout from '../layouts/MainLayout';

import LandingPage from '../pages/LandingPage';
import CataloguePage from '../pages/CataloguePage';
import BookDetailPage from '../pages/BookDetailPage';
import LoginPage from '../pages/LoginPage';
import ProfilePage from '../pages/ProfilePage';
import CheckoutPage from '../pages/CheckoutPage';

import NotFoundPage from '../pages/NotFoundPage';

import ProtectedRoute from './ProtectedRoute';

function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<MainLayout />}>

                    {/* Rutas públicas */}

                    <Route
                        index
                        element={<LandingPage />}
                    />

                    <Route
                        path="books"
                        element={<CataloguePage />}
                    />

                    <Route
                        path="books/:bookId"
                        element={<BookDetailPage />}
                    />

                    <Route
                        path="login"
                        element={<LoginPage />}
                    />

                    {/* Rutas protegidas */}

                    <Route element={<ProtectedRoute />}>

                        <Route
                            path="profile"
                            element={<ProfilePage />}
                        />

                        <Route
                            path="checkout"
                            element={<CheckoutPage />}
                        />

                    </Route>

                    <Route path="*" element={<NotFoundPage />} />

                </Route>

            </Routes>
        </BrowserRouter>
    );
}

export default AppRouter;
