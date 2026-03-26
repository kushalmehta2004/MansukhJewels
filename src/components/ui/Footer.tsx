'use client';

import { useEffect, useRef } from 'react';
import gsap from '@/lib/gsap-config';

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!footerRef.current) return;

    // Fade in animation on view
    gsap.fromTo(
      footerRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 80%',
          scrub: true,
        },
      }
    );
  }, []);

  return (
    <footer
      ref={footerRef}
      className="bg-text-primary text-ivory py-20 px-8"
      style={{ willChange: 'transform, opacity' }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-3xl font-serif font-semibold mb-6">
            Mansukh Jewels
          </h3>
          <p className="text-text-secondary max-w-md leading-relaxed">
            Timeless diamond elegance crafted to celebrate every moment. 
            Premium jewellery for bridal and special occasions.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm uppercase tracking-widest mb-6">Collections</h4>
          <ul className="space-y-3 text-text-secondary">
            <li>
              <a href="#" className="hover:text-luxury-gold transition-colors duration-300">
                Bridal Sets
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-luxury-gold transition-colors duration-300">
                Necklaces
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-luxury-gold transition-colors duration-300">
                Rings
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-luxury-gold transition-colors duration-300">
                Earrings
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-sm uppercase tracking-widest mb-6">Contact</h4>
          <ul className="space-y-3 text-text-secondary">
            <li>Customer Service</li>
            <li>Store Locator</li>
            <li>Careers</li>
            <li>Press</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-text-secondary">
        <div>&copy; 2026 Mansukh Jewels. All rights reserved.</div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-luxury-gold transition-colors duration-300">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-luxury-gold transition-colors duration-300">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
