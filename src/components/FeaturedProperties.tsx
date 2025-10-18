// src/components/FeaturedProperties.tsx
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export const FeaturedProperties = () => {
  const sectionRef = useRevealOnScroll<HTMLElement>();
  return (
    <section ref={sectionRef} id="property" className="mt-20 scroll-mt-24">
      <h3 className="text-2xl font-bold mb-6">Featured Properties</h3>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Large Card */}
        <div className="lg:col-span-7 bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col">
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop" className="w-full h-80 object-cover" alt="Villa Eksklusif Bali"/>
          <div className="p-6 flex-grow flex flex-col">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-xl font-semibold">Villa Eksklusif Bali</h4>
                <div className="text-muted text-sm">4 Kamar • Private Pool • 350 m²</div>
              </div>
              <div className="text-xl font-extrabold text-accent">Rp 3.2 M</div>
            </div>
            <p className="text-muted mt-2 flex-grow">Lokasi premium dekat pantai, layanan villa management tersedia.</p>
            <div className="mt-4 flex gap-3">
              <a href="#" className="py-2.5 px-4 rounded-xl border border-slate-900/10 font-semibold bg-white">Detail</a>
              <a href="#contact" className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-accent to-accent-2 text-slate-900 font-bold">Hubungi Sales</a>
            </div>
          </div>
        </div>
        {/* Small Cards */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg"><img src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1200&auto=format&fit=crop" className="w-full h-48 object-cover" alt="Rumah Mewah Jakarta"/><div className="p-4"><h5 className="font-semibold">Rumah Mewah Jakarta</h5><div className="text-muted text-sm">5 Kamar • Smart Home</div><div className="mt-2 font-bold text-accent">Rp 7.8 M</div></div></div>
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg"><img src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1200&auto=format&fit=crop" className="w-full h-48 object-cover" alt="Condo Waterfront"/><div className="p-4"><h5 className="font-semibold">Condo Waterfront</h5><div className="text-muted text-sm">2 Kamar • Sea View</div><div className="mt-2 font-bold text-accent">Rp 2.1 M</div></div></div>
        </div>
      </div>
    </section>
  );
};