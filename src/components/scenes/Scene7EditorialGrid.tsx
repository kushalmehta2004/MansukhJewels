'use client';

import { useEffect, useRef } from 'react';
import gsap from '@/lib/gsap-config';
import ImageLayer from '@/components/shared/ImageLayer';

const gridImages = [
  { id: 1, src: '/images/instagram/ig-post-4.jpg', alt: 'Bridal portrait with diamond tiara', span: 'row-span-2' },
  { id: 2, src: '/images/instagram/ig-post-5.jpg', alt: 'Diamond necklace close-up', span: '' },
  { id: 3, src: '/images/instagram/ig-post-6.jpg', alt: 'Luxury rings collection', span: '' },
  { id: 4, src: '/images/instagram/ig-post-7.jpg', alt: 'Editorial model shot', span: 'row-span-2' },
  { id: 5, src: '/images/instagram/ig-post-8.jpg', alt: 'Diamond earrings detail', span: '' },
  { id: 6, src: '/images/instagram/ig-post-9.jpg', alt: 'Lifestyle bracelet shot', span: '' },
  { id: 7, src: '/images/instagram/ig-post-19.jpg', alt: 'Campaign visual', span: '' },
  { id: 8, src: '/images/instagram/ig-post-20.jpg', alt: 'Vintage inspired collection', span: '' },
  { id: 9, src: '/images/instagram/ig-post-10.jpg', alt: 'Luxury jewelry display', span: '' },
];

export default function Scene7EditorialGrid() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sceneRef.current || !gridRef.current) return;

    const ctx = gsap.context(() => {
      // Initialize refs array
      itemRefs.current = new Array(gridImages.length).fill(null);

      // Overall grid fade in mapped to top third of scroll
      gsap.fromTo(
        gridRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sceneRef.current,
            start: 'top center',
            end: 'center center',
            scrub: true,
          },
        }
      );

      // Staggered reveal animation using an array and stagger property
      // Filters out null refs securely
      const validItems = itemRefs.current.filter(Boolean);
      
      gsap.fromTo(
        validItems,
        { 
          opacity: 0, 
          y: 50,
          scale: 0.95 
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: 'power3.out',
          stagger: 0.1, // Stagger offsets the start times within the scrub
          scrollTrigger: {
            trigger: sceneRef.current,
            start: 'top center',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // Hover effects
      validItems.forEach((item) => {
        if (!item) return;
        const enter = () => gsap.to(item, {
          scale: 1.03,
          duration: 0.4,
          ease: 'power2.out',
          boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
        });
        const leave = () => gsap.to(item, {
          scale: 1,
          duration: 0.4,
          ease: 'power2.out',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        });
        
        item.addEventListener('mouseenter', enter);
        item.addEventListener('mouseleave', leave);
        
        // Cleanup functions map nicely to context
        return () => {
          item.removeEventListener('mouseenter', enter);
          item.removeEventListener('mouseleave', leave);
        };
      });
    }, sceneRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sceneRef}
      className="relative w-full py-20 md:py-32 bg-champagne-beige overflow-hidden"
    >
      {/* Section Header */}
      <div className="px-8 mb-16 text-center">
        <h2 className="text-4xl md:text-6xl font-serif font-medium text-text-primary mb-6">
          Editorial
          <span className="block mt-2 text-luxury-gold">Moments</span>
        </h2>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto font-light">
          Capturing the essence of luxury and elegance through our curated collection
        </p>
      </div>

      {/* Editorial Grid */}
      <div
        ref={gridRef}
        className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]"
        style={{ willChange: 'opacity' }}
      >
        {gridImages.map((image, index) => (
          <div
            key={image.id}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            className={`relative overflow-hidden rounded-sm ${image.span} group cursor-pointer`}
            style={{ 
              willChange: 'transform, opacity',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
            }}
          >
            <ImageLayer
              src={image.src}
              alt={image.alt}
              className="w-full h-full transition-transform duration-700"
            />
            
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <p className="text-sm uppercase tracking-widest mb-2">
                  Piece {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="text-xl font-serif">View Collection</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="text-center mt-20">
        <button className="px-12 py-5 border border-text-primary text-text-primary 
                         uppercase tracking-widest text-sm hover:bg-text-primary 
                         hover:text-white transition-all duration-500 ease-out">
          View Full Collection
        </button>
      </div>
    </section>
  );
}
