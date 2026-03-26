'use client';

import { useEffect, useRef } from 'react';
import gsap from '@/lib/gsap-config';
import ImageLayer from '@/components/shared/ImageLayer';

const instagramPosts = [
  { id: 1, src: '/images/instagram/ig-post-1.jpg', link: 'https://www.instagram.com/mansukhjewels/' },
  { id: 2, src: '/images/instagram/ig-post-2.jpg', link: 'https://www.instagram.com/mansukhjewels/' },
  { id: 3, src: '/images/instagram/ig-post-3.jpg', link: 'https://www.instagram.com/mansukhjewels/' },
  { id: 4, src: '/images/instagram/ig-post-4.jpg', link: 'https://www.instagram.com/mansukhjewels/' },
  { id: 5, src: '/images/instagram/ig-post-5.jpg', link: 'https://www.instagram.com/mansukhjewels/' },
  { id: 6, src: '/images/instagram/ig-post-6.jpg', link: 'https://www.instagram.com/mansukhjewels/' },
  { id: 7, src: '/images/instagram/ig-post-7.jpg', link: 'https://www.instagram.com/mansukhjewels/' },
  { id: 8, src: '/images/instagram/ig-post-8.jpg', link: 'https://www.instagram.com/mansukhjewels/' },
  { id: 9, src: '/images/instagram/ig-post-9.jpg', link: 'https://www.instagram.com/mansukhjewels/' },
];

export default function Scene9Instagram() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    if (!sceneRef.current || !gridRef.current) return;

    const ctx = gsap.context(() => {
      // Overall section fade in
      gsap.fromTo(
        sceneRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1.5,
          scrollTrigger: {
            trigger: sceneRef.current,
            start: 'top 80%',
            end: 'top 40%',
            scrub: true,
          },
        }
      );

      // Staggered reveal for Instagram cards
      const validItems = itemRefs.current.filter(Boolean);
      gsap.fromTo(
        validItems,
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
            end: 'center 60%',
            scrub: true,
          },
        }
      );
    }, sceneRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sceneRef} className="relative w-full py-24 md:py-32 bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-text-primary mb-6">
              Join Our <span className="text-luxury-gold">World</span>
            </h2>
            <p className="text-lg text-text-secondary font-light">
              Follow us on Instagram for the latest creations, behind-the-scenes 
              craftsmanship, and styling inspiration from our boutiques.
            </p>
          </div>
          <a 
            href="https://www.instagram.com/mansukhjewels/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden md:flex items-center justify-center px-10 py-5 border border-text-primary text-text-primary uppercase tracking-widest text-sm hover:bg-text-primary hover:text-white transition-all duration-500 min-w-[240px]"
          >
            Follow @mansukhjewels
          </a>
        </div>

        <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4">
          {instagramPosts.map((post, index) => (
            <a
              key={post.id}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className="group relative aspect-square overflow-hidden bg-champagne-beige block cursor-pointer"
              style={{ willChange: 'transform, opacity' }}
            >
              <ImageLayer
                src={post.src}
                alt={`Instagram post ${post.id}`}
                className="w-full h-full"
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-text-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <svg 
                  className="w-10 h-10 text-white transform scale-50 group-hover:scale-100 transition-transform duration-500 delay-100" 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </div>
            </a>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <a 
            href="https://www.instagram.com/mansukhjewels/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-10 py-5 border border-text-primary text-text-primary uppercase tracking-widest text-sm hover:bg-text-primary hover:text-white transition-all duration-500 w-full"
          >
            Follow @mansukhjewels
          </a>
        </div>
      </div>
    </section>
  );
}
