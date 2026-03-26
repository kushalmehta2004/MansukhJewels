'use client';

import { useEffect, useRef } from 'react';
import gsap from '@/lib/gsap-config';
import ImageLayer from '@/components/shared/ImageLayer';

export default function Scene1Hero() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const heroImageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!sceneRef.current || !heroImageRef.current || !textRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add({
        isDesktop: '(min-width: 768px)',
        isMobile: '(max-width: 767px)',
      }, (context) => {
        const { isMobile } = context.conditions as { isMobile: boolean };

        const tl = gsap.timeline();

        // Initial state
        gsap.set(textRef.current, { opacity: 0, y: isMobile ? 30 : 50 });
        gsap.set(ctaRef.current, { opacity: 0, y: isMobile ? 20 : 30 });

        // Hero animations timeline
        tl.to(textRef.current, {
          opacity: 1,
          y: 0,
          duration: isMobile ? 1.5 : 2,
          ease: 'power3.out',
          delay: 0.5,
        })
          .to(
            ctaRef.current,
            {
              opacity: 1,
              y: 0,
              duration: isMobile ? 1 : 1.5,
              ease: 'power3.out',
            },
            '-=1'
          );

        // Scroll-triggered zoom and fade out — fromTo ensures proper reversal
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: sceneRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            pin: true,
            anticipatePin: 1,
          },
        });

        scrollTl.fromTo(heroImageRef.current,
          { scale: 1 },
          { scale: isMobile ? 1.1 : 1.2, ease: 'none' }
        )
          .fromTo(
            textRef.current,
            { opacity: 1, y: 0 },
            { opacity: 0, y: isMobile ? -30 : -50, ease: 'none' },
            '<'
          )
          .fromTo(
            ctaRef.current,
            { opacity: 1, y: 0 },
            { opacity: 0, y: isMobile ? -20 : -30, ease: 'none' },
            '<'
          );
      });
    }, sceneRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sceneRef}
      className="relative h-screen w-full overflow-hidden bg-champagne-beige"
    >
      {/* Hero Image with slow zoom */}
      <div
        ref={heroImageRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform' }}
      >
        <ImageLayer
          src="/images/instagram/ig-post-10.jpg"
          alt="Model wearing premium diamond jewelry"
          className="w-full h-full"
          priority
          scaleOnScroll
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-black/10" />
      </div>

      {/* Text Content */}
      <div className="relative z-10 h-full flex items-center px-8 md:px-20">
        <div className="max-w-3xl">
          <div ref={textRef}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium text-white mb-6 leading-tight drop-shadow-lg"
                style={{ textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}>
              Timeless Diamond
              <br />
              <span className="block mt-2 text-luxury-gold" style={{ textShadow: '0 2px 20px rgba(0,0,0,0.4)' }}>Elegance</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-lg mt-8 font-light leading-relaxed drop-shadow-md"
               style={{ textShadow: '0 1px 10px rgba(0,0,0,0.5)' }}>
              Crafted to celebrate every moment of your journey. 
              Exquisite jewellery for life&apos;s most precious occasions.
            </p>
          </div>

          <button
            ref={ctaRef}
            className="mt-12 px-10 py-4 border border-white/50 text-white uppercase tracking-widest 
                       text-sm hover:bg-white hover:text-text-primary transition-all duration-500 
                       ease-out backdrop-blur-sm"
          >
            Explore Collection
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2 text-white/70">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/70 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}
