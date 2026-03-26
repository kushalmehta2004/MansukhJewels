# Quick Start Guide

## 🚀 Get Up and Running in 5 Minutes

### For New Developers

#### 1. Clone & Install (2 min)
```bash
cd mansukh-jewels
npm install
```

#### 2. Start Development Server (30 sec)
```bash
npm run dev
```

#### 3. View the Site (30 sec)
Open http://localhost:3000

**Done!** You should see the full immersive landing page.

---

## 📁 Project Organization

### Key Directories

```
src/
├── app/                    # Next.js app router
│   ├── layout.tsx         # Fonts, metadata
│   ├── page.tsx           # Main page (entry point)
│   └── globals.css        # Global styles
│
├── components/
│   ├── scenes/            # ⭐ All 8 scene components
│   │   ├── Scene1Hero.tsx
│   │   ├── Scene2Transition.tsx
│   │   └── ... (8 total)
│   │
│   ├── ui/                # Navigation, Footer, etc.
│   └── shared/            # Reusable components
│
└── lib/                   # Utilities
    ├── gsap-config.ts     # GSAP setup
    ├── animations.ts      # Presets
    └── image-placeholders.ts
```

### File Naming

- **Scene files**: `Scene[Number][Name].tsx`
- **Utilities**: lowercase with dashes
- **Components**: PascalCase

---

## 🎯 Common Tasks

### Task 1: Change Hero Text

**File**: `src/components/scenes/Scene1Hero.tsx`

Find and edit:
```tsx
<h1 className="...">
  Timeless Diamond
  <br />
  <span className="text-luxury-gold">Elegance</span>
</h1>
```

### Task 2: Replace an Image

**Option A**: Add to `public/images/` folder

**Option B**: Use placeholder system
Edit `src/lib/image-placeholders.ts`

### Task 3: Adjust Animation Speed

**File**: Any scene component

Look for:
```tsx
gsap.to(element, {
  duration: 2,  // ← Change this
  ...
})
```

### Task 4: Change Colors

**File**: `tailwind.config.ts`

```typescript
colors: {
  'champagne-beige': '#YOUR_COLOR',
  // ... more colors
}
```

---

## 🔧 Development Commands

```bash
# Start dev server (hot reload enabled)
npm run dev

# Build for production
npm run build

# Run production build locally
npm start

# Check code quality
npm run lint
```

---

## 🐛 Debugging Tips

### Issue: Animations Not Working

**Check:**
1. Browser console for errors
2. GSAP registered in `lib/gsap-config.ts`
3. Refs properly assigned

**Quick Fix:**
```bash
# Clear cache and restart
rm -rf .next
npm run dev
```

### Issue: Images Not Loading

**Check:**
1. Image exists in `public/images/`
2. Path starts with `/`
3. Placeholder mapping in `image-placeholders.ts`

### Issue: Scroll Janky

**Check:**
1. Large images (optimize them)
2. Too many simultaneous animations
3. Browser DevTools Performance tab

---

## 📚 Understanding the Code

### Scene Component Pattern

Every scene follows this structure:

```tsx
'use client';

import { useEffect, useRef } from 'react';
import gsap from '@/lib/gsap-config';

export default function SceneName() {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Create timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sceneRef.current,
          start: 'top top',
          end: '+=3000',
          scrub: true,
          pin: true,
        },
      });

      // Add animations
      tl.to(element, { property, value });

    }, sceneRef);

    return () => ctx.revert(); // Cleanup
  }, []);

  return (
    <section ref={sceneRef} className="...">
      {/* Content */}
    </section>
  );
}
```

### Key Concepts

**ScrollTrigger:**
- `trigger`: Element that triggers animation
- `start`: When animation starts (`'top top'` = top of element hits top of viewport)
- `end`: When animation ends
- `scrub`: Sync with scroll (true = linked to scroll position)
- `pin`: Hold element in place during animation

**GSAP Context:**
- Groups animations together
- Automatic cleanup on unmount
- Prevents memory leaks

