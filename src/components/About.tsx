// src/components/About.tsx
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const services = [
  { title: 'Due Diligence', description: 'Analisa legal & valuasi' },
  { title: 'Marketing Premium', description: 'Listing eksklusif & virtual staging' },
  { title: 'Konsultasi Investasi', description: 'Proyeksi ROI & strategi' },
  { title: 'Layanan After Sales', description: 'Dokumentasi & manajemen properti' },
];

export const About = () => {
  const sectionRef = useRevealOnScroll<HTMLElement>();

  return (
    <section ref={sectionRef} id="about" className="mt-20 scroll-mt-24">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold">
            Tentang <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">LuxEstate</span>
          </h2>
          <p className="mt-4 text-muted max-w-xl">
            LuxEstate adalah agen properti premium yang menggabungkan riset berbasis data, jaringan luas, dan layanan personal untuk memberikan pengalaman pembelian atau penyewaan terbaik bagi klien kami.
          </p>
          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {services.map(service => (
              <li key={service.title} className="p-4 bg-white rounded-lg shadow-sm">
                <div className="font-semibold">{service.title}</div>
                <div className="text-muted text-sm">{service.description}</div>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
          <img src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1400&auto=format&fit=crop" className="w-full h-full max-h-[420px] object-cover" alt="Interior ruang tamu mewah" />
        </div>
      </div>
    </section>
  );
};