// src/pages/Index.tsx
import { ThemeProvider } from '@/contexts/ThemeContext';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Products from '@/components/Products';
import Services from '@/components/Services';
import Partners from '@/components/Partners';
import Galerie from '@/components/Galerie';   // ← AJOUTÉ ICI
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';

const Index = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen">
        <Header />
        <main>
          <Hero />
          <About />
          <Products />
          <Services />
          <Partners />
          <Galerie />        {/* ← AJOUTÉ ICI */}
          <Contact />
        </main>
        <Footer />
        <FloatingButtons />
      </div>
    </ThemeProvider>
  );
};

export default Index;