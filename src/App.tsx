import { useCallback, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { OrderOil } from './components/OrderOil';
import { PrintableFormModal } from './components/PrintableFormModal';
import { PrintableForms } from './components/PrintableForms';
import { Reviews } from './components/Reviews';
import { Services } from './components/Services';
import { TownsServed } from './components/TownsServed';
import type { FormId } from './data/siteData';

export function App() {
  const [activeForm, setActiveForm] = useState<FormId | null>(null);

  const handleCloseForm = useCallback(() => setActiveForm(null), []);

  return (
    <>
      <div id="site-shell" className="min-h-screen bg-ivory text-ink">
        <Header />
        <main>
          <Hero onOpenDiscountLetter={() => setActiveForm('discount-letter')} />
          <TownsServed />
          <OrderOil onOpenForm={setActiveForm} />
          <PrintableForms onOpenForm={setActiveForm} />
          <Services />
          <About />
          <Reviews />
          <Contact />
        </main>
        <Footer />
      </div>

      <PrintableFormModal
        key={activeForm ?? 'closed'}
        formId={activeForm}
        onClose={handleCloseForm}
      />
    </>
  );
}

export default App;
