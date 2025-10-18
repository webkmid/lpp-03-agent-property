// src/components/Testimonials.tsx
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { useDraggableScroll } from '../hooks/useDraggableScroll';

const testimonialsData = [
  { name: 'Amelia R.', role: 'Investor', quote: '"Proses dari view ke closing sangat terstruktur—tim LuxEstate support penuh."', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop' },
  { name: 'Rachman S.', role: 'Buyer', quote: '"Transparan, profesional, dan cepat. Sangat direkomendasikan untuk pencarian properti premium."', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop' },
  { name: 'Intan P.', role: 'Developer', quote: '"Layanan bespoke—mereka benar-benar paham pasar dan kebutuhan investasi properti."', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop' },
  { name: 'Budi H.', role: 'Expat', quote: '"Membantu saya menemukan apartemen sewa yang sempurna di Jakarta dengan sangat efisien."', image: 'https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=200&auto=format&fit=crop'},
];

export const Testimonials = () => {
  const sectionRef = useRevealOnScroll<HTMLElement>();
  const { ref: trackRef } = useDraggableScroll<HTMLDivElement>();

  return (
    <section ref={sectionRef} id="testimonials" className="mt-20 scroll-mt-24">
      <h3 className="text-2xl font-bold mb-6">Apa Kata Klien Kami</h3>
      <div ref={trackRef} className="horizontal-track flex gap-4 pb-4 overflow-x-auto snap-x snap-mandatory cursor-grab active:cursor-grabbing">
        {testimonialsData.map((testi) => (
          <div key={testi.name} className="flex-shrink-0 w-[320px] md:w-[360px] snap-start p-5 rounded-xl bg-white border border-slate-900/5 shadow-lg">
            <div className="flex items-start gap-4">
              <img src={testi.image} alt={testi.name} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <div className="font-semibold">{testi.name}</div>
                <div className="text-muted text-sm">{testi.role}</div>
              </div>
            </div>
            <p className="mt-3 text-muted italic">"{testi.quote}"</p>
          </div>
        ))}
      </div>
    </section>
  );
};