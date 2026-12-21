import { useRef, useState } from 'react';
import { categoriasCatalogo, catalogoItems } from '../data/catalogoData';
import './Catalogo.css';

export function Catalogo() {
    const [categoriaActiva, setCategoriaActiva] = useState('madera');
    const trackRef = useRef(null);

    const items = catalogoItems[categoriaActiva] ?? [];

    const cambiarCategoria = (id) => {
        setCategoriaActiva(id);
        if (trackRef.current) {
            trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        }
    };

    const moverCarrusel = (direccion) => {
        const track = trackRef.current;
        if (!track) return;

        const paso = track.clientWidth;
        const maxScroll = track.scrollWidth - track.clientWidth;

        if (direccion > 0 && track.scrollLeft >= maxScroll - 8) {
            track.scrollTo({ left: 0, behavior: 'smooth' });
            return;
        }

        if (direccion < 0 && track.scrollLeft <= 8) {
            track.scrollTo({ left: maxScroll, behavior: 'smooth' });
            return;
        }

        track.scrollBy({ left: direccion * paso, behavior: 'smooth' });
    };

    return (
        <section id="catalogo" className="section catalogo-section">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">Portafolio láser</span>
                    <h2>Catálogo</h2>
                    <p>
                        Explora nuestros trabajos de grabado en madera, regalos y trofeos, y proyectos especiales.
                    </p>
                </div>

                <div className="catalogo-tabs" role="tablist" aria-label="Categorías del catálogo">
                    {categoriasCatalogo.map((cat) => (
                        <button
                            key={cat.id}
                            type="button"
                            role="tab"
                            aria-selected={categoriaActiva === cat.id}
                            className={`catalogo-tab-btn ${categoriaActiva === cat.id ? 'activo' : ''}`}
                            onClick={() => cambiarCategoria(cat.id)}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                <div className="catalogo-carousel-wrapper">
                    <button
                        type="button"
                        className="catalogo-arrow prev"
                        onClick={() => moverCarrusel(-1)}
                        aria-label="Ver trabajos anteriores"
                    >
                        ‹
                    </button>

                    <div className="catalogo-track" ref={trackRef}>
                        {items.map((item) => (
                            <article key={item.id} className="catalogo-card">
                                <div className="catalogo-card-media">
                                    <img src={item.imagen} alt={item.alt} />
                                </div>

                                <div className="catalogo-card-body">
                                    <span className="catalogo-card-badge">{item.detalle}</span>
                                    <h3>{item.titulo}</h3>
                                    <p>{item.descripcion}</p>
                                    <a href="#cotizar" className="btn catalogo-card-btn">
                                        Cotizar pieza
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>

                    <button
                        type="button"
                        className="catalogo-arrow next"
                        onClick={() => moverCarrusel(1)}
                        aria-label="Ver más trabajos"
                    >
                        ›
                    </button>
                </div>
            </div>
        </section>
    );
}