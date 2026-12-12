import { Navbar } from './components/Navbar';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { Catalogo } from './sections/Catalogo';
import { RentaLetras } from './sections/RentaLetras';
import { Cotizar } from './sections/Cotizar';
import { Nosotros } from './sections/Nosotros';
import { Contacto } from './sections/Contacto';

function App() {
  return (
    <>
      <Navbar />

      <main>
        {/* 1. INICIO / HOME */}
        <Hero />

        {/* 2. CATÁLOGO */}
        <Catalogo />

        {/* 3. RENTA Y LETRAS */}
        <RentaLetras />

        {/* 4. COTIZAR / PROCESO */}
        <Cotizar />

        {/* 5. NOSOTROS */}
        <Nosotros />

        {/* 6. CONTACTO Y SOPORTE */}
        <Contacto />
      </main>

      <Footer />
      <ScrollToTopButton />
    </>
  );
}

export default App;