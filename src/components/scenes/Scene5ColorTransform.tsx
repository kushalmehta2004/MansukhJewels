'use client';

import { useEffect, useRef } from 'react';
import gsap from '@/lib/gsap-config';
import ImageLayer from '@/components/shared/ImageLayer';

export default function Scene5ColorTransform() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const jewelryImageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sceneRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      // Create a master timeline spanning 'top center' to 'bottom top'
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sceneRef.current,
          start: 'top 85%',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Phase 1: Background, text color shift, and unblur (first part of scroll)
      tl.to(sceneRef.current, { backgroundColor: '#1F3A5F', ease: 'none', duration: 1 }, 0)
        .to(contentRef.current, { color: '#F6F1EB', ease: 'none', duration: 1 }, 0);

      if (jewelryImageRef.current) {
        gsap.set(jewelryImageRef.current, { filter: 'blur(10px) drop-shadow(0 0 0px rgba(201,166,70,0))' });
        tl.to(
          jewelryImageRef.current,
          { filter: 'blur(0px) drop-shadow(0 0 0px rgba(201,166,70,0))', ease: 'power2.out', duration: 1 },
          0
        );
        
        // Phase 2: Glow and text reveal (rest of scroll)
        tl.to(
          jewelryImageRef.current,
          { filter: 'blur(0px) drop-shadow(0 0 40px rgba(201, 166, 70, 0.7))', ease: 'none', duration: 1 },
          0.8 // Starts earlier
        );
      }

      // Initialize text state
      gsap.set('.transform-text', { opacity: 0, y: 30 });
      tl.to(
        '.transform-text',
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.1,
          ease: 'power3.out',
        },
        0.3 // Significantly earlier in the scroll
      );
    }, sceneRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sceneRef}
      className="relative h-screen w-full overflow-hidden transition-colors duration-1000"
      style={{ willChange: 'background-color' }}
    >
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-champagne-beige via-warm-nude to-royal-blue" />

      {/* Content Container */}
      <div
        ref={contentRef}
        className="relative z-10 h-full flex items-center justify-center px-8"
        style={{ willChange: 'color' }}
      >
        <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
          {/* Jewelry Image */}
          <div className="relative aspect-square">
            <div
              ref={jewelryImageRef}
              className="w-full h-full"
              style={{ willChange: 'filter' }}
            >
              <ImageLayer
                src="/images/instagram/ig-post-17.jpg"
                alt="Emerald and diamond jewelry collection"
                className="w-full h-full rounded-sm"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-8">
            <div className="transform-text">
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium text-text-primary mb-6 leading-tight">
                Royal
                <br />
                <span className="block mt-2 text-luxury-gold">Transformation</span>
              </h2>
              <p className="text-lg text-text-secondary mt-6 font-light leading-relaxed max-w-md">
                From day to night, from classic to contemporary. Our jewellery 
                adapts to your every mood, enhancing your natural brilliance 
                in every light.
              </p>
            </div>

            <div className="transform-text space-y-4">
              <div className="flex items-center gap-4 text-text-primary">
                <div className="w-12 h-[1px] bg-luxury-gold" />
                <span className="uppercase tracking-widest text-sm">Certified Diamonds</span>
              </div>
              <div className="flex items-center gap-4 text-text-primary">
                <div className="w-12 h-[1px] bg-luxury-gold" />
                <span className="uppercase tracking-widest text-sm">Ethically Sourced</span>
              </div>
              <div className="flex items-center gap-4 text-text-primary">
                <div className="w-12 h-[1px] bg-luxury-gold" />
                <span className="uppercase tracking-widest text-sm">Lifetime Warranty</span>
              </div>
            </div>

            <div className="transform-text pt-6">
              <button className="px-10 py-4 border border-text-primary text-text-primary 
                               uppercase tracking-widest text-sm hover:bg-text-primary 
                               hover:text-white transition-all duration-500 ease-out">
                Discover More
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Blur Elements */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-luxury-gold/20 rounded-full blur-[120px] mix-blend-overlay" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-emerald/20 rounded-full blur-[100px] mix-blend-overlay" />
    </section>
  );
}
