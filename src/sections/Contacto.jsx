import { useState } from 'react';
import { infoContacto } from '../data/contactoData';
import './Contacto.css';

export function Contacto() {
    const { whatsapp, datosTaller, faqs } = infoContacto;
    const [abiertaId, setAbiertaId] = useState(faqs[0]?.id ?? null);

    const alternarFaq = (id) => {
        setAbiertaId((prev) => (prev === id ? null : id));
    };

    return (
        <section id="contacto" className="section contacto-section">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">Estamos para ayudarte</span>
                    <h2>Contacto y Soporte</h2>
                    <p>
                        Resuelve tus dudas, consulta horarios o escríbenos directamente para comenzar tu
                        pedido o renta de letras.
                    </p>
                </div>

                {/* WhatsApp / Chat directo */}
                <div className="contacto-ws-card">
                    <div className="contacto-ws-texto">
                        <span className="contacto-badge">{whatsapp.badge}</span>
                        <h3>{whatsapp.titulo}</h3>
                        <p>{whatsapp.descripcion}</p>
                    </div>
                    <a
                        href={whatsapp.href}
                        target="_blank"
                        rel="noreferrer"
                        className="btn contacto-ws-btn"
                    >
                        {whatsapp.ctaLabel}
                    </a>
                </div>

                {/* Ubicación y horarios + Tiempos de entrega y envíos */}
                <div className="contacto-info-grid">
                    {datosTaller.map((bloque) => (
                        <article key={bloque.id} className="contacto-info-card">
                            <span className="contacto-badge">{bloque.badge}</span>
                            <h3>{bloque.titulo}</h3>
                            <ul className="contacto-lista">
                                {bloque.lineas.map((linea) => (
                                    <li key={linea}>{linea}</li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>

                {/* Preguntas frecuentes (FAQ) */}
                <div className="contacto-faq-box">
                    <div className="contacto-faq-header">
                        <h3>Preguntas Frecuentes</h3>
                        <p>Respuestas rápidas sobre cotizaciones, apartados, envíos y archivos.</p>
                    </div>

                    <div className="contacto-faq-lista">
                        {faqs.map((faq) => {
                            const estaAbierta = abiertaId === faq.id;
                            return (
                                <div
                                    key={faq.id}
                                    className={`faq-item ${estaAbierta ? 'abierta' : ''}`}
                                >
                                    <button
                                        type="button"
                                        className="faq-pregunta"
                                        onClick={() => alternarFaq(faq.id)}
                                        aria-expanded={estaAbierta}
                                    >
                                        <span>{faq.pregunta}</span>
                                        <span className="faq-icono">{estaAbierta ? '−' : '+'}</span>
                                    </button>

                                    {estaAbierta && (
                                        <div className="faq-respuesta">
                                            <p>{faq.respuesta}</p>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}