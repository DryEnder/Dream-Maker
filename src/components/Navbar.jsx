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
                        <span className="hamburger-icon" aria-hidden="true">
                            <span />
                            <span />
                            <span />
                        </span>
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
                                <span className="close-icon" aria-hidden="true">
                                    <span />
                                    <span />
                                </span>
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
                            <a
                                href="#contacto"
                                className="social-circle"
                                onClick={cerrarMenu}
                                aria-label="WhatsApp"
                            >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path
                                        fill="currentColor"
                                        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2m5.82 14.02c-.24.68-1.4 1.3-1.92 1.38-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07s.77-2.18 1.04-2.48c.27-.3.6-.37.8-.37h.58c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.08.18-.2.76-.88.96-1.19.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.22.58.35.07.12.07.72-.17 1.4"
                                    />
                                </svg>
                            </a>

                            <a
                                href="#contacto"
                                className="social-circle"
                                onClick={cerrarMenu}
                                aria-label="Instagram"
                            >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path
                                        fill="currentColor"
                                        d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3"
                                    />
                                </svg>
                            </a>

                            <a
                                href="#contacto"
                                className="social-circle"
                                onClick={cerrarMenu}
                                aria-label="Facebook"
                            >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path
                                        fill="currentColor"
                                        d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z"
                                    />
                                </svg>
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