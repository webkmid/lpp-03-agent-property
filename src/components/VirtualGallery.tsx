// src/components/VirtualGallery.tsx
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { useDraggableScroll } from '../hooks/useDraggableScroll';

const galleryImages = [
  { thumb: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop", full: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop" },
  { thumb: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=800&auto=format&fit=crop", full: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1600&auto=format&fit=crop" },
  { thumb: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=800&auto=format&fit=crop", full: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1600&auto=format&fit=crop" },
  { thumb: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=800&auto=format&fit=crop", full: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=1600&auto=format&fit=crop" },
];

interface VirtualGalleryProps {
  onImageClick: (imageUrl: string) => void;
}

export const VirtualGallery = ({ onImageClick }: VirtualGalleryProps) => {
  const sectionRef = useRevealOnScroll<HTMLElement>();
  const { ref: trackRef } = useDraggableScroll<HTMLDivElement>();
  return (
    <section ref={sectionRef} id="gallery" className="mt-20 scroll-mt-24">
      <h3 className="text-2xl font-bold mb-6">Virtual Tour & Gallery</h3>
      <div ref={trackRef} className="horizontal-track flex gap-4 pb-4 overflow-x-auto cursor-grab active:cursor-grabbing">
        {galleryImages.map((img) => (
          <div key={img.thumb} onClick={() => onImageClick(img.full)} className="min-w-[320px] md:min-w-[420px] rounded-xl overflow-hidden cursor-pointer shadow-md border border-slate-900/5">
            <img src={img.thumb} className="w-full h-64 object-cover" alt="Gallery item"/>
          </div>
        ))}
      </div>
    </section>
  );
};