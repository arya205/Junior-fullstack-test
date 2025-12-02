import { useState } from 'react';
import { Hero } from './components/hero';
import { ProductCatalog } from './components/productCatalog';
import { QuoteCalculator } from './components/quoteCalculator';
import { Features } from './components/features';
import { Testimonials } from './components/testimonials';
import { Contact } from './components/contact';
import { Navigation } from './components/navigation';
import { Footer } from './components/footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main>
        <section id="home">
          <Hero />
        </section>
        
        <section id="products" className="py-16 px-4">
          <ProductCatalog />
        </section>
        
        <section id="calculator" className="py-16 px-4 bg-white/50">
          <QuoteCalculator />
        </section>
        
        <section id="features" className="py-16 px-4">
          <Features />
        </section>
        
        <section id="testimonials" className="py-16 px-4 bg-white/50">
          <Testimonials />
        </section>
        
        <section id="contact" className="py-16 px-4">
          <Contact />
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
