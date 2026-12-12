import { useRef, useState } from 'react';
import { categoriasCatalogo, productosCatalogo } from '../data/catalogoData';
import './Catalogo.css';

export function Catalogo() {
    const [categoriaActiva, setCategoriaActiva] = useState('todos');
    const carruselRef = useRef(null);

    const productosFiltrados =
        categoriaActiva === 'todos'
            ? productosCatalogo
            : productosCatalogo.filter((item) => item.categoria === categoriaActiva);

    const cambiarCategoria = (id) => {
        setCategoriaActiva(id);
        if (carruselRef.current) {
            carruselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        }
    };

    const moverCarrusel = (direccion) => {
        if (!carruselRef.current) return;
        const anchoVisible = carruselRef.current.clientWidth;
        carruselRef.current.scrollBy({
            left: direccion * (anchoVisible * 0.8),
            behavior: 'smooth',
        });
    };

    return (
        <section id="catalogo" className="section catalogo-section">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">Nuestro trabajo</span>
                    <h2>Catálogo</h2>
                    <p>
                        Explora nuestras líneas de grabado láser en madera, regalos personalizados y
                        proyectos especiales hechos a medida.
                    </p>
                </div>

                {/* Pestañas de categorías */}
                <div className="catalogo-tabs" role="tablist" aria-label="Categorías del catálogo">
                    {categoriasCatalogo.map((cat) => (
                        <button
                            key={cat.id}
                            type="button"
                            role="tab"
                            aria-selected={categoriaActiva === cat.id}
                            className={`catalogo-tab ${categoriaActiva === cat.id ? 'activo' : ''}`}
                            onClick={() => cambiarCategoria(cat.id)}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* Contenedor con controles izquierda / derecha */}
                <div className="catalogo-carousel-wrapper">
                    <button
                        type="button"
                        className="catalogo-arrow prev"
                        onClick={() => moverCarrusel(-1)}
                        aria-label="Ver productos anteriores"
                    >
                        ‹
                    </button>

                    <div className="catalogo-track" ref={carruselRef}>
                        {productosFiltrados.map((producto) => (
                            <article key={producto.id} className="catalogo-card">
                                <div className="catalogo-card-media">
                                    <span>Foto del producto</span>
                                </div>

                                <div className="catalogo-card-body">
                                    <span className="catalogo-card-tag">{producto.etiqueta}</span>
                                    <h3>{producto.titulo}</h3>
                                    <p>{producto.descripcion}</p>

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
                        aria-label="Ver más productos"
                    >
                        ›
                    </button>
                </div>

                {/* Bloque inferior para diseños personalizados */}
                <div className="catalogo-footer-banner">
                    <div>
                        <h3>¿Tienes una idea o diseño propio?</h3>
                        <p>
                            Trabajamos piezas personalizadas desde cero. Envíanos tu referencia o medidas y lo
                            fabricamos en el taller.
                        </p>
                    </div>
                    <a href="#cotizar" className="btn btn-primary catalogo-banner-btn">
                        Solicitar diseño a medida
                    </a>
                </div>
            </div>
        </section>
    );
}