'use client';

import { useEffect, useRef } from 'react';
import gsap from '@/lib/gsap-config';
import ImageLayer from '@/components/shared/ImageLayer';

const products = [
  {
    id: 1,
    name: 'Bridal Necklace Set',
    price: '$2,499',
    image: '/images/instagram/ig-post-1.jpg',
  },
  {
    id: 2,
    name: 'Diamond Solitaire Ring',
    price: '$3,899',
    image: '/images/instagram/ig-post-2.jpg',
  },
  {
    id: 3,
    name: 'Emerald Drop Earrings',
    price: '$1,799',
    image: '/images/instagram/ig-post-3.jpg',
  },
  {
    id: 4,
    name: 'Pearl & Diamond Bracelet',
    price: '$2,199',
    image: '/images/instagram/ig-post-12.jpg',
  },
  {
    id: 5,
    name: 'Royal Tiara Collection',
    price: '$5,499',
    image: '/images/instagram/ig-post-13.jpg',
  },
];

export default function Scene3HorizontalFlow() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const horizontalContainerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sceneRef.current || !horizontalContainerRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop: Horizontal Scroll with containerAnimation
      mm.add('(min-width: 768px)', () => {
        const container = horizontalContainerRef.current!;
        // Calculate scroll based on actual container width minus viewport
        const totalScroll = container.scrollWidth - window.innerWidth;

        // Main horizontal timeline
        const scrollTween = gsap.to(container, {
          x: () => -(container.scrollWidth - window.innerWidth),
          ease: 'none',
          scrollTrigger: {
            trigger: sceneRef.current,
            start: 'top top',
            end: () => `+=${totalScroll}`,
            scrub: true,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Individual card container animations
        cardsRef.current.forEach((card, index) => {
          if (!card) return;

          // Sync progress indicator using container animation loop
          gsap.to(`.progress-${index}`, {
            width: '100%',
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              containerAnimation: scrollTween,
              start: 'left center',
              end: 'right center',
              scrub: true,
            },
          });

          // Card reveal
          gsap.fromTo(
            card,
            { scale: 0.85, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                containerAnimation: scrollTween,
                start: 'left 80%',
                end: 'center center',
                scrub: true,
              },
            }
          );

          // Add clean hover events
          const enter = () => gsap.to(card, { scale: 1.02, duration: 0.4, ease: 'power2.out' });
          const leave = () => gsap.to(card, { scale: 1, duration: 0.4, ease: 'power2.out' });
          
          card.addEventListener('mouseenter', enter);
          card.addEventListener('mouseleave', leave);
          
          return () => {
            card.removeEventListener('mouseenter', enter);
            card.removeEventListener('mouseleave', leave);
          };
        });
      });

      // Mobile: Vertical Stacking
      mm.add('(max-width: 767px)', () => {
        cardsRef.current.forEach((card) => {
          if (!card) return;
          
          gsap.fromTo(
            card,
            { scale: 0.95, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'center center',
                scrub: true,
              },
            }
          );
        });
      });
    }, sceneRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sceneRef}
      className="relative w-full bg-champagne-beige md:h-screen md:overflow-hidden overflow-x-hidden"
    >
      {/* Horizontal Container (becomes vertical on mobile) */}
      <div
        ref={horizontalContainerRef}
        className="flex flex-col md:flex-row md:items-center h-full"
        style={{ 
          // Default to auto width for mobile, rely on CSS variables for desktop
          willChange: 'transform' 
        }}
        // Using Tailwind for the desktop specified width helps with matchMedia
        // However, inline style is easier for dynamic lengths. We'll use style in a way that tailwind can override.
      >
        <div className="flex flex-col md:flex-row md:min-w-max h-full">
          {/* Product Cards */}
          {products.map((product, index) => (
            <div
              key={product.id}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="w-screen min-h-screen md:h-full flex items-center justify-center px-8 py-20 md:py-0"
              style={{ willChange: 'transform' }}
            >
              <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
                {/* Product Image */}
                <div className="relative aspect-square w-full max-w-md mx-auto">
                  <ImageLayer
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full rounded-sm shadow-2xl"
                  />
                </div>

                {/* Product Info */}
                <div className="space-y-6">
                  <div className="text-sm uppercase tracking-widest text-luxury-gold">
                    Collection Piece {String(index + 1).padStart(2, '0')}
                  </div>
                  <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-text-primary leading-tight">
                    {product.name}
                  </h3>
                  <p className="text-xl text-text-secondary font-light">
                    Exquisitely crafted with ethically sourced diamonds and precious 
                    metals. A timeless piece designed to be treasured forever.
                  </p>
                  <div className="pt-6">
                    <div className="text-3xl font-serif text-text-primary mb-6">
                      {product.price}
                    </div>
                    <button className="px-10 py-4 border border-text-primary text-text-primary 
                                     uppercase tracking-widest text-sm hover:bg-text-primary 
                                     hover:text-white transition-all duration-500 ease-out">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress Indicator (desktop only) */}
      <div className="hidden md:flex absolute bottom-10 right-10 z-10 gap-2">
        {products.map((_, index) => (
          <div
            key={index}
            className="w-12 h-[2px] bg-text-primary/30"
          >
            <div 
              className={`h-full bg-luxury-gold progress-${index}`}
              style={{ width: index === 0 ? '100%' : '0%' }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
