// src/components/Team.tsx
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { useTiltEffect } from '../hooks/useTiltEffect';
import type { ReactNode } from 'react';

const teamMembers = [
  { name: 'Marina Hartono', role: 'Senior Consultant', specialty: 'Spesialis properti premium & investasi.', image: 'https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?q=80&w=400&auto=format&fit=crop' },
  { name: 'Andreas Wijaya', role: 'Investment Analyst', specialty: 'Analisa pasar & proyeksi ROI.', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop' },
  { name: 'Sari Dewi', role: 'Client Relations', specialty: 'Customer success & after-sales.', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop' },
];

const TiltCard = ({ children }: { children: ReactNode }) => {
  const tiltRef = useTiltEffect<HTMLDivElement>();
  return <div ref={tiltRef} className="text-center p-6 rounded-xl bg-white border border-slate-900/5 shadow-lg transition-transform duration-300 ease-out">{children}</div>;
};

export const Team = () => {
  const sectionRef = useRevealOnScroll<HTMLElement>();
  return (
    <section ref={sectionRef} id="team" className="mt-20 scroll-mt-24">
      <h3 className="text-2xl font-bold mb-6">Tim Profesional Kami</h3>
      <div className="grid md:grid-cols-3 gap-6">
        {teamMembers.map(member => (
          <TiltCard key={member.name}>
            <img src={member.image} className="w-28 h-28 rounded-full mx-auto mb-4 object-cover" alt={member.name}/>
            <h4 className="font-semibold">{member.name}</h4>
            <div className="text-muted text-sm">{member.role}</div>
            <p className="mt-3 text-muted text-sm">{member.specialty}</p>
          </TiltCard>
        ))}
      </div>
    </section>
  );
};
