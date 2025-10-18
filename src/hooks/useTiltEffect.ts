// src/hooks/useTiltEffect.ts
import { useRef, useEffect } from 'react';

export const useTiltEffect = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);
  useEffect(() => {
    const card = ref.current;
    if (!card) return;
    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const { width, height } = rect;
      const rotateX = (y / height - 0.5) * -12; // Invert and control intensity
      const rotateY = (x / width - 0.5) * 12;  // Control intensity
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    };
    const handleMouseLeave = () => { card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)'; };
    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);
  return ref;
};