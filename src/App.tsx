// src/App.tsx
import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { FeaturedProperties } from './components/FeaturedProperties';
import { VirtualGallery } from './components/VirtualGallery';
import { Team } from './components/Team';
import { Testimonials } from './components/Testimonials';
import { Faq } from './components/Faq';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

// Lightbox Component (bisa dipisah ke file sendiri jika lebih kompleks)
const Lightbox = ({ imageUrl, onClose }: { imageUrl: string; onClose: () => void; }) => (
  <div onClick={onClose} className="fixed inset-0 z-[99] bg-black/80 backdrop-blur-sm grid place-items-center cursor-pointer p-4 animate-fade-in">
    <img src={imageUrl} alt="Lightbox preview" className="max-w-full max-h-full rounded-lg shadow-2xl cursor-default" onClick={(e) => e.stopPropagation()}/>
  </div>
);

export default function App() {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto mt-28 px-6">
        <Hero />
        <About />
        <FeaturedProperties />
        <VirtualGallery onImageClick={setLightboxImage} />
        <Team />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />

      {lightboxImage && <Lightbox imageUrl={lightboxImage} onClose={() => setLightboxImage(null)} />}
    </>
  );
}