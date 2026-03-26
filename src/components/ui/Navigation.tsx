'use client';

import { useEffect, useRef } from 'react';
import gsap from '@/lib/gsap-config';

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!navRef.current) return;

    // Initial fade in animation
    gsap.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: 'power3.out',
        delay: 0.5,
      }
    );

    // Scroll-based hide/show
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down - hide nav
        gsap.to(navRef.current, {
          y: -100,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.out',
        });
      } else {
        // Scrolling up - show nav
        gsap.to(navRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.3,
          ease: 'power2.out',
        });
      }
      
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 
                 bg-ivory/95 backdrop-blur-lg border-b border-luxury-gold/20 shadow-xl text-text-primary"
      style={{ willChange: 'transform, opacity' }}
    >
      {/* Logo */}
      <div className="text-xl md:text-2xl font-serif font-bold tracking-[0.25em] uppercase text-text-primary">
        Mansukh <span className="text-luxury-gold">Jewels</span>
      </div>

      {/* Right side icons */}
      <div className="flex items-center gap-10">
        <button className="text-xs md:text-sm uppercase tracking-[0.2em] font-semibold 
                           hover:text-luxury-gold transition-all duration-300 relative group">
          Menu
          <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-luxury-gold transition-all duration-300 group-hover:w-full" />
        </button>
        <button className="text-xs md:text-sm uppercase tracking-[0.2em] font-semibold 
                           hover:text-luxury-gold transition-all duration-300 relative group">
          Cart (0)
          <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-luxury-gold transition-all duration-300 group-hover:w-full" />
        </button>
      </div>
    </nav>
  );
}
