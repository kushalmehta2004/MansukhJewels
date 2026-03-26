// GSAP Configuration for Mansukh Jewels Landing Page
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Default easing curves for premium feel
export const EASING = {
  SMOOTH: 'power2.out',
  PREMIUM: 'power3.inOut',
  GENTLE: 'sine.inOut',
  ELASTIC: 'elastic.out(1, 0.75)',
};

// Animation constants
export const ANIMATION_CONFIG = {
  SCROLL_SCRUB: 1, // Smooth scrubbing effect
  SCROLL_DURATION_MULTIPLIER: 3000, // Base duration in pixels
  PIN_SPACING: 0, // No gaps between pinned sections
  ANTICIPATE_PIN: 1, // Anticipate pin for smoother transitions
};

// Create a scroll-triggered timeline with consistent settings
export const createScrollTimeline = (trigger: Element, config: {
  start?: string;
  end?: string;
  scrub?: number | boolean;
  pin?: boolean;
  markers?: boolean;
}) => {
  return gsap.timeline({
    scrollTrigger: {
      trigger,
      start: config.start || 'top top',
      end: config.end || `+=${ANIMATION_CONFIG.SCROLL_DURATION_MULTIPLIER}`,
      scrub: config.scrub ?? ANIMATION_CONFIG.SCROLL_SCRUB,
      pin: config.pin ?? false,
      anticipatePin: ANIMATION_CONFIG.ANTICIPATE_PIN,
      invalidateOnRefresh: true,
      markers: config.markers ?? process.env.NODE_ENV === 'development',
    },
  });
};

// Common animation presets
export const ANIMATION_PRESETS = {
  FADE_IN: {
    opacity: 0,
    y: 30,
    duration: 1,
    ease: EASING.SMOOTH,
  },
  SCALE_IN: {
    scale: 0.9,
    opacity: 0,
    duration: 1.2,
    ease: EASING.PREMIUM,
  },
  ZOOM_SLOW: {
    scale: 1.2,
    duration: 2,
    ease: EASING.GENTLE,
  },
  PARALLAX: {
    yPercent: -20,
    ease: 'none',
  },
};

export default gsap;
