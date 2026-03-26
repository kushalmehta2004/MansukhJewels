# Quick Customization Guide

## 🎨 Changing Colors

### 1. Update Tailwind Config
Edit `tailwind.config.ts`:

```typescript
colors: {
  // Change these hex values
  'champagne-beige': '#YOUR_COLOR',
  'warm-nude': '#YOUR_COLOR',
  'ivory': '#YOUR_COLOR',
  'luxury-gold': '#YOUR_COLOR',
  'royal-blue': '#YOUR_COLOR',
}
```

### 2. Update CSS Variables
Edit `src/app/globals.css`:

```css
:root {
  --background: #YOUR_BACKGROUND;
  --foreground: #YOUR_FOREGROUND;
}
```

## 🖼️ Adding Your Images

### Option 1: Replace Placeholders
Add images to `public/images/` folders with the exact filenames used in the code.

### Option 2: Update Image Paths
In each scene component, change the `src` prop:

```tsx
<ImageLayer
  src="/images/your-folder/your-image.jpg"
  alt="Your description"
  ...
/>
```

### Option 3: Update Placeholder Mapping
Edit `src/lib/image-placeholders.ts` to map new paths.

## ⚙️ Adjusting Animation Speed

### Global Settings
Edit `src/lib/gsap-config.ts`:

```typescript
export const ANIMATION_CONFIG = {
  SCROLL_SCRUB: 1.5,        // Higher = smoother but slower
  SCROLL_DURATION_MULTIPLIER: 4000, // Higher = longer scroll distance
  PIN_SPACING: 0,           // Gap between sections
};
```

### Individual Scene Timing
In each scene component, adjust timeline duration:

```tsx
tl.to(element, {
  duration: 2,    // Change this value
  ...
})
```

## 🔤 Changing Fonts

### 1. Update Layout
Edit `src/app/layout.tsx`:

```typescript
// Import different fonts from Google Fonts
import { Your_Font_Name } from "next/font/google";

const yourFont = Your_Font_Name({
  subsets: ["latin"],
  variable: "--font-your-name",
});
```

### 2. Update Tailwind Config
Edit `tailwind.config.ts`:

```typescript
fontFamily: {
  serif: ['var(--font-your-serif)', 'serif'],
  sans: ['var(--font-your-sans)', 'sans-serif'],
}
```

## 📱 Mobile Adjustments

### Responsive Breakpoints
Edit scene components and add responsive classes:

```tsx
<div className="text-5xl md:text-6xl lg:text-7xl">
  {/* Text scales automatically */}
</div>
```

### Mobile-Specific Animations
Add conditional logic based on screen size:

```tsx
useEffect(() => {
  const isMobile = window.innerWidth < 768;
  
  gsap.to(element, {
    scale: isMobile ? 1.1 : 1.2,
    ...
  });
}, []);
```

## 🎯 Common Customizations

### Change Hero Text
Edit `src/components/scenes/Scene1Hero.tsx`:

```tsx
<h1 className="...">
  Your Brand Name
  <br />
  <span className="text-luxury-gold">Your Tagline</span>
</h1>
```

### Modify Product Cards
Edit `src/components/scenes/Scene3HorizontalFlow.tsx`:

```typescript
const products = [
  {
    id: 1,
    name: 'Your Product',
    price: '$X,XXX',
    image: '/images/your-product.jpg',
  },
  // Add more products
];
```

### Adjust Grid Layout
Edit `src/components/scenes/Scene7EditorialGrid.tsx`:

```typescript
const gridImages = [
  { id: 1, src: '...', span: 'row-span-2' }, // Make taller
  // Add or remove images
];
```

### Change CTA Button Text
Edit any scene with buttons:

```tsx
<button className="...">
  Your Button Text
</button>
```

## 🐛 Debug Mode

### Enable GSAP Markers
In `src/lib/gsap-config.ts`, set:

```typescript
markers: true  // Shows scroll triggers visually
```

### Check Console
Open browser DevTools console to see:
- GSAP warnings
- Image loading errors
- Performance issues

### Test Performance
Use Chrome DevTools:
1. Open DevTools (F12)
2. Go to Performance tab
3. Record while scrolling
4. Look for long tasks or frame drops

## 🎨 Color Palette Reference

### Default Luxury Colors
```
Champagne Beige: #E8D8C8
Warm Nude:       #D9B8A0
Ivory:           #F6F1EB
Luxury Gold:     #C9A646
Royal Blue:      #1F3A5F
Emerald:         #0F3D2E
Text Primary:    #2B2B2B
Text Secondary:  #6E6E6E
```

## 📏 Spacing Guide

### Luxury Spacing Values
```
Section Padding: py-20 to py-32 (80px - 128px)
Horizontal Pad:  px-8 to px-20 (32px - 80px)
Grid Gaps:       gap-4 to gap-12 (16px - 48px)
Element Margin:  mb-6 to mb-16 (24px - 64px)
```

## ✨ Advanced Tips

### Layer Multiple Animations
```tsx
const tl = gsap.timeline({
  scrollTrigger: { /* config */ }
});

tl.to(element, { scale: 1.2, duration: 2 })
  .to(element, { opacity: 0, duration: 1 }, '<')  // '<' = same time
  .to(background, { color: '#fff', duration: 1 }, '-=0.5'); // start 0.5s earlier
```

### Create Parallax
```tsx
gsap.to(layer, {
  yPercent: -30,  // Negative = moves up slower than scroll
  ease: 'none',
  scrollTrigger: {
    trigger: section,
    start: 'top bottom',
    end: 'bottom top',
    scrub: true,
  },
});
```

### Smooth Hover Effects
```tsx
element.addEventListener('mouseenter', () => {
  gsap.to(element, {
    scale: 1.05,
    duration: 0.4,
    ease: 'power2.out',
  });
});
```

## 🔄 Hot Reload

Most changes update instantly:
- ✅ Text content
- ✅ Colors
- ✅ Images
- ✅ Animation timing
- ✅ Layout

Requires refresh:
- ⚠️ Font changes
- ⚠️ Tailwind config
- ⚠️ New dependencies

## 📚 Resources

### Documentation
- [GSAP Docs](https://greensock.com/docs/)
- [ScrollTrigger](https://greensock.com/docs/v3/Plugins/ScrollTrigger)
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Lenis](https://github.com/studio-freight/lenis)

### Inspiration
- Luxury brand websites
- Editorial design
- Fashion e-commerce
- High-end portfolios

---

Need help? Check the main README.md for full documentation!
