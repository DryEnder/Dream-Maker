import { useState } from 'react';
import './Navbar.css';

export function Navbar() {
    const [menuAbierto, setMenuAbierto] = useState(false);

    const enlaces = [
        { label: 'Catálogo', href: '#catalogo' },
        { label: 'Renta y Letras', href: '#renta-letras' },
        { label: 'Cotizar / Proceso', href: '#cotizar' },
        { label: 'Nosotros', href: '#nosotros' },
        { label: 'Contacto y Soporte', href: '#contacto' },
    ];

    const cerrarMenu = () => setMenuAbierto(false);

    return (
        <header className="navbar-wrapper">
            <div className="container">
                <div className="navbar-pill">
                    <a href="#inicio" className="nav-chip nav-logo" onClick={cerrarMenu}>
                        Dream <span className="nav-logo-accent">Maker</span>
                    </a>

                    <button
                        type="button"
                        className="navbar-toggle"
                        onClick={() => setMenuAbierto(!menuAbierto)}
                        aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
                        aria-expanded={menuAbierto}
                    >
                        {menuAbierto ? '✕' : '☰'}
                    </button>

                    <nav
                        className={`navbar-drawer ${menuAbierto ? 'activo' : ''}`}
                        aria-label="Menú principal"
                    >
                        {/* Cabecera visible dentro del panel lateral en celular */}
                        <div className="drawer-header">
                            <a href="#inicio" className="nav-chip nav-logo" onClick={cerrarMenu}>
                                Dream <span className="nav-logo-accent">Maker</span>
                            </a>
                            <button
                                type="button"
                                className="drawer-close"
                                onClick={cerrarMenu}
                                aria-label="Cerrar menú"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="drawer-links">
                            {enlaces.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className="nav-chip"
                                    onClick={cerrarMenu}
                                >
                                    {item.label}
                                </a>
                            ))}
                        </div>

                        {/* Redes sociales al fondo del drawer en celular */}
                        <div className="drawer-social">
                            <a href="#contacto" className="social-circle" onClick={cerrarMenu} aria-label="WhatsApp">
                                WA
                            </a>
                            <a href="#contacto" className="social-circle" onClick={cerrarMenu} aria-label="Instagram">
                                IG
                            </a>
                            <a href="#contacto" className="social-circle" onClick={cerrarMenu} aria-label="Facebook">
                                FB
                            </a>
                        </div>
                    </nav>
                </div>
            </div>

            {/* Fondo oscuro semitransparente detrás del panel lateral en celular */}
            {menuAbierto && (
                <div
                    className="drawer-backdrop"
                    onClick={cerrarMenu}
                    aria-hidden="true"
                />
            )}
        </header>
    );
}