import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Team from './components/Team';
import BookingForm from './components/BookingForm';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('');

  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-gold-500 selection:text-zinc-950">
      {/* Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero />

        {/* About Section ("O nas") */}
        <About />

        {/* Services & Pricing Section ("Usługi i cennik") */}
        <Services onSelectService={handleSelectService} />

        {/* Gallery Section ("Galeria") */}
        <Gallery />

        {/* Team Section ("Nasz Zespół") */}
        <Team />

        {/* Booking Online Form ("Rezerwacja online") */}
        <BookingForm
          selectedService={selectedService}
          onSelectService={handleSelectService}
        />

        {/* Contact & Map Section ("Kontakt i mapa") */}
        <Contact />
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
}

