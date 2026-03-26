'use client';

import { useEffect, useRef } from 'react';
import gsap from '@/lib/gsap-config';

interface LoaderProps {
  onComplete?: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!loaderRef.current) return;

    const tl = gsap.timeline({
      onComplete: () => {
        // Remove loader from DOM after animation
        setTimeout(() => {
          if (loaderRef.current && loaderRef.current.parentNode) {
            loaderRef.current.remove();
          }
          onComplete?.();
        }, 500);
      },
    });

    // Initial state
    gsap.set(loaderRef.current, { opacity: 1 });

    // Animate out
    tl.to(loaderRef.current, {
      opacity: 0,
      duration: 1,
      ease: 'power2.inOut',
      delay: 0.5,
    });
  }, [onComplete]);

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-champagne-beige"
    >
      <div className="text-center">
        <h1 className="text-4xl md:text-6xl font-serif font-semibold text-text-primary tracking-widest mb-4">
          MANSUKH JEWELS
        </h1>
        <p className="text-sm uppercase tracking-[0.3em] text-text-secondary">
          Timeless Elegance
        </p>
      </div>
    </div>
  );
}
