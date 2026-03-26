'use client';

import { useEffect, useRef } from 'react';
import gsap from '@/lib/gsap-config';
import ImageLayer from '@/components/shared/ImageLayer';

export default function Scene4Parallax() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const backgroundLayerRef = useRef<HTMLDivElement>(null);
  const middleLayerRef = useRef<HTMLDivElement>(null);
  const foregroundLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sceneRef.current) return;

    const ctx = gsap.context(() => {
      // Create a single master timeline for all parallax and text animations
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sceneRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      // All layers animate simultaneously
      tl.to(backgroundLayerRef.current, { yPercent: -15, ease: 'none', duration: 1 }, 0)
        .to(middleLayerRef.current, { yPercent: -25, ease: 'none', duration: 1 }, 0)
        .to(foregroundLayerRef.current, { yPercent: -35, ease: 'none', duration: 1 }, 0);

      // Map text fade relative to the main timeline
      // 'top center' to 'center center' roughly corresponds to 25% to 50% of the scrub duration
      gsap.set('.parallax-text', { opacity: 0, y: 50 });
      tl.to(
        '.parallax-text',
        {
          opacity: 1,
          y: 0,
          ease: 'power3.out',
          duration: 0.25,
        },
        0.25 // Start at 25% of the total scroll progression
      );
    }, sceneRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sceneRef}
      className="relative h-screen w-full overflow-hidden bg-warm-nude"
    >
      {/* Background Layer - Texture/Pattern */}
      <div
        ref={backgroundLayerRef}
        className="absolute inset-0 w-full h-full opacity-30"
        style={{ willChange: 'transform' }}
      >
        <ImageLayer
          src="/images/instagram/ig-post-14.jpg"
          alt="Luxury texture pattern"
          className="w-full h-full"
        />
      </div>

      {/* Middle Layer - Model Image */}
      <div
        ref={middleLayerRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform' }}
      >
        <ImageLayer
          src="/images/instagram/ig-post-15.jpg"
          alt="Model wearing jewelry editorial shot"
          className="w-full h-full"
        />
        {/* Soft gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-warm-nude via-black/20 to-transparent" />
      </div>

      {/* Foreground Layer - Jewelry Close-up */}
      <div
        ref={foregroundLayerRef}
        className="absolute inset-0 w-full h-full flex items-center justify-center"
        style={{ willChange: 'transform' }}
      >
        <div className="relative w-full max-w-2xl aspect-square">
          <ImageLayer
            src="/images/instagram/ig-post-16.jpg"
            alt="Floating diamond necklace"
            className="w-full h-full drop-shadow-2xl"
          />
        </div>
      </div>

      {/* Text Content */}
      <div className="relative z-10 h-full flex items-center px-8 md:px-20">
        <div className="max-w-4xl parallax-text bg-black/30 backdrop-blur-sm p-8 md:p-12 rounded-lg">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium text-white mb-6 leading-tight drop-shadow-lg">
            Layers of
            <br />
            <span className="block mt-2 text-luxury-gold">Brilliance</span>
          </h2>
          <p className="text-lg md:text-xl text-white/90 max-w-xl mt-8 font-light leading-relaxed drop-shadow-md">
            Each piece meticulously crafted with multiple layers of detail, 
            creating depth and dimension that captivates from every angle.
          </p>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-luxury-gold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-ivory/20 rounded-full blur-3xl" />
    </section>
  );
}
