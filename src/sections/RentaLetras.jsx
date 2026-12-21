import { useRef, useState } from 'react';
import { opcionesLetras } from '../data/letrasData';
import './RentaLetras.css';

export function RentaLetras() {
    const [modo, setModo] = useState('renta');
    const [fechaEvento, setFechaEvento] = useState('');
    const [estadoConsulta, setEstadoConsulta] = useState(null);
    const trackRef = useRef(null);

    const itemsActuales = opcionesLetras[modo] ?? [];

    const cambiarModo = (nuevoModo) => {
        setModo(nuevoModo);
        setEstadoConsulta(null);
        if (trackRef.current) {
            trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        }
    };

    const moverCarrusel = (direccion) => {
        const track = trackRef.current;
        if (!track) return;

        const maxScroll = track.scrollWidth - track.clientWidth;
        if (maxScroll <= 0) return;

        // Mismo paso y suavizado que en Catálogo, con ciclo en extremos
        const paso = track.clientWidth;

        if (direccion > 0 && track.scrollLeft >= maxScroll - 8) {
            track.scrollTo({ left: 0, behavior: 'smooth' });
            return;
        }

        if (direccion < 0 && track.scrollLeft <= 8) {
            track.scrollTo({ left: maxScroll, behavior: 'smooth' });
            return;
        }

        track.scrollBy({
            left: direccion * paso,
            behavior: 'smooth',
        });
    };

    const manejarConsultaFecha = (e) => {
        e.preventDefault();
        if (!fechaEvento) {
            setEstadoConsulta({
                tipo: 'aviso',
                texto: 'Selecciona una fecha primero para verificar disponibilidad.',
            });
            return;
        }

        setEstadoConsulta({
            tipo: 'ok',
            texto: `Fecha seleccionada: ${fechaEvento}. Puedes confirmar disponibilidad y traslado directo en Cotizar / Contacto.`,
        });
    };

    return (
        <section id="renta-letras" className="section letras-section">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">Eventos y espacios</span>
                    <h2>Renta y Venta de Letras</h2>
                    <p>
                        Elige entre renta de letras gigantes y paquetes para eventos, o compra de letras 3D
                        personalizadas.
                    </p>
                </div>

                {/* Interruptor Renta / Venta */}
                <div className="letras-switch" role="group" aria-label="Modo Renta o Venta">
                    <button
                        type="button"
                        className={`letras-switch-btn ${modo === 'renta' ? 'activo' : ''}`}
                        onClick={() => cambiarModo('renta')}
                    >
                        Renta de Letras
                    </button>
                    <button
                        type="button"
                        className={`letras-switch-btn ${modo === 'venta' ? 'activo' : ''}`}
                        onClick={() => cambiarModo('venta')}
                    >
                        Venta de Letras
                    </button>
                </div>

                {/* Carrusel con la misma animación de scroll que Catálogo */}
                <div className="letras-carousel-wrapper">
                    <button
                        type="button"
                        className="letras-arrow prev"
                        onClick={() => moverCarrusel(-1)}
                        aria-label="Ver opciones anteriores"
                    >
                        ‹
                    </button>

                    <div className="letras-track" ref={trackRef}>
                        {itemsActuales.map((item) => (
                            <article key={item.id} className="letras-card">
                                <div className="letras-card-media">
                                    <img
                                        src={item.imagen}
                                        alt={item.alt || item.titulo}
                                    />
                                </div>

                                <div className="letras-card-body">
                                    <span className="letras-card-badge">{item.detalle}</span>
                                    <h3>{item.titulo}</h3>
                                    <p>{item.descripcion}</p>

                                    <a href="#cotizar" className="btn letras-card-btn">
                                        {modo === 'renta' ? 'Consultar renta' : 'Cotizar compra'}
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>

                    <button
                        type="button"
                        className="letras-arrow next"
                        onClick={() => moverCarrusel(1)}
                        aria-label="Ver más opciones"
                    >
                        ›
                    </button>
                </div>

                {/* Barra de disponibilidad y fecha */}
                <div className="letras-disponibilidad">
                    <div className="letras-disp-info">
                        <h3>Disponibilidad y fecha del evento</h3>
                        <p>
                            Revisa si la fecha de tu evento está libre para apartar letras o paquetes de renta.
                        </p>
                    </div>

                    <form className="letras-disp-form" onSubmit={manejarConsultaFecha}>
                        <label htmlFor="fecha-evento" className="letras-fecha-label">
                            Fecha:
                        </label>
                        <input
                            id="fecha-evento"
                            type="date"
                            className="letras-fecha-input"
                            value={fechaEvento}
                            onChange={(e) => {
                                setFechaEvento(e.target.value);
                                setEstadoConsulta(null);
                            }}
                        />
                        <button type="submit" className="btn btn-primary letras-disp-btn">
                            Ver disponibilidad
                        </button>
                    </form>

                    {estadoConsulta && (
                        <p className={`letras-consulta-msg ${estadoConsulta.tipo}`}>
                            {estadoConsulta.texto}
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
}