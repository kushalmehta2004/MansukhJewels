'use client';

import { useEffect, useRef } from 'react';
import gsap from '@/lib/gsap-config';
import ImageLayer from '@/components/shared/ImageLayer';

export default function Scene6ScaleFocus() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const centerpieceRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sceneRef.current || !centerpieceRef.current) return;

    const ctx = gsap.context(() => {
      // Initial state
      gsap.set(centerpieceRef.current, { scale: 0.3, opacity: 0 });

      // Create a master timeline spanning 'top center' to 'bottom top'
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: sceneRef.current,
          start: 'top center',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Phase 1: 'top center' to 'center center' -> represented by duration 0.5 in the timeline
      masterTl.to(centerpieceRef.current, {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        ease: 'power2.out',
      }, 0)
        .to(
          backgroundRef.current,
          {
            opacity: 0,
            duration: 0.5,
            ease: 'power2.inOut',
          },
          0
        );

      // Phase 2: 'center center' to 'bottom top' -> represented by duration 1.0 starting at 0.5
      masterTl.to(centerpieceRef.current, {
        scale: 1.5,
        duration: 1.0,
        ease: 'none',
      }, 0.5)
        .to('.focus-text', {
          opacity: 0,
          y: -30,
          duration: 1.0,
          ease: 'none',
        }, 0.5);
    }, sceneRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sceneRef}
      className="relative h-screen w-full overflow-hidden bg-ivory"
    >
      {/* Background that fades out */}
      <div
        ref={backgroundRef}
        className="absolute inset-0 bg-gradient-to-br from-ivory via-champagne-beige to-warm-nude"
        style={{ willChange: 'opacity' }}
      />

      {/* Centerpiece Image */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          ref={centerpieceRef}
          className="relative w-full max-w-4xl aspect-square"
          style={{ willChange: 'transform, opacity' }}
        >
          <ImageLayer
            src="/images/instagram/ig-post-18.jpg"
            alt="Signature diamond necklace centerpiece"
            className="w-full h-full drop-shadow-2xl"
            priority
          />
        </div>
      </div>

      {/* Text Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-8 text-center">
        <div className="max-w-4xl focus-text bg-white/70 backdrop-blur-md p-8 md:p-12 rounded-lg shadow-lg">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium text-text-primary mb-6 leading-tight">
            The Signature
            <br />
            <span className="block mt-2 text-luxury-gold">Collection</span>
          </h2>
          <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mt-8 font-light leading-relaxed">
            Our most iconic piece. A masterpiece of design and craftsmanship 
            that represents the pinnacle of luxury jewellery art.
          </p>
        </div>

        {/* Scroll prompt */}
        <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 focus-text">
          <div className="flex flex-col items-center gap-3 text-text-secondary/60">
            <span className="text-xs uppercase tracking-widest">Scroll to reveal</span>
            <div className="w-[1px] h-16 bg-gradient-to-b from-text-secondary/60 to-transparent animate-pulse" />
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[800px] h-[800px] bg-luxury-gold/5 rounded-full blur-[150px]" />
    </section>
  );
}
