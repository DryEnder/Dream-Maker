import { useRef } from 'react';
import { infoNosotros } from '../data/nosotrosData';
import './Nosotros.css';

export function Nosotros() {
    const { quienesSomos, pilares, casosReales } = infoNosotros;
    const casosRef = useRef(null);

    const moverCasos = (direccion) => {
        if (!casosRef.current) return;
        const anchoVisible = casosRef.current.clientWidth;
        casosRef.current.scrollBy({
            left: direccion * (anchoVisible * 0.85),
            behavior: 'smooth',
        });
    };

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

                {/* Quiénes somos: texto + espacio de imagen */}
                <div className="nosotros-intro-box">
                    <div className="nosotros-intro-texto">
                        <span className="nosotros-badge">{quienesSomos.badge}</span>
                        <h3>{quienesSomos.titulo}</h3>
                        <p>{quienesSomos.descripcion}</p>
                    </div>
                    <div className="nosotros-intro-media">
                        <span>Imagen del taller</span>
                    </div>
                </div>

                {/* Taller y Maquinaria + Calidad y Materiales */}
                <div className="nosotros-pilares-grid">
                    {pilares.map((pilar) => (
                        <article key={pilar.id} className="nosotros-pilar-card">
                            <div className="nosotros-pilar-top">
                                <span className="nosotros-pilar-icon" aria-hidden="true" />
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
                            {casosReales.map((caso) => (
                                <article key={caso.id} className="nosotros-caso-card">
                                    <div className="nosotros-caso-media">
                                        <span>Caso real o proyecto</span>
                                    </div>
                                    <div className="nosotros-caso-banner">
                                        <span>{caso.titulo}</span>
                                    </div>
                                    <div className="nosotros-caso-body">
                                        <span className="nosotros-caso-tag">{caso.categoria}</span>
                                        <p>{caso.descripcion}</p>
                                    </div>
                                </article>
                            ))}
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