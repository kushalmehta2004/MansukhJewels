'use client';

import Image from 'next/image';
import { useRef, useEffect } from 'react';
import gsap from '@/lib/gsap-config';
import { 
  HERO_IMAGES, 
  JEWELRY_IMAGES, 
  PRODUCT_IMAGES, 
  MODEL_IMAGES, 
  EDITORIAL_IMAGES, 
  TEXTURE_IMAGES 
} from '@/lib/image-placeholders';

// Map image paths to placeholders
const getPlaceholderForPath = (src: string) => {
  if (src.includes('bridal-model-hero')) return HERO_IMAGES.BRIDAL_MODEL;
  if (src.includes('luxury-campaign-final')) return HERO_IMAGES.LUXURY_CAMPAIGN;
  if (src.includes('macro-necklace-detail')) return JEWELRY_IMAGES.MACRO_NECKLACE;
  if (src.includes('emerald-collection')) return JEWELRY_IMAGES.EMERALD_COLLECTION;
  if (src.includes('signature-diamond')) return JEWELRY_IMAGES.SIGNATURE_DIAMOND;
  if (src.includes('floating-necklace')) return JEWELRY_IMAGES.FLOATING_NECKLACE;
  if (src.includes('bridal-necklace')) return PRODUCT_IMAGES.BRIDAL_NECKLACE;
  if (src.includes('solitaire-ring')) return PRODUCT_IMAGES.SOLITAIRE_RING;
  if (src.includes('emerald-earrings')) return PRODUCT_IMAGES.EMERALD_EARRINGS;
  if (src.includes('pearl-bracelet')) return PRODUCT_IMAGES.PEARL_BRACELET;
  if (src.includes('royal-tiara')) return PRODUCT_IMAGES.ROYAL_TIARA;
  if (src.includes('model-portrait-editorial')) return MODEL_IMAGES.EDITORIAL_PORTRAIT;
  if (src.includes('bridal-portrait-1')) return EDITORIAL_IMAGES.BRIDAL_PORTRAIT_1;
  if (src.includes('necklace-closeup')) return EDITORIAL_IMAGES.NECKLACE_CLOSEUP;
  if (src.includes('rings-collection')) return EDITORIAL_IMAGES.RINGS_COLLECTION;
  if (src.includes('model-editorial-2')) return EDITORIAL_IMAGES.MODEL_EDITORIAL_2;
  if (src.includes('earrings-detail')) return EDITORIAL_IMAGES.EARRINGS_DETAIL;
  if (src.includes('bracelet-lifestyle')) return EDITORIAL_IMAGES.BRACELET_LIFESTYLE;
  if (src.includes('campaign-visual-1')) return EDITORIAL_IMAGES.CAMPAIGN_VISUAL_1;
  if (src.includes('vintage-collection')) return EDITORIAL_IMAGES.VINTAGE_COLLECTION;
  if (src.includes('luxury-display')) return EDITORIAL_IMAGES.LUXURY_DISPLAY;
  if (src.includes('luxury-pattern')) return TEXTURE_IMAGES.LUXURY_PATTERN;
  
  // Pass through instagram images directly since they are locally downloaded
  if (src.includes('instagram')) return src;
  
  // Default placeholder
  return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgZmlsbD0iI0U4RDhDOCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iR2VvcmdpYSwgc2VyaWYiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiMyQjIyQiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSI+SW1hZ2U8L3RleHQ+PC9zdmc+';
};

interface ImageLayerProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  parallaxSpeed?: number;
  scaleOnScroll?: boolean;
}

export default function ImageLayer({
  src,
  alt,
  className = '',
  priority = false,
  parallaxSpeed = 0,
  scaleOnScroll = false,
}: ImageLayerProps) {
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!imageRef.current) return;

    // Apply parallax effect if speed is set
    if (parallaxSpeed !== 0) {
      gsap.to(imageRef.current, {
        yPercent: parallaxSpeed * -1,
        ease: 'none',
        scrollTrigger: {
          trigger: imageRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    // Apply slow zoom on scroll if enabled
    if (scaleOnScroll) {
      gsap.fromTo(
        imageRef.current,
        { scale: 1 },
        {
          scale: 1.2,
          ease: 'none',
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }
  }, [parallaxSpeed, scaleOnScroll]);

  // Get placeholder or actual image path
  const imageSrc = src.startsWith('/') ? getPlaceholderForPath(src) : src;

  return (
    <div
      ref={imageRef}
      className={`relative overflow-hidden ${className}`}
      style={{ willChange: 'transform' }}
    >
      <Image
        src={imageSrc}
        alt={alt}
        fill
        className="object-cover"
        priority={priority}
        sizes="100vw"
        unoptimized={src.startsWith('/')} // Use unoptimized for placeholders
      />
    </div>
  );
}
