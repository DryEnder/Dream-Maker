import { useRef } from 'react';
import { infoNosotros } from '../data/nosotrosData';
import taller1 from '../assets/taller/taller1.webp';
import taller2 from '../assets/taller/taller2.webp';
import taller3 from '../assets/taller/taller3.webp';
import taller4 from '../assets/taller/taller4.webp';
import taller5 from '../assets/taller/taller5.webp';
import './Nosotros.css';

const fotosCasosFallback = [taller2, taller3, taller4, taller5];

function IconoPilar({ pilar }) {
    const texto = `${pilar.id ?? ''} ${pilar.badge ?? ''} ${pilar.titulo ?? ''}`.toLowerCase();
    const esMateriales = texto.includes('material') || texto.includes('calidad') || texto.includes('acrílico');

    if (esMateriales) {
        return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 17 12 22 22 17" />
                <polyline points="2 12 12 17 22 12" />
            </svg>
        );
    }

    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
    );
}

export function Nosotros() {
    const { quienesSomos, pilares, casosReales } = infoNosotros;
    const casosRef = useRef(null);

    const moverCasos = (direccion) => {
        if (!casosRef.current) return;
        const track = casosRef.current;
        const maxScroll = track.scrollWidth - track.clientWidth;

        if (maxScroll <= 0) return;

        if (direccion > 0 && track.scrollLeft >= maxScroll - 8) {
            track.scrollTo({ left: 0, behavior: 'smooth' });
            return;
        }

        if (direccion < 0 && track.scrollLeft <= 8) {
            track.scrollTo({ left: maxScroll, behavior: 'smooth' });
            return;
        }

        track.scrollBy({
            left: direccion * (track.clientWidth * 0.85),
            behavior: 'smooth',
        });
    };

    const fotoTaller = quienesSomos.imagen ?? taller1;

    return (
        <section id="nosotros" className="section nosotros-section">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">Conoce el taller</span>
                    <h2>Nosotros</h2>
                    <p>
                        Conoce quiénes somos, cómo trabajamos en el taller, los materiales que empleamos y
                        ejemplos de proyectos reales.
                    </p>
                </div>

                {/* Quiénes somos: texto + foto del taller */}
                <div className="nosotros-intro-box">
                    <div className="nosotros-intro-texto">
                        <span className="nosotros-badge">{quienesSomos.badge}</span>
                        <h3>{quienesSomos.titulo}</h3>
                        <p>{quienesSomos.descripcion}</p>
                    </div>
                    <div className="nosotros-intro-media">
                        <img
                            src={fotoTaller}
                            alt={quienesSomos.alt || 'Vista del taller Dream Maker'}
                        />
                    </div>
                </div>

                {/* Taller y Maquinaria + Calidad y Materiales */}
                <div className="nosotros-pilares-grid">
                    {pilares.map((pilar) => (
                        <article key={pilar.id} className="nosotros-pilar-card">
                            <div className="nosotros-pilar-top">
                                <span className="nosotros-pilar-icon" aria-hidden="true">
                                    <IconoPilar pilar={pilar} />
                                </span>
                                <div>
                                    <span className="nosotros-badge">{pilar.badge}</span>
                                    <h3>{pilar.titulo}</h3>
                                </div>
                            </div>
                            <p>{pilar.descripcion}</p>
                            <ul className="nosotros-puntos-list">
                                {pilar.puntos.map((punto) => (
                                    <li key={punto}>{punto}</li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>

                {/* Portafolio / Casos reales en carrusel de 1 fila con flechas */}
                <div className="nosotros-portafolio">
                    <div className="nosotros-portafolio-header">
                        <h3>Portafolio / Casos Reales</h3>
                        <p>Algunos ejemplos de entregas y montajes realizados en el taller.</p>
                    </div>

                    <div className="nosotros-carousel-wrapper">
                        <button
                            type="button"
                            className="nosotros-arrow prev"
                            onClick={() => moverCasos(-1)}
                            aria-label="Ver casos anteriores"
                        >
                            ‹
                        </button>

                        <div className="nosotros-casos-track" ref={casosRef}>
                            {casosReales.map((caso, idx) => {
                                const fotoCaso = caso.imagen ?? fotosCasosFallback[idx % fotosCasosFallback.length];

                                return (
                                    <article key={caso.id} className="nosotros-caso-card">
                                        <div className="nosotros-caso-media">
                                            <img
                                                src={fotoCaso}
                                                alt={caso.alt || caso.titulo}
                                            />
                                        </div>
                                        <div className="nosotros-caso-banner">
                                            <span>{caso.titulo}</span>
                                        </div>
                                        <div className="nosotros-caso-body">
                                            <span className="nosotros-caso-tag">{caso.categoria}</span>
                                            <p>{caso.descripcion}</p>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>

                        <button
                            type="button"
                            className="nosotros-arrow next"
                            onClick={() => moverCasos(1)}
                            aria-label="Ver más casos"
                        >
                            ›
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}