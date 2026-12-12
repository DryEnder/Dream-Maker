import { useEffect, useState } from 'react';
import './ScrollToTopButton.css';

export function ScrollToTopButton() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const alHacerScroll = () => {
            setVisible(window.scrollY > 50);
        };

        alHacerScroll(); // Revisa la posición al cargar o refrescar
        window.addEventListener('scroll', alHacerScroll);
        return () => window.removeEventListener('scroll', alHacerScroll);
    }, []);

    const subirArriba = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (!visible) return null;

    return (
        <button
            type="button"
            className="scroll-top-btn"
            onClick={subirArriba}
            aria-label="Regresar al inicio"
            title="Regresar arriba"
        >
            ↑
        </button>
    );
}