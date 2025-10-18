// src/components/Contact.tsx
import { useState } from 'react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const WA_NUMBER = "6281234567890";
const initialFormState = { name: '', phone: '', propSelect: 'Villa Eksklusif Bali|Rp 3.2M', message: '' };

export const Contact = () => {
  const sectionRef = useRevealOnScroll<HTMLElement>();
  const [formData, setFormData] = useState(initialFormState);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSendWA = () => {
    if (!formData.name || !formData.phone) {
      alert("Mohon isi nama dan nomor WhatsApp");
      return;
    }
    const text = `Halo LuxEstate, saya ${formData.name} (${formData.phone}) tertarik dengan ${formData.propSelect.split('|')[0]}. ${formData.message ? "Pesan: " + formData.message : ""}`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section ref={sectionRef} id="contact" className="mt-20 scroll-mt-24">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h4 className="text-xl font-semibold mb-2">Konsultasi & Booking</h4>
          <p className="text-muted mb-4">Isi form untuk jadwal view atau konsultasi investasi. Kami akan menghubungi Anda melalui WhatsApp.</p>
          <form className="space-y-4">
            <div><label className="text-sm text-muted">Nama</label><input id="name" value={formData.name} onChange={handleChange} className="w-full mt-1 p-3 border rounded-lg" placeholder="Nama lengkap" required/></div>
            <div><label className="text-sm text-muted">WhatsApp (contoh: 62812...)</label><input id="phone" value={formData.phone} onChange={handleChange} className="w-full mt-1 p-3 border rounded-lg" placeholder="62812xxxxxxxx" required/></div>
            <div className="flex gap-3"><button type="button" onClick={handleSendWA} className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-accent to-accent-2 text-slate-900 font-bold w-full"><i className="fab fa-whatsapp mr-2"></i> Chat via WhatsApp</button><button type="reset" onClick={() => setFormData(initialFormState)} className="py-2.5 px-4 rounded-xl border border-slate-900/10 font-semibold bg-white">Reset</button></div>
          </form>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h4 className="text-xl font-semibold mb-2">Kontak & Social</h4>
          <p className="text-muted mb-3">LuxEstate HQ • Jl. Merdeka No.10, Jakarta</p>
          <div className="mb-4"><div className="font-semibold">WhatsApp</div><a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 font-medium">+{WA_NUMBER}</a></div>
        </div>
      </div>
    </section>
  );
};