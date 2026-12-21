import {
    condicionesTiempos,
    pasosCotizacion,
    requisitosTecnicos,
} from '../data/cotizarData';
import './Cotizar.css';

function IconoRequisito({ req }) {
    const clave = `${req.tipo ?? ''} ${req.badge ?? ''}`.toLowerCase();
    const esMedidas = clave.includes('dimension') || clave.includes('medida');

    if (esMedidas) {
        return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" />
                <path d="m14.5 12.5 2-2" />
                <path d="m11.5 9.5 2-2" />
                <path d="m8.5 6.5 2-2" />
                <path d="m17.5 15.5 2-2" />
            </svg>
        );
    }

    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19l7-7 3 3-7 7-3-3z" />
            <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
            <path d="M2 2l7.586 7.586" />
            <circle cx="11" cy="11" r="2" />
        </svg>
    );
}

export function Cotizar() {
    return (
        <section id="cotizar" className="section cotizar-section">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">Paso a paso</span>
                    <h2>Cotizar / Proceso</h2>
                    <p>
                        Así trabajamos desde tu idea inicial hasta la entrega de tu pieza grabada, letras o
                        paquete para evento.
                    </p>
                </div>

                {/* Layout principal: Pasos (1, 2, 3) + Tarjetas de Vectores y Medidas */}
                <div className="cotizar-main-grid">
                    {/* Pasos 1 a 3 en fila (círculo a la izquierda + franja a la derecha) */}
                    <div className="cotizar-pasos-lista">
                        {pasosCotizacion.map((paso, index) => (
                            <div key={paso.numero} className="cotizar-paso-fila">
                                <div className="cotizar-paso-circulo">{index + 1}</div>
                                <article className="cotizar-paso-franja">
                                    <h3>{paso.titulo}</h3>
                                    <p>{paso.descripcion}</p>
                                </article>
                            </div>
                        ))}
                    </div>

                    {/* Tarjetas de Vectores / Archivos y Medidas */}
                    <div className="cotizar-requisitos-grid">
                        {requisitosTecnicos.map((req) => (
                            <article key={req.titulo} className="cotizar-req-card">
                                <div className="cotizar-req-header">
                                    <span className="cotizar-req-icon" aria-hidden="true">
                                        <IconoRequisito req={req} />
                                    </span>
                                    <div>
                                        <span className="cotizar-req-badge">{req.badge}</span>
                                        <h3>{req.titulo}</h3>
                                    </div>
                                </div>
                                <p>{req.descripcion}</p>
                                <ul className="cotizar-tips-list">
                                    {req.tips.map((tip) => (
                                        <li key={tip}>{tip}</li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                </div>

                {/* Tiempos y Anticipos + botón para cotizar */}
                <div className="cotizar-tiempos-box">
                    <div className="cotizar-tiempos-info">
                        <h3>Tiempos y Anticipos</h3>
                        <ul className="cotizar-condiciones-list">
                            {condicionesTiempos.map((punto) => (
                                <li key={punto}>{punto}</li>
                            ))}
                        </ul>
                    </div>

                    <a href="#contacto" className="btn cotizar-ws-btn">
                        Cotizar ahora
                    </a>
                </div>
            </div>
        </section>
    );
}