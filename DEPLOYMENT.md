# Deployment Guide for English Janala

## Netlify Deployment

### Prerequisites

- GitHub repository with your code
- Netlify account

### Steps to Deploy

1. **Push your code to GitHub**

   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Connect to Netlify**

   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Choose GitHub and select your repository

3. **Build Settings**

   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: 18 (automatically set via netlify.toml)

4. **Deploy**
   - Click "Deploy site"
   - Wait for build to complete

### Important Files for Deployment

- `netlify.toml` - Netlify configuration
- `public/_redirects` - Client-side routing support
- `public/images/` - All images for the site

### Image Fix

✅ **FIXED**: Images are now properly placed in the `public/images/` directory and will work on Netlify.

### Features Included

- ✅ Light/Dark mode toggle
- ✅ Gradient backgrounds with animations
- ✅ Improved footer with better colors
- ✅ 9 cards per page in lessons (instead of 10)
- ✅ Proper navbar padding
- ✅ All images working on deployment
- ✅ Responsive design
- ✅ AOS animations
- ✅ Professional fonts (Inter, Playfair Display, Hind Siliguri)

### Theme Features

**Light Mode:**

- Clean white backgrounds
- Soft gradient overlays
- Indigo/purple color scheme

**Dark Mode:**

- Dark gray/black backgrounds
- Blue/cyan accent colors
- Improved contrast and readability

### Footer Improvements

- Beautiful gradient background
- Animated pattern overlay
- Better color contrast in both themes
- Hover effects on social links
- Gradient text for section headers
- Smooth animations and transitions
