import './Footer.css';

export function Footer() {
    return (
        <footer className="site-footer">
            <div className="container footer-content">
                <div>
                    <strong>Dream Maker</strong>
                    <p>Grabado láser personalizado y renta/venta de letras.</p>
                </div>

                <div className="footer-links">
                    <a href="#inicio">Inicio</a>
                    <a href="#catalogo">Catálogo</a>
                    <a href="#renta-letras">Renta y Letras</a>
                    <a href="#cotizar">Cotizar</a>
                    <a href="#nosotros">Nosotros</a>
                    <a href="#contacto">Contacto</a>
                </div>
            </div>
        </footer>
    );
}