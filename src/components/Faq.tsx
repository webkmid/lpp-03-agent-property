// src/components/Faq.tsx
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const faqData = [
  { q: 'Bagaimana proses pembelian properti?', a: 'Kami mendampingi dari pencarian properti, pengecekan dokumen, negosiasi harga, hingga proses closing. Anda akan dibimbing di setiap langkahnya.' },
  { q: 'Apakah ada layanan bantuan KPR?', a: 'Ya, kami bekerja sama dengan berbagai bank & lembaga pembiayaan untuk membantu proses KPR dan solusi financing lainnya agar lebih mudah bagi Anda.' },
  { q: 'Apakah tersedia opsi virtual tour?', a: 'Tentu. Untuk banyak listing eksklusif, kami menyediakan virtual tour 3D atau video walkthrough untuk memberikan gambaran yang jelas sebelum visit langsung.' },
  { q: 'Bagaimana cara menjadwalkan kunjungan properti (viewing)?', a: 'Gunakan form kontak di bawah atau hubungi konsultan kami via WhatsApp untuk mengatur jadwal dan koordinasi kunjungan yang paling nyaman bagi Anda.' },
];

export const Faq = () => {
  const sectionRef = useRevealOnScroll<HTMLElement>();

  return (
    <section ref={sectionRef} id="faq" className="mt-20 scroll-mt-24">
      <h3 className="text-2xl font-bold mb-6">Frequently Asked Questions</h3>
      <div className="grid md:grid-cols-2 gap-4">
        {faqData.map((item) => (
          <details key={item.q} className="group bg-white rounded-lg border border-slate-900/5 shadow-sm overflow-hidden">
            <summary className="cursor-pointer flex justify-between items-center p-4 font-semibold text-slate-800">
              {item.q}
              <svg className="w-5 h-5 transform transition-transform duration-300 group-open:-rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <div className="px-4 pb-4 text-muted">{item.a}</div>
          </details>
        ))}
      </div>
    </section>
  );
};