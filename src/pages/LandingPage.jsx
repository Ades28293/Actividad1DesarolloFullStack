import { Link } from 'react-router-dom';
import landingHero from '../assets/landing-hero.png';

function LandingPage() {
    return (
        <main className="landing-page">

            <section className="hero">

                <div className="hero-content">

                    <h1 className="hero-title">
                        Tu próxima historia
                        comienza aquí.
                    </h1>

                    <p className="hero-description">
                        Descubre libros que despiertan tu
                        imaginación, amplían tus horizontes
                        y te acompañan en cada nueva aventura.
                    </p>

                    <Link
                        to="/books"
                        className="hero-button"
                    >
                        Explorar catálogo
                        <span aria-hidden="true"> →</span>
                    </Link>

                </div>

                <div className="hero-visual">

                    <img
                        src={landingHero}
                        alt="Colección de libros en un ambiente
                        cálido de lectura"
                        className="hero-image"
                    />

                </div>

            </section>

        </main>
    );
}

export default LandingPage;