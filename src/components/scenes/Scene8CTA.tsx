'use client';

import { useEffect, useRef } from 'react';
import gsap from '@/lib/gsap-config';
import ImageLayer from '@/components/shared/ImageLayer';

export default function Scene8CTA() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const ctaImageRef = useRef<HTMLDivElement>(null);
  const textContentRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!sceneRef.current || !textContentRef.current) return;

    const ctx = gsap.context(() => {
      // Initial state
      gsap.set(textContentRef.current, { opacity: 0, y: 50 });
      gsap.set(buttonRef.current, { opacity: 0, y: 30 });

      // Single timeline for scroll scrub animations
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sceneRef.current,
          start: 'top center',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Phase 1: Fade in text and buttons (first half of scroll timeline: top center to center center)
      tl.to(textContentRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power3.out',
      }, 0)
        .to(
          buttonRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: 'power3.out',
          },
          0.1
        );

      // Phase 2: Add text glow effect (second half of scroll timeline: center center to bottom top)
      tl.to('.cta-heading', {
        textShadow: '0 0 40px rgba(255,255,255,0.5)',
        duration: 0.5,
        ease: 'none',
      }, 0.5);

      // Subtle continuous background motion (not tied to scroll)
      if (ctaImageRef.current) {
        gsap.to(ctaImageRef.current, {
          scale: 1.05,
          duration: 20,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, sceneRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sceneRef}
      className="relative h-screen w-full overflow-hidden bg-royal-blue"
    >
      {/* Background Image with subtle motion */}
      <div
        ref={ctaImageRef}
        className="absolute inset-0 w-full h-full opacity-40"
        style={{ willChange: 'transform' }}
      >
        <ImageLayer
          src="/images/instagram/ig-post-19.jpg"
          alt="Luxury jewelry campaign final shot"
          className="w-full h-full"
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-royal-blue/80 via-royal-blue/60 to-royal-blue/90" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-8 text-center">
        <div
          ref={textContentRef}
          className="max-w-5xl"
          style={{ willChange: 'transform, opacity' }}
        >
          <h2 className="text-5xl md:text-7xl lg:text-9xl font-serif font-medium text-white mb-8 leading-tight cta-heading">
            Make Your Moment
            <br />
            <span className="block mt-4 text-luxury-gold">Unforgettable</span>
          </h2>
          
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mt-8 font-light leading-relaxed">
            Discover the perfect piece to celebrate your special moments. 
            Each creation is a testament to timeless elegance and exceptional craftsmanship.
          </p>
        </div>

        <div className="mt-16 flex flex-col md:flex-row gap-6">
          <button
            ref={buttonRef}
            className="px-12 py-5 bg-luxury-gold text-white uppercase tracking-widest 
                     text-sm hover:bg-white hover:text-text-primary transition-all duration-500 
                     ease-out shadow-lg hover:shadow-2xl"
            style={{ willChange: 'transform, opacity' }}
          >
            Explore Collections
          </button>
          
          <button
            ref={buttonRef}
            className="px-12 py-5 border border-white text-white uppercase tracking-widest 
                     text-sm hover:bg-white hover:text-royal-blue transition-all duration-500 
                     ease-out backdrop-blur-sm"
            style={{ willChange: 'transform, opacity' }}
          >
            Book Consultation
          </button>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-royal-blue to-transparent" />
      
      {/* Sparkle Effects */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full animate-pulse" />
      <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-luxury-gold rounded-full animate-pulse delay-300" />
      <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-white rounded-full animate-pulse delay-700" />
    </section>
  );
}
