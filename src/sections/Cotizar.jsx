import {
    condicionesTiempos,
    pasosCotizacion,
    requisitosTecnicos,
} from '../data/cotizarData';
import './Cotizar.css';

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
                                    <span className="cotizar-req-icon" aria-hidden="true" />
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