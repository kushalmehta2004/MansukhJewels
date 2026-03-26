# Troubleshooting Common Errors

## ✅ Fixed: Hydration Mismatch Error

### Error: `Failed to execute 'removeChild' on 'Node': The node to be removed is not a child of this node.`

**Cause:**
This is a hydration mismatch error that occurs when:
- Server-rendered HTML doesn't match client-rendered HTML
- Conditional rendering during initial page load
- GSAP animations manipulating DOM before React finishes mounting
- Loader component trying to remove itself

**Solution Applied:**
Added `isMounted` state check in `page.tsx`:

```tsx
const [isMounted, setIsMounted] = useState(false);

useEffect(() => {
  setIsMounted(true);
}, []);

// Prevent hydration mismatch
if (!isMounted) {
  return null;
}
```

This ensures the component only renders after client-side mounting is complete.

---

## 🔧 Other Common Issues & Solutions

### 1. GSAP Context Not Cleaning Up

**Error:** Multiple animations firing or memory leaks

**Solution:**
```tsx
useEffect(() => {
  const ctx = gsap.context(() => {
    // animations
  }, scope);
  
  return () => ctx.revert(); // Always clean up!
}, []);
```

---

### 2. ScrollTrigger Not Working

**Error:** Animations don't trigger

**Check:**
- Element has a ref assigned
- ScrollTrigger is registered: `gsap.registerPlugin(ScrollTrigger)`
- Trigger element exists in DOM
- Start/end values are correct

**Debug:**
```tsx
scrollTrigger: {
  markers: true, // Shows triggers visually
  // ... other config
}
```

---

### 3. Images Not Loading

**Error:** 404 or broken images

**Solutions:**
- Check image exists in `public/images/`
- Path starts with `/` (e.g., `/images/hero.jpg`)
- For placeholders, ensure mapping in `image-placeholders.ts`
- Use `unoptimized={true}` for data URI placeholders

---

### 4. Lenis Smooth Scroll Not Working

**Error:** Scroll feels normal or janky

**Check:**
- Lenis initialized in `<SmoothScroll>` wrapper
- No other scroll libraries conflicting
- CSS has `html.lenis { height: auto; }`
- RAF loop is running

**Fix:**
```tsx
function raf(time: number) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);
```

---

### 5. Tailwind Classes Not Applying

**Error:** Styles not showing

**Solutions:**
- Check `tailwind.config.ts` includes your paths
- Restart dev server after config changes
- Clear `.next` cache: `rm -rf .next`
- Check class name spelling

---

### 6. Fonts Not Loading

**Error:** Default fonts showing instead

**Check:**
- Font imported correctly in `layout.tsx`
- Font variable applied in CSS
- Google Fonts URL accessible (if using web fonts)

**Fix:**
```tsx
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

// Apply in layout
<body className={`${playfair.variable} ${inter.variable}`}>
```

---

### 7. Component Flickering on Load

**Error:** Content jumps or flickers initially

**Solutions:**
- Add initial opacity: 0 and animate in
- Use CSS to hide until mounted
- Implement skeleton loaders
- Add loading state

**Example:**
```tsx
const [loaded, setLoaded] = useState(false);

useEffect(() => {
  setLoaded(true);
}, []);

return <div style={{ opacity: loaded ? 1 : 0 }}>Content</div>;
```

---

### 8. Horizontal Scroll Section Stuck

**Error:** Can't scroll past pinned section

**Check:**
- End value is long enough (`+=${width * count}`)
- Pin spacing is correct
- No overflow: hidden on parent
- Z-index not blocking interaction

**Fix:**
```tsx
end: `+=${products.length * window.innerWidth}`,
scrub: 1, // Add some delay for smoothness
```

---

### 9. Parallax Not Smooth

**Error:** Layers stutter or lag

**Solutions:**
- Add `will-change: transform` to animated elements
- Use GPU-accelerated properties only (transform, opacity)
- Reduce number of parallax layers
- Ensure scrub value is set (e.g., `scrub: true`)

---

### 10. Mobile Performance Issues

**Error:** Animations lag on mobile

**Optimizations:**
- Reduce animation complexity on mobile
- Shorter scroll distances
- Fewer simultaneous tweens
- Use `mql.matches` to detect mobile and adjust

**Example:**
```tsx
const isMobile = window.innerWidth < 768;

gsap.to(element, {
  scale: isMobile ? 1.05 : 1.2,
  duration: isMobile ? 0.5 : 1,
});
```

---

## 🐛 Debug Mode Tools

### Enable GSAP Markers
```tsx
scrollTrigger: {
  markers: true,
  // ... rest of config
}
```

Shows start/end points and trigger lines in browser.

### Check Console
Open DevTools console (F12) for:
- React hydration warnings
- GSAP errors
- Image loading failures
- JavaScript errors

### Performance Tab
Chrome DevTools → Performance → Record while scrolling

Look for:
- Long tasks (red/yellow bars)
- Frame rate drops
- Layout thrashing

### React DevTools
Install React DevTools extension to:
- Inspect component tree
- Check props/state
- Profile re-renders

---

## 🆘 Still Having Issues?

### Quick Fixes Checklist

1. **Clear Cache**
```bash
rm -rf .next
npm run dev
```

2. **Check Dependencies**
```bash
npm install
```

3. **Restart Dev Server**
```bash
# Stop (Ctrl+C)
npm run dev
```

4. **Check File Paths**
- All imports use correct paths
- Case-sensitive on some systems
- Use `@/` alias for `src/`

5. **Browser Hard Refresh**
```
Windows/Linux: Ctrl + Shift + R
Mac: Cmd + Shift + R
```

---

## 📊 Error Patterns

### Development Errors (Normal)
- `Fast Refresh` messages
- Re-compilation notices
- TypeScript type warnings

### Production Errors (Fix These)
- Hydration mismatches
- Missing images
- GSAP context errors
- Memory leaks

---

## 💡 Prevention Tips

1. **Always use `'use client'`** for components with hooks/GSAP
2. **Clean up GSAP contexts** in useEffect return
3. **Use refs properly** - check if exists before manipulating
4. **Test on multiple browsers** during development
5. **Monitor console** for warnings during development
6. **Add error boundaries** for graceful failures

---

## 🔍 Understanding Next.js Errors

### "Hydration failed because..."
Server HTML ≠ Client HTML

**Fix:** Use `useEffect` or `isMounted` checks

### "Text content does not match..."
Dynamic content rendered differently on server/client

**Fix:** Wrap in client component or use conditional rendering

### "Maximum update depth exceeded"
Infinite render loop

**Fix:** Check useEffect dependencies, avoid state updates in render

---

## 🎯 When to Ask for Help

Include in your question:
- Full error message
- What you were trying to do
- Code snippet causing issue
- Browser/console errors
- What you've already tried

---

**Remember:** Most errors are solvable! Start with the console, check the docs, and test incrementally. 🚀
