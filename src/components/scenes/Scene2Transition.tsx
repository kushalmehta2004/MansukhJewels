'use client';

import { useEffect, useRef } from 'react';
import gsap from '@/lib/gsap-config';
import ImageLayer from '@/components/shared/ImageLayer';

export default function Scene2Transition() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const transitionImageRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sceneRef.current || !transitionImageRef.current) return;

    const ctx = gsap.context(() => {
      // Initial state - image hidden with scale down
      gsap.set(transitionImageRef.current, { scale: 0.8, opacity: 0 });

      // Initialize opacity for overlay if it exists
      if (overlayRef.current) gsap.set(overlayRef.current, { opacity: 0 });

      // Create scroll-triggered timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sceneRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Zoom into jewelry macro shot
      tl.to(transitionImageRef.current, {
        scale: 1,
        opacity: 1,
        duration: 2, // Adjusted duration for smooth scrub mapping
        ease: 'power2.out',
      })
        .to(
          transitionImageRef.current,
          {
            scale: 1.3,
            duration: 2,
            ease: 'power1.inOut',
          },
          '<'
        );

      // Overlay fade effect synchronized with image timeline
      if (overlayRef.current) {
        tl.to(
          overlayRef.current,
          {
            opacity: 1,
            duration: 2,
            ease: 'power2.out',
          },
          2 // Starts halfway through the total timeline duration
        );
      }
    }, sceneRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sceneRef}
      className="relative h-screen w-full overflow-hidden bg-ivory"
    >
      {/* Transition Image - Macro Jewelry Shot */}
      <div
        ref={transitionImageRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform' }}
      >
        <ImageLayer
          src="/images/instagram/ig-post-11.jpg"
          alt="Close-up detail of premium diamond necklace"
          className="w-full h-full"
          priority
        />
      </div>

      {/* Gradient Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-gradient-to-b from-ivory/0 via-ivory/50 to-champagne-beige"
        style={{ willChange: 'opacity' }}
      />

      {/* Text Overlay */}
      <div className="relative z-10 h-full flex items-center justify-center px-8">
        <div className="text-center max-w-4xl bg-ivory/80 backdrop-blur-md p-8 md:p-12 rounded-lg shadow-lg">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium text-text-primary mb-6 leading-tight">
            Exquisite
            <span className="block mt-2 text-luxury-gold">Craftsmanship</span>
          </h2>
          <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mt-6 font-light leading-relaxed">
            Every piece tells a story of meticulous artistry and timeless beauty
          </p>
        </div>
      </div>
    </section>
  );
}
