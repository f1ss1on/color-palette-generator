# 🚀 Deployment Guide

Deploy your Vue 3 Color Palette Generator to popular hosting platforms with these step-by-step guides.

## 🌐 Vercel (Recommended - Free)

### Automatic Deployment via GitHub

1. **Push to GitHub** (follow GITHUB_SETUP.md instructions)
2. **Visit [vercel.com](https://vercel.com)** and sign in with GitHub
3. **Import Repository**:
   - Click "New Project"
   - Import your `color-palette-generator` repository
   - Click "Deploy"
4. **Done!** Your app will be live in ~2 minutes

### Manual Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Y
# - Which scope? [your-username]
# - Link to existing project? N
# - Project name: color-palette-generator
# - Directory: ./
# - Override settings? N
```

## 🟢 Netlify (Alternative - Free)

### Via GitHub

1. **Push to GitHub** first
2. **Visit [netlify.com](https://netlify.com)** and sign in
3. **New Site from Git**:
   - Connect to GitHub
   - Select your repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

### Drag & Drop

```bash
# Build the project
npm run build

# Drag the 'dist' folder to Netlify's deploy interface
```

## 📦 GitHub Pages

1. **Push to GitHub** first
2. **Enable Actions**:
   - Go to repository Settings → Pages
   - Source: "GitHub Actions"
3. **Create workflow file**:

```bash
# Create .github/workflows/deploy.yml
mkdir -p .github/workflows
```

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Build
      run: npm run build
    
    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist
```

## ☁️ Other Platforms

### Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login and initialize
firebase login
firebase init hosting

# Build and deploy
npm run build
firebase deploy
```

### Surge.sh

```bash
# Install Surge
npm install -g surge

# Build and deploy
npm run build
cd dist
surge
```

## 🔧 Environment Variables

If you add environment variables later:

### Vercel
- Go to Project Settings → Environment Variables
- Add: `VITE_API_KEY=your_value`

### Netlify  
- Go to Site Settings → Environment Variables
- Add: `VITE_API_KEY=your_value`

### GitHub Pages
- Use repository secrets in workflow

## 🎯 Domain Setup

### Custom Domain (Optional)

1. **Buy a domain** (Namecheap, GoDaddy, etc.)
2. **Configure DNS**:
   - For Vercel: Add CNAME record pointing to `vercel.app`
   - For Netlify: Add CNAME record pointing to `netlify.app`
3. **Add domain in platform settings**

### Subdomain Examples
- `palette.yourdomain.com`
- `colors.yourdomain.com`
- `generator.yourdomain.com`

## 📊 Performance Tips

### Before Deployment
```bash
# Analyze bundle size
npm run build
npx vite-bundle-analyzer dist

# Check performance
npm run preview
# Use Lighthouse in DevTools
```

### Optimization
- Images: Use WebP format
- Code splitting: Lazy load components
- CDN: Use for static assets
- Caching: Set proper headers

## 🎉 Post-Deployment

1. **Test thoroughly** on the live site
2. **Update README** with live demo link
3. **Share on social media** 
4. **Submit to showcases**:
   - [Vue.js Examples](https://vuejsexamples.com)
   - [Made with Vue.js](https://madewithvuejs.com)
   - [Product Hunt](https://producthunt.com)

## 🆘 Troubleshooting

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Routing Issues (SPA)
Add to `public/_redirects` (Netlify) or `vercel.json`:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

### Environment Variables Not Working
- Ensure they start with `VITE_`
- Restart development server after adding
- Check platform-specific documentation

---

Your Vue 3 Color Palette Generator is ready to go live! 🌟