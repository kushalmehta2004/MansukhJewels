# Mansukh Jewels - Immersive GSAP Landing Page

A highly immersive, fluid, scroll-driven luxury jewelry landing page built with Next.js and GSAP.

## 🎯 Project Overview

This is a cinematic, continuous scroll experience featuring 8 seamlessly connected scenes that transform, morph, and flow into each other using advanced GSAP ScrollTrigger animations.

## ✨ Features

### Core Experience
- **Smooth Scrolling**: Lenis-powered buttery smooth scroll
- **GSAP Animations**: Scroll-triggered timelines with scrubbing
- **Seamless Transitions**: No hard cuts between sections
- **Cinematic Feel**: Editorial-quality motion design

### 8 Immersive Scenes

1. **Hero Entry** - Fullscreen model with slow zoom and text fade
2. **Product Transition** - Morph into macro jewelry shot
3. **Horizontal Flow** - Pinned horizontal product showcase
4. **Parallax Layers** - Multi-layer depth illusion
5. **Color Transformation** - Beige to royal blue gradient shift
6. **Scale Focus** - Dramatic centerpiece scaling
7. **Editorial Grid** - Staggered image reveal
8. **Final CTA** - Immersive call-to-action

### Design System
- **Luxury Color Palette**: Champagne beige, warm nude, ivory, gold, royal blue
- **Typography**: Playfair Display (serif) + Inter (sans-serif)
- **Premium Spacing**: High whitespace, editorial layout
- **Responsive**: Mobile-first adaptive design

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Animation**: GSAP + ScrollTrigger
- **Smooth Scroll**: Lenis
- **Styling**: Tailwind CSS
- **Images**: next/image with optimization
- **Language**: TypeScript

## 📦 Installation

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Setup Steps

1. **Navigate to project directory**
```bash
cd "mansukh-jewels"
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run dev
```

4. **Open browser**
Visit http://localhost:3000

## 🎨 Customization

### Adding Your Images

Replace placeholder images in `public/images/` directories:

```
public/images/
├── hero/
│   ├── bridal-model-hero.jpg
│   └── luxury-campaign-final.jpg
├── jewelry/
│   ├── macro-necklace-detail.jpg
│   ├── emerald-collection-hero.jpg
│   ├── signature-diamond-necklace.jpg
│   └── floating-necklace.png
├── products/
│   ├── bridal-necklace.jpg
│   ├── solitaire-ring.jpg
│   ├── emerald-earrings.jpg
│   ├── pearl-bracelet.jpg
│   └── royal-tiara.jpg
├── models/
│   └── model-portrait-editorial.jpg
├── editorial/
│   ├── bridal-portrait-1.jpg
│   ├── necklace-closeup.jpg
│   ├── rings-collection.jpg
│   ├── model-editorial-2.jpg
│   ├── earrings-detail.jpg
│   ├── bracelet-lifestyle.jpg
│   ├── campaign-visual-1.jpg
│   ├── vintage-collection.jpg
│   └── luxury-display.jpg
└── textures/
    └── luxury-pattern.jpg
```

The app will automatically use placeholders until real images are added.

### Modifying Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  'champagne-beige': '#E8D8C8',
  'warm-nude': '#D9B8A0',
  'ivory': '#F6F1EB',
  'luxury-gold': '#C9A646',
  'royal-blue': '#1F3A5F',
  'emerald': '#0F3D2E',
}
```

### Adjusting Animation Timing

Edit `lib/gsap-config.ts`:

```typescript
export const ANIMATION_CONFIG = {
  SCROLL_SCRUB: 1, // Smoothness of scroll sync
  SCROLL_DURATION_MULTIPLIER: 3000, // Duration in pixels
  PIN_SPACING: 0, // Gap between pinned sections
  ANTICIPATE_PIN: 1, // Pin anticipation
};
```

## 🏗️ Architecture

### Component Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Main page integrating all scenes
│   └── globals.css         # Global styles
├── components/
│   ├── scenes/             # All 8 scene components
│   │   ├── Scene1Hero.tsx
│   │   ├── Scene2Transition.tsx
│   │   ├── Scene3HorizontalFlow.tsx
│   │   ├── Scene4Parallax.tsx
│   │   ├── Scene5ColorTransform.tsx
│   │   ├── Scene6ScaleFocus.tsx
│   │   ├── Scene7EditorialGrid.tsx
│   │   └── Scene8CTA.tsx
│   ├── ui/                 # UI components
│   │   ├── Navigation.tsx
│   │   ├── Footer.tsx
│   │   ├── Loader.tsx
│   │   └── SmoothScroll.tsx
│   └── shared/             # Shared utilities
│       └── ImageLayer.tsx
└── lib/
    ├── gsap-config.ts      # GSAP configuration
    ├── animations.ts       # Animation presets
    └── image-placeholders.ts # Placeholder system
```

### Key Patterns

**Scene Pattern:**
```tsx
useEffect(() => {
  const ctx = gsap.context(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sceneRef.current,
        start: 'top top',
        end: '+=3000',
        scrub: true,
        pin: true,
      },
    });
    // Animations here
  }, sceneRef);
  
  return () => ctx.revert();
}, []);
```

**Image Layer Pattern:**
```tsx
<ImageLayer
  src="/images/hero/example.jpg"
  alt="Description"
  className="w-full h-full"
  priority
  parallaxSpeed={0.5}
  scaleOnScroll
/>
```

## ⚡ Performance Optimizations

1. **GPU Acceleration**: Using `will-change` for animated elements
2. **Lazy Loading**: Images below fold lazy load automatically
3. **Code Splitting**: Each scene loads independently
4. **Optimized Images**: WebP format with fallbacks
5. **Efficient Animations**: Using transform and opacity only

## 📱 Responsive Design

- **Desktop**: Full experience with all animations
- **Tablet**: Adapted layouts, maintained animations
- **Mobile**: Stacked vertical flow, touch-optimized

### Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎯 Best Practices

### DO ✅
- Use GSAP timelines for complex sequences
- Set `scrub: true` for scroll-synced animations
- Clean up contexts with `ctx.revert()`
- Use `will-change` sparingly on animated elements
- Optimize images before adding

### DON'T ❌
- Create too many simultaneous animations
- Forget to clean up GSAP instances
- Use layout-affecting properties (width, height) in animations
- Skip performance testing on mobile
- Add heavy images without optimization

## 🔧 Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Other Platforms
```bash
npm run build
# Deploy the .next folder
```

## 🎨 Design Guidelines

### Typography
- H1: 5xl-8xl, font-serif, tracking-wide
- H2: 4xl-6xl, font-serif
- Body: base-xl, font-sans, font-light

### Spacing
- Luxury spacing: py-20 to py-32
- Section gaps: gap-8 to gap-12
- Padding: px-8 to px-20

### Colors
- Backgrounds: champagne-beige, ivory, warm-nude
- Accents: luxury-gold (sparingly)
- Contrast: royal-blue (specific scenes only)

## 🐛 Troubleshooting

### Common Issues

**Scroll not smooth:**
- Check Lenis initialization in SmoothScroll component
- Ensure no other scroll libraries conflict

**Animations janky:**
- Reduce number of simultaneous transforms
- Check image sizes are optimized
- Use Chrome DevTools Performance tab

**Images not loading:**
- Check paths are correct in public/images/
- Verify ImageLayer placeholder mapping
- Check browser console for errors

**GSAP errors:**
- Ensure all contexts are cleaned up properly
- Check ScrollTrigger registration
- Verify refs are properly assigned

## 📊 Performance Targets

- **Lighthouse Score**: 90+
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s
- **Smooth Scroll**: 60fps
- **Total Bundle Size**: < 500KB (gzipped)

## 🔮 Future Enhancements

- [ ] Add WebGL transitions
- [ ] Implement cursor effects
- [ ] Add sound design
- [ ] Create admin CMS integration
- [ ] Add e-commerce functionality
- [ ] Implement A/B testing
- [ ] Add analytics tracking
- [ ] Create dark mode variant

## 📄 License

This project is proprietary. All rights reserved.

## 👥 Credits

**Design & Development**: Mansukh Jewels Team
**Inspiration**: Luxury editorial design
**Technology**: Next.js, GSAP, Lenis

## 📞 Support

For questions or issues, please contact the development team.

---

Built with ❤️ and precision for luxury experiences.
