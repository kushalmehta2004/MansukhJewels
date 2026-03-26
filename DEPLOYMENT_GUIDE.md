# Deployment Guide

## 🚀 Deploying to Production

### Option 1: Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

#### Steps:

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
vercel
```

4. **Production Deployment**
```bash
vercel --prod
```

#### Automatic Deployments

Connect your GitHub repository for automatic deployments:
1. Push code to GitHub
2. Connect repo in Vercel dashboard
3. Every push triggers automatic deployment

---

### Option 2: Netlify

#### Steps:

1. **Build the Project**
```bash
npm run build
```

2. **Drag & Drop**
- Go to netlify.com/drop
- Drag the `.next` folder
- Or connect Git repository

3. **Configure Build Settings**
```
Build command: npm run build
Publish directory: .next
```

---

### Option 3: Other Hosting Providers

#### Static Export

For static hosting (GitHub Pages, etc.):

1. **Update `next.config.mjs`**
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

2. **Build**
```bash
npm run build
```

3. **Deploy `out` folder**
Upload contents of `out` folder to your hosting provider.

---

## 📦 Building for Production

### 1. Optimize Images

Convert images to WebP format:
```bash
# Using ImageMagick
convert input.jpg -quality 80 output.webp
```

### 2. Analyze Bundle Size

```bash
npm install -D @next/bundle-analyzer
```

Add to `next.config.mjs`:
```javascript
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer({});
```

Run analysis:
```bash
ANALYZE=true npm run build
```

### 3. Performance Checklist

Before deploying:

- ✅ All images optimized (WebP + fallbacks)
- ✅ No console errors in browser
- ✅ Lighthouse score 90+
- ✅ Smooth scroll performance tested
- ✅ Mobile responsive checked
- ✅ All animations working correctly
- ✅ Fonts loading properly
- ✅ No unused dependencies

---

## 🔧 Environment Variables

If you need environment variables:

1. **Create `.env.local`**
```
NEXT_PUBLIC_API_URL=your-api-url
OTHER_VARIABLE=value
```

2. **Add to Vercel/Netlify**
Go to project settings → Environment Variables

---

## 🌐 Custom Domain

### Vercel
1. Go to project settings
2. Click "Domains"
3. Add your domain
4. Update DNS records

### Netlify
1. Go to site settings
2. Click "Domain management"
3. Add custom domain
4. Configure DNS

---

## 📊 Post-Deployment

### Monitoring

1. **Set up Analytics**
   - Google Analytics
   - Vercel Analytics
   - Plausible (privacy-focused)

2. **Performance Monitoring**
   - Use Chrome User Experience Report
   - Monitor Core Web Vitals
   - Track Lighthouse scores

3. **Error Tracking**
   - Sentry
   - LogRocket
   - Bugsnag

---

## 🔒 Security Best Practices

### Headers

Add security headers in `next.config.mjs`:

```javascript
async headers() {
  return [
    {
      source: '/(.*)',
      headers: [
        {
          key: 'X-DNS-Prefetch-Control',
          value: 'on'
        },
        {
          key: 'Strict-Transport-Security',
          value: 'max-age=63072000; includeSubDomains; preload'
        },
        {
          key: 'X-XSS-Protection',
          value: '1; mode=block'
        },
        {
          key: 'X-Frame-Options',
          value: 'SAMEORIGIN'
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff'
        },
        {
          key: 'Referrer-Policy',
          value: 'strict-origin-when-cross-origin'
        }
      ]
    }
  ];
}
```

---

## ⚡ CDN Configuration

### Enable CDN for Assets

Most hosting providers automatically serve assets via CDN.

For custom CDN:

1. **Add CDN URL to environment**
```
NEXT_PUBLIC_CDN_URL=https://cdn.yourdomain.com
```

2. **Update image paths**
```tsx
const cdnUrl = process.env.NEXT_PUBLIC_CDN_URL;
<Image src={`${cdnUrl}/images/hero.jpg`} ... />
```

---

## 🔄 Continuous Integration

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Test
        run: npm test
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

---

## 📱 Mobile Testing

### Before Deployment

Test on real devices:

1. **iOS Safari**
   - iPhone (various sizes)
   - iPad

2. **Android**
   - Chrome Mobile
   - Samsung Internet
   - Firefox Mobile

3. **Tools**
   - BrowserStack
   - LambdaTest
   - Chrome DevTools Device Mode

---

## 🎯 Performance Targets

Aim for these metrics:

### Desktop
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Total Blocking Time: < 200ms
- Cumulative Layout Shift: < 0.1
- Lighthouse: 90+

### Mobile
- First Contentful Paint: < 2.5s
- Time to Interactive: < 5s
- Total Blocking Time: < 300ms
- Cumulative Layout Shift: < 0.1
- Lighthouse: 85+

---

## 🐛 Troubleshooting

### Build Fails

**Issue**: TypeScript errors during build
```bash
npm run build
```

**Solution**: Fix TypeScript errors or temporarily disable strict mode:
```javascript
// next.config.mjs
module.exports = {
  typescript: {
    ignoreBuildErrors: true,
  },
}
```

### Images Not Loading

**Issue**: 404 errors for images

**Solution**: 
1. Check images are in `public/images/`
2. Verify paths start with `/`
3. For static export, set `images.unoptimized: true`

### Animations Not Working

**Issue**: GSAP animations don't trigger

**Solution**:
1. Check ScrollTrigger registration
2. Verify refs are assigned correctly
3. Ensure contexts are not reverted prematurely

---

## 📈 SEO Optimization

### Meta Tags

Already configured in `layout.tsx`:
- Title tag
- Description
- Open Graph tags

### Add More SEO

```tsx
// In page.tsx
export const metadata = {
  title: 'Mansukh Jewels | Luxury Diamond Jewelry',
  description: 'Timeless diamond elegance...',
  openGraph: {
    title: 'Mansukh Jewels',
    description: '...',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mansukh Jewels',
    description: '...',
  },
};
```

---

## 🎉 Launch Checklist

Before going live:

- [ ] All content finalized
- [ ] Images optimized and uploaded
- [ ] Colors customized to brand
- [ ] Text content reviewed
- [ ] Links working correctly
- [ ] Forms tested (if any)
- [ ] Analytics installed
- [ ] Error tracking setup
- [ ] Mobile tested on real devices
- [ ] Performance targets met
- [ ] SEO metadata complete
- [ ] SSL certificate active
- [ ] Custom domain configured
- [ ] Backup strategy in place

---

## 🆘 Support Resources

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [GSAP Docs](https://greensock.com/docs/)
- [Vercel Deployment](https://vercel.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

### Communities
- Next.js Discord
- GSAP Forums
- Stack Overflow
- Reddit r/webdev

---

## 💡 Pro Tips

1. **Use Preview Deployments**
   Vercel creates unique URLs for each commit

2. **Enable Analytics**
   Track real user metrics from day one

3. **Set Up Alerts**
   Get notified of downtime or errors

4. **Regular Updates**
   Keep dependencies updated monthly

5. **Monitor Performance**
   Check Core Web Vitals weekly

---

**Ready to Deploy!** 🚀

Your immersive luxury landing page is production-ready. Follow this guide to deploy and share your creation with the world!
