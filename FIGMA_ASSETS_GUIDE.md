# Figma Assets Integration Guide

## Overview

This guide explains how to integrate Figma design assets into the KisanMithra platform. The codebase currently uses placeholder images that should be replaced with final Figma exports.

## Asset Locations

### Homepage Assets

**Hero Section** (`client/src/pages/HomePage.jsx` or `HomePageNew.jsx`)
- Hero background image
- Recommended dimensions: 1920x1080px
- Format: WebP with JPG fallback
- Location: `client/public/assets/hero-bg.webp`

**How It Works Section**
- Step icons (3-5 icons)
- Dimensions: 128x128px each
- Format: SVG or PNG
- Location: `client/public/assets/icons/step-*.svg`

**Features Section**
- Feature card images/icons
- Dimensions: 256x256px each
- Format: SVG or PNG
- Location: `client/public/assets/features/*.svg`

**Testimonials Section**
- User profile photos
- Dimensions: 200x200px (circular)
- Format: WebP with JPG fallback
- Location: `client/public/assets/testimonials/*.webp`

**Farmer Stories Section**
- Farmer profile photos
- Dimensions: 400x400px
- Format: WebP with JPG fallback
- Location: `client/public/assets/farmers/*.webp`

### About Page Assets

**Team Member Photos** (`client/src/pages/AboutPage.jsx`)
- Dimensions: 300x300px (circular)
- Format: WebP with JPG fallback
- Location: `client/public/assets/team/*.webp`
- Current placeholders: `member1.png`, `member2.png`, `member3.png`, `member4.png`

**Impact Visualizations**
- Charts and infographics
- Dimensions: Variable (responsive)
- Format: SVG preferred
- Location: `client/public/assets/impact/*.svg`

### Product Assets

**Product Images** (Various product pages)
- Dimensions: 800x800px (square)
- Format: WebP with JPG fallback
- Multiple images per product (gallery)
- Location: Uploaded by farmers, stored in backend

**Category Icons**
- Dimensions: 64x64px
- Format: SVG
- Location: `client/public/assets/categories/*.svg`

### Farmer Profile Assets

**Farm Photos**
- Dimensions: 1200x800px (landscape)
- Format: WebP with JPG fallback
- Location: Uploaded by farmers

**Certification Badges**
- Dimensions: 128x128px
- Format: SVG or PNG
- Location: `client/public/assets/certifications/*.svg`

## Asset Naming Convention

Use kebab-case for all asset filenames:
- ✅ `hero-background.webp`
- ✅ `step-1-icon.svg`
- ✅ `farmer-john-doe.webp`
- ❌ `HeroBackground.webp`
- ❌ `Step 1 Icon.svg`

## Image Optimization Guidelines

### WebP Format
- Use WebP for all photos and complex images
- Always provide JPG fallback for browser compatibility
- Target file size: < 200KB for hero images, < 50KB for thumbnails

### SVG Format
- Use SVG for icons, logos, and simple graphics
- Optimize SVGs using SVGO or similar tools
- Remove unnecessary metadata and comments

### Responsive Images
Provide multiple sizes for responsive design:
```html
<img 
  srcset="
    image-small.webp 480w,
    image-medium.webp 768w,
    image-large.webp 1200w
  "
  sizes="(max-width: 768px) 100vw, 50vw"
  src="image-large.webp"
  alt="Description"
/>
```

## Replacement Process

### Step 1: Export from Figma
1. Open Figma design file
2. Select the asset/frame to export
3. Choose appropriate format (WebP, SVG, or PNG)
4. Export at correct dimensions (see above)

### Step 2: Optimize Assets
1. **For WebP/JPG**: Use tools like Squoosh or ImageOptim
2. **For SVG**: Use SVGO or SVGOMG
3. **For PNG**: Use TinyPNG or similar

### Step 3: Place in Project
1. Copy optimized assets to appropriate folder in `client/public/assets/`
2. Follow naming convention (kebab-case)
3. Maintain folder structure as outlined above

### Step 4: Update Code References
Search for placeholder references and replace:

```javascript
// Before
import { placeholder } from "../assets";
<img src={placeholder} alt="Product" />

// After
<img src="/assets/products/organic-tomatoes.webp" alt="Organic Tomatoes" />
```

### Step 5: Test
1. Check all pages where assets were replaced
2. Verify images load correctly
3. Test on different screen sizes
4. Check browser compatibility (WebP fallback)

## Code Comments for Asset Locations

Throughout the codebase, you'll find comments like:
```javascript
// FIGMA ASSET: Replace with hero background image
// Dimensions: 1920x1080px, Format: WebP
```

Search for "FIGMA ASSET" to find all locations requiring asset replacement.

## Asset Checklist

### Homepage
- [ ] Hero background image
- [ ] How It Works step icons (3-5)
- [ ] Features section images/icons
- [ ] Testimonial profile photos (3+)
- [ ] Farmer story photos (2-3)

### About Page
- [ ] Team member photos (4+)
- [ ] Impact visualization graphics
- [ ] Mission/Vision section images

### Product Pages
- [ ] Category icons
- [ ] Placeholder product images (if needed)

### Farmer Profiles
- [ ] Certification badge icons
- [ ] Farming practice icons

### UI Components
- [ ] Logo (multiple sizes)
- [ ] Favicon
- [ ] Loading spinner/animation
- [ ] Empty state illustrations

## Performance Targets

After asset integration, aim for:
- **Largest Contentful Paint (LCP)**: < 2.5s
- **First Input Delay (FID)**: < 100ms
- **Cumulative Layout Shift (CLS)**: < 0.1

Use Lighthouse to measure and optimize.

## Browser Compatibility

Ensure fallbacks for:
- WebP → JPG/PNG
- SVG → PNG (for very old browsers)

Example with fallback:
```html
<picture>
  <source srcset="image.webp" type="image/webp">
  <img src="image.jpg" alt="Description">
</picture>
```

## Questions?

If you encounter issues during asset integration:
1. Check file paths are correct
2. Verify file formats match specifications
3. Ensure dimensions are appropriate
4. Test on multiple browsers and devices

## Final Notes

- All placeholder images should be replaced before production deployment
- Keep original Figma files accessible for future updates
- Document any custom asset requirements not covered in this guide
- Maintain consistent visual style across all assets