**Timelines:**
- Sequence multiple animations
- Control timing relationships
- Can be nested

---

## 🎨 Customization Workflow

### Step 1: Plan Changes
Decide what to change:
- Colors? → `tailwind.config.ts`
- Text? → Scene components
- Images? → `public/images/`
- Animations? → Scene components

### Step 2: Make Changes
Edit the appropriate files

### Step 3: Test
- Check on desktop
- Test on mobile (DevTools)
- Scroll through entire page
- Check browser console

### Step 4: Commit
```bash
git add .
git commit -m "Description of changes"
```

---

## 📱 Testing Checklist

Before deploying:

- [ ] Desktop view (Chrome, Firefox, Safari)
- [ ] Mobile view (iOS Safari, Chrome Mobile)
- [ ] Tablet view
- [ ] All scenes scroll smoothly
- [ ] No console errors
- [ ] Images load correctly
- [ ] Hover effects work
- [ ] Text readable
- [ ] Buttons clickable
- [ ] Animations smooth

---

## 🆘 Getting Help

### Check These First

1. **Console Errors**: Open DevTools (F12)
2. **Documentation**: README.md or CUSTOMIZATION_GUIDE.md
3. **Other Scenes**: Copy patterns from working scenes

### Common Questions

**Q: How do I add more products?**
A: Edit the `products` array in `Scene3HorizontalFlow.tsx`

**Q: How do I change font sizes?**
A: Update Tailwind classes or `tailwind.config.ts`

**Q: How do I disable an animation?**
A: Comment out the GSAP tween/timeline

**Q: Can I reorder scenes?**
A: Yes, change order in `page.tsx`

---

## 💡 Pro Tips

### Tip 1: Use DevTools Markers

Enable GSAP markers for debugging:

In `lib/gsap-config.ts`:
```typescript
markers: true  // Shows triggers visually
```

### Tip 2: Test Performance

Chrome DevTools → Performance tab → Record while scrolling

Look for:
- Long tasks (>50ms)
- Frame drops
- Layout shifts

### Tip 3: Hot Reload Tricks

Most changes update instantly. For font/config changes:
```bash
# Touch a file to force reload
touch src/app/page.tsx
```

### Tip 4: Learn by Example

Best way to learn:
1. Find a working scene
2. Copy its pattern
3. Modify for your needs

---

## 🎯 First Week Checklist

### Day 1
- [ ] Run the project successfully
- [ ] Scroll through all scenes
- [ ] Read VISUAL_FLOW_GUIDE.md
- [ ] Understand component structure

### Day 2-3
- [ ] Make small text changes
- [ ] Replace one image
- [ ] Adjust one color
- [ ] Test on mobile

### Day 4-5
- [ ] Modify an animation timing
- [ ] Add a new product card
- [ ] Customize CTA text
- [ ] Run build locally

### Week 2
- [ ] Comfortable editing any scene
- [ ] Can add new scenes
- [ ] Understand GSAP patterns
- [ ] Can debug common issues

---

## 📖 Essential Reading Order

For new team members:

1. **This File** (Quick Start)
2. **VISUAL_FLOW_GUIDE.md** (Understand the experience)
3. **README.md** (Full documentation)
4. **CUSTOMIZATION_GUIDE.md** (How to modify)
5. **Code Files** (Learn by reading code)

---

## 🎉 You're Ready!

You now have everything needed to work on this project.

**Remember:**
- Start small
- Test frequently
- Use DevTools
- Read error messages
- Ask questions when stuck

**Happy coding!** 💻✨

---

## Quick Reference

### Most Used Files
```
src/app/page.tsx              # Main entry
src/components/scenes/*       # Scene components
tailwind.config.ts            # Colors & theme
src/lib/gsap-config.ts        # Animation settings
```

### Most Used Commands
```bash
npm run dev      # Development
npm run build    # Production build
npm start        # Run production build
```

### Key Shortcuts
```
F12              # Open DevTools
Cmd+Shift+R      # Hard refresh
Cmd+Option+I     # Open Inspector
```

---

Keep this guide handy for quick reference!
