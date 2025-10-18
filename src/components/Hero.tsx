// src/components/Hero.tsx
import { useRef, useEffect } from 'react';
const WA_NUMBER = "6281234567890";

export const Hero = () => {
  const heroBgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (heroBgRef.current) {
        const scrollY = window.scrollY;
        heroBgRef.current.style.transform = `translateY(${scrollY * -0.04}px) scale(${1 + Math.min(scrollY / 8000, 0.02)})`;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="home" className="relative flex items-center justify-center min-h-[86vh] overflow-hidden p-4 md:p-8 rounded-2xl shadow-[0_10px_30px_rgba(16,24,40,0.06)] scroll-mt-24">
      <div ref={heroBgRef} className="absolute inset-0 bg-cover bg-center transition-transform ease-out duration-500" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560184897-6f3b6e4dd7fa?q=80&w=2000&auto=format&fit=crop')" }}></div>
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-white/80"></div>
      
      <div className="relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-gray-900">Hunian & Investasi <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">Premium</span> untuk Anda</h1>
            <p className="mt-6 text-lg text-muted max-w-xl">LuxEstate menghadirkan portofolio properti eksklusif dan layanan konsultasi dengan pendekatan personal.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#property" className="py-2.5 px-4 rounded-xl border border-slate-900/10 font-semibold bg-white">Lihat Properti</a>
              <a href="#contact" className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-accent to-accent-2 text-slate-900 font-bold shadow-lg">Jadwalkan Konsultasi</a>
            </div>
          </div>

          <aside className="lg:col-span-5 flex justify-end">
            <div className="w-full lg:w-[380px] p-4 rounded-2xl bg-white/70 backdrop-blur-lg border border-white/50 shadow-lg">
              <div className="flex items-center gap-4">
                <img src="https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?q=80&w=200&auto=format&fit=crop" alt="Agent Marina Hartono" className="w-20 h-20 rounded-full object-cover border-2 border-white"/>
                <div>
                  <div className="font-semibold text-gray-900">Marina Hartono</div>
                  <div className="text-muted text-sm">Senior Property Consultant</div>
                </div>
              </div>
              <p className="text-muted mt-4 text-sm">Marina siap mendampingi Anda dari pencarian, negosiasi, hingga proses closing properti impian Anda.</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <a href="mailto:marina@luxestate.id" className="text-sm flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-white border border-slate-900/10"><i className="fa-solid fa-envelope"></i> Email</a>
                <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer" className="text-sm flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-gradient-to-r from-accent to-accent-2 text-slate-900 font-bold"><i className="fab fa-whatsapp"></i> WA</a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};