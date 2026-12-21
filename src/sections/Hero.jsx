import logoTaller from '../assets/taller/logo.webp';
import './Hero.css';

export function Hero() {
    return (
        <section id="inicio" className="section hero-section">
            <div className="container hero-grid">
                <div className="hero-content">
                    <span className="hero-badge">Taller · Grabado Láser y Letras</span>
                    <h1>Grabado Láser Personalizado y Renta de Letras Gigantes</h1>
                    <p className="hero-description">
                        Creamos piezas en madera, acrílico y regalos personalizados con precisión láser,
                        además de renta y venta de letras gigantes para tus eventos.
                    </p>

                    <div className="hero-actions">
                        <a href="#contacto" className="btn btn-primary hero-whatsapp-btn">
                            Botón para WhatsApp
                        </a>
                        <a href="#catalogo" className="btn btn-outline">
                            Ver catálogo
                        </a>
                    </div>
                </div>

                <div className="hero-media">
                    <div className="hero-image-placeholder">
                        <img
                            src={logoTaller}
                            alt="Letrero de madera Dream Maker con tipografía azul"
                            className="hero-logo"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}