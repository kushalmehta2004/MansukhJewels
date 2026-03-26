# Visual Scene Flow Guide

## 🎬 Complete User Journey

This document maps out the complete scroll experience from top to bottom.

---

## 📍 Scene Map

```
┌─────────────────────────────────────┐
│         INITIAL LOADER              │
│  "MANSUKH JEWELS - Timeless        │
│   Elegance" (fades out)            │
└─────────────────────────────────────┘
                 ↓
┌─────────────────────────────────────┐
│    SCENE 1: HERO ENTRY             │
│    Duration: Full viewport          │
│    Background: Champagne Beige      │
│                                     │
│    [Fullscreen Model Image]        │
│    [Text Overlay Left]             │
│    [CTA Button]                    │
│                                     │
│    Animation: Zoom 1→1.2 on scroll │
└─────────────────────────────────────┘
                 ↓ (scroll)
┌─────────────────────────────────────┐
│   SCENE 2: TRANSITION              │
│    Duration: Full viewport          │
│    Background: Ivory                │
│                                     │
│    [Macro Jewelry Shot]            │
│    [Centered Text]                 │
│    [Gradient Overlay]              │
│                                     │
│    Animation: Scale & zoom effect  │
└─────────────────────────────────────┘
                 ↓ (scroll)
┌─────────────────────────────────────┐
│   SCENE 3: HORIZONTAL FLOW  ←←←←   │
│    Duration: 5 viewports (pinned)  │
│    Background: Champagne Beige      │
│                                     │
│    Product Cards →→→→→             │
│    ┌───┐ ┌───┐ ┌───┐ ┌───┐ ┌───┐  │
│    │ 1 │ │ 2 │ │ 3 │ │ 4 │ │ 5 │  │
│    └───┘ └───┘ └───┘ └───┘ └───┘  │
│                                     │
│    Animation: Horizontal scroll    │
└─────────────────────────────────────┘
                 ↓ (scroll)
┌─────────────────────────────────────┐
│   SCENE 4: PARALLAX LAYERS         │
│    Duration: Full viewport          │
│    Background: Warm Nude            │
│                                     │
│    Layer 1 (back): Texture         │
│    Layer 2 (mid): Model            │
│    Layer 3 (front): Jewelry        │
│    [Text Overlay]                  │
│                                     │
│    Animation: Multi-speed layers   │
└─────────────────────────────────────┘
                 ↓ (scroll)
┌─────────────────────────────────────┐
│   SCENE 5: COLOR TRANSFORM         │
│    Duration: Full viewport          │
│    BG: Beige → Royal Blue           │
│                                     │
│    [Jewelry Image Left]            │
│    [Text Content Right]            │
│    [Feature Bullets]               │
│                                     │
│    Animation: Color shift + glow   │
└─────────────────────────────────────┘
                 ↓ (scroll)
┌─────────────────────────────────────┐
│   SCENE 6: SCALE FOCUS             │
│    Duration: Full viewport          │
│    Background: Ivory → Fade         │
│                                     │
│    [Large Centerpiece Jewelry]     │
│    [Text Above]                    │
│    [Scroll Prompt Below]           │
│                                     │
│    Animation: Scale 0.3→1.5        │
└─────────────────────────────────────┘
                 ↓ (scroll)
┌─────────────────────────────────────┐
│   SCENE 7: EDITORIAL GRID          │
│    Duration: ~1.5 viewports         │
│    Background: Champagne Beige      │
│                                     │
│    [Grid of 9 Images]              │
│    Masonry Layout                   │
│    Hover Overlays                  │
│                                     │
│    Animation: Staggered reveal     │
└─────────────────────────────────────┘
                 ↓ (scroll)
┌─────────────────────────────────────┐
│   SCENE 8: FINAL CTA               │
│    Duration: Full viewport          │
│    Background: Royal Blue           │
│                                     │
│    [Background Campaign Image]     │
│    [Large Centered Text]           │
│    [Two CTA Buttons]               │
│    [Sparkle Effects]               │
│                                     │
│    Animation: Fade in + glow       │
└─────────────────────────────────────┘
                 ↓
┌─────────────────────────────────────┐
│           FOOTER                    │
│    Brand Info                      │
│    Quick Links                     │
│    Contact Details                 │
│    Social Media                    │
└─────────────────────────────────────┘
```

---

## 🎯 Interaction Points

### Scroll Interactions

1. **Scene 1**: Slow zoom as you scroll down
2. **Scene 2**: Continuous forward zoom
3. **Scene 3**: Horizontal movement synced to vertical scroll
4. **Scene 4**: Layers move at different speeds
5. **Scene 5**: Color gradient follows scroll position
6. **Scene 6**: Scale increases with scroll distance
7. **Scene 7**: Grid items fade in sequentially
8. **Scene 8**: Elements float up on enter

### Hover Interactions

- **Navigation**: Menu and cart buttons highlight gold
- **Product Cards** (Scene 3): Scale 1.05x, shadow increase
- **Editorial Grid** (Scene 7): Scale 1.03x, overlay appears
- **Buttons**: All have smooth color transitions
- **Footer Links**: Gold highlight on hover

---

## ⏱️ Timing Breakdown

### Initial Load (0-2s)
```
0.0s: Page loads
0.0s: Loader appears
0.5s: Loader starts fading
1.5s: Loader gone, Scene 1 visible
2.0s: Hero text fades in
```

### First Scroll (user-paced)
```
Hero text fades out gradually
Image zooms from 1.0 to 1.2
Transition begins seamlessly
```

### Horizontal Section (longer scroll)
```
Each product card: ~1 viewport height
Total section: ~5 viewport heights
Cards animate individually as they enter/exit
```

### Remaining Scenes
```
Each scene: 1-1.5 viewport heights
Animations sync to scroll position
No automatic timing (all user-controlled)
```

---

## 🎨 Color Journey

```
Scene 1: Champagne Beige (#E8D8C8)
  ↓
Scene 2: Ivory (#F6F1EB)
  ↓
Scene 3: Champagne Beige (#E8D8C8)
  ↓
Scene 4: Warm Nude (#D9B8A0)
  ↓
Scene 5: Beige → Royal Blue (#1F3A5F)
  ↓
Scene 6: Ivory (fades to white)
  ↓
Scene 7: Champagne Beige (#E8D8C8)
  ↓
Scene 8: Royal Blue (#1F3A5F)
  ↓
Footer: Dark Text (#2B2B2B)
```

---

## 📐 Layout Specifications

### Scene Heights
- Standard scenes: `100vh` (full viewport)
- Horizontal flow: `500vh` (pinned, 5x width)
- Editorial grid: `150vh` (extra for content)

### Content Widths
- Max container: `1200-1320px`
- Padding mobile: `2rem` (32px)
- Padding desktop: `5rem` (80px)

### Typography Scale
```
Mobile:
- H1: text-4xl (36px)
- H2: text-3xl (30px)
- Body: text-base (16px)

Desktop:
- H1: text-7xl-9xl (72px-96px)
- H2: text-5xl-7xl (48px-72px)
- Body: text-lg-xl (18px-20px)
```

---

## 🔄 Transition Mechanics

### Seamless Connections

**Between Scene 1-2:**
- No gap, continuous motion
- Background color crossfades
- Text from Scene 1 fades out as Scene 2 fades in

**Between Scene 2-3:**
- Smooth transition into pinned section
- Horizontal flow begins immediately

**Between Pinned Sections:**
- Calculated pin spacing prevents gaps
- Overlapping triggers ensure continuity

**Color Transitions:**
- GSAP color interpolation
- Smooth gradients, not hard cuts
- Easing: `power2.inOut`

---

## 📱 Mobile Adaptations

### Layout Changes

**Horizontal Flow (Scene 3):**
- Desktop: Horizontal scroll illusion
- Mobile: Vertical stack or swipe carousel

**Parallax Layers (Scene 4):**
- Desktop: 3 distinct layers
- Mobile: Simplified to 2 layers

**Editorial Grid (Scene 7):**
- Desktop: 3 columns
- Tablet: 2 columns
- Mobile: 1 column (stacked)

### Performance Adjustments

Mobile devices receive:
- Reduced animation complexity
- Shorter animation distances
- Optimized will-change usage
- Touch-optimized interactions

---

## 🎵 Motion Characteristics

### Easing Functions Used

```typescript
// Most animations
'power2.out'      // Smooth deceleration

// Premium feel
'power3.inOut'    // Elegant acceleration/deceleration

// Gentle movements
'sine.inOut'      // Subtle, natural motion

// Scroll-synced
'none'            // Linear, controlled by scroll
```

### Duration Patterns

```
Fast transitions: 0.3-0.5s
Standard animations: 1-1.5s
Slow dramatic: 2-3s
Scroll-synced: Variable (scrub: true)
```

---

## ✨ Special Effects

### Scene 1: Hero
- **Slow Zoom**: Continuous scale 1→1.2
- **Text Parallax**: Y-axis movement
- **Gradient Overlay**: Dynamic opacity

### Scene 4: Parallax
- **3-Layer Depth**: Different scroll speeds
- **Atmospheric Blur**: Distance simulation
- **Floating Effect**: Jewelry appears suspended

### Scene 5: Color
- **Gradient Shift**: Beige→Blue interpolation
- **Glow Effect**: Drop shadow animation
- **Blur Transition**: Momentary soft focus

### Scene 8: CTA
- **Ambient Motion**: Background slow drift
- **Sparkles**: Pulsing particles
- **Text Glow**: Shadow animation on scroll

---

## 🎯 Call-to-Action Placement

### Primary CTAs
1. **Scene 1**: "Explore Collection" (hero button)
2. **Scene 3**: "View Details" (each product)
3. **Scene 5**: "Discover More" (collection link)
4. **Scene 7**: "View Full Collection" (grid bottom)
5. **Scene 8**: "Explore Collections" + "Book Consultation" (dual CTA)

### Secondary Actions
- Navigation: Menu access
- Footer: Various links
- Hover states: Quick interactions

---

## 📊 Scroll Depth Analytics

Typical user journey:

```
100%: See Hero (Scene 1)
 85%: Reach Transition (Scene 2)
 70%: Experience Horizontal Flow (Scene 3)
 60%: View Parallax (Scene 4)
 50%: See Color Transform (Scene 5)
 40%: Witness Scale Focus (Scene 6)
 30%: Browse Editorial Grid (Scene 7)
 20%: Reach Final CTA (Scene 8)
 15%: Scroll to Footer
```

Design optimized to maintain engagement through Scene 6.

---

## 🎨 Design Psychology

### Attention Flow

```
Scene 1-2: Capture attention with beauty
Scene 3-4: Engage with interactivity
Scene 5-6: Build desire with transformation
Scene 7-8: Convert with social proof + CTA
```

### Emotional Journey

```
Curiosity → Interest → Desire → Action
```

### Trust Building

```
Scene 4: Show craftsmanship (parallax detail)
Scene 5: Highlight values (certified, ethical)
Scene 6: Showcase signature piece (authority)
Scene 7: Social proof (editorial grid)
```

---

This visual guide maps every aspect of the scroll experience. Use it to understand the flow, plan content, or explain the experience to stakeholders.
