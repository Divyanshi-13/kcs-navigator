# KCS Navigator - Deployment Guide

This guide provides step-by-step instructions for deploying the KCS Navigator application to Vercel or other hosting platforms.

## Prerequisites

- Git installed
- GitHub account (for automated deployments)
- Node.js 18+ (already installed)

---

## Option 1: Deploy to Vercel (Recommended)

Vercel provides the best experience for Vite/React applications with automatic deployments and preview URLs.

### Step 1: Create GitHub Repository

1. **Create a new repository on GitHub**:
   - Go to [github.com/new](https://github.com/new)
   - Repository name: `kcs-navigator`
   - Description: "AI-Powered KCS Article Recommendations for OpenShift"
   - Choose Public or Private
   - **Do NOT** initialize with README (we already have one)
   - Click "Create repository"

2. **Push your code to GitHub**:
   ```bash
   cd /root/kcs-navigator
   git remote add origin https://github.com/YOUR-USERNAME/kcs-navigator.git
   git push -u origin main
   ```

### Step 2: Deploy to Vercel

1. **Go to Vercel**:
   - Visit [vercel.com](https://vercel.com)
   - Sign up or log in with your GitHub account

2. **Import Project**:
   - Click "Add New..." → "Project"
   - Select "Import Git Repository"
   - Find and select your `kcs-navigator` repository
   - Click "Import"

3. **Configure Project**:
   - **Framework Preset**: Vite (auto-detected)
   - **Root Directory**: `./` (default)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `dist` (default)
   - **Install Command**: `npm install` (default)
   - **Node.js Version**: 20.x (default)

4. **Deploy**:
   - Click "Deploy"
   - Wait 2-3 minutes for deployment
   - Vercel will provide a live URL: `https://kcs-navigator-xxxxx.vercel.app`

### Step 3: Configure Custom Domain (Optional)

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

### Automatic Deployments

- Every push to `main` branch triggers a production deployment
- Pull requests create preview deployments
- Rollback to previous deployments anytime

---

## Option 2: Deploy to Netlify

### Step 1: Build the Application

```bash
cd /root/kcs-navigator
npm run build
```

### Step 2: Deploy

#### Via Netlify Drop (Simplest)

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag and drop the `dist` folder
3. Get instant live URL

#### Via Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod --dir=dist
```

#### Via GitHub (Automated)

1. Push code to GitHub (same as Vercel Step 1)
2. Go to [app.netlify.com](https://app.netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Choose GitHub and select your repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

---

## Option 3: Deploy to GitHub Pages

### Step 1: Update vite.config.ts

Add base URL for GitHub Pages:

```typescript
export default defineConfig({
  plugins: [react()],
  base: '/kcs-navigator/', // Replace with your repo name
})
```

### Step 2: Add GitHub Pages Deploy Script

Add to `package.json`:

```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

### Step 3: Install gh-pages

```bash
npm install -D gh-pages
```

### Step 4: Deploy

```bash
npm run deploy
```

### Step 5: Configure GitHub Pages

1. Go to repository settings
2. Pages → Source → `gh-pages` branch
3. Save

Access at: `https://YOUR-USERNAME.github.io/kcs-navigator`

---

## Option 4: Deploy to Railway

1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Select `kcs-navigator` repository
4. Railway auto-detects Vite configuration
5. Deploy
6. Get live URL from Railway dashboard

---

## Environment Variables

**No environment variables required!** This application uses mock data and simulated AI analysis with no external API dependencies.

---

## Post-Deployment Checklist

- [ ] Application loads successfully
- [ ] Home page displays correctly
- [ ] Navigate to all pages (Home, Analyze Case, Article Library, Analytics)
- [ ] Test case analysis with sample cases
- [ ] Search and filter articles
- [ ] View article previews
- [ ] Check responsive design on mobile
- [ ] Verify dark mode toggle works
- [ ] Test all navigation links

---

## Deployment Verification

After deployment, test these URLs:

```
https://your-app-url.com/
https://your-app-url.com/analyze
https://your-app-url.com/library
https://your-app-url.com/analytics
```

All routes should work without 404 errors (SPA routing handled correctly).

---

## Troubleshooting

### Build Fails on Deployment Platform

**Issue**: Build command fails  
**Solution**: Ensure Node.js version is 18 or higher in platform settings

### 404 Errors on Page Refresh

**Issue**: Direct URL access shows 404  
**Solution**: Configure SPA fallback:

**Vercel**: Auto-configured (vercel.json not needed)

**Netlify**: Create `netlify.toml`:
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

**GitHub Pages**: Use HashRouter instead of BrowserRouter in App.tsx

### Slow Initial Load

**Issue**: Large bundle size  
**Solutions**:
- Implement code splitting
- Lazy load route components
- Optimize images
- Enable compression

---

## Monitoring

### Vercel Analytics (Built-in)

- Page views
- Performance metrics
- Web Vitals
- Geographic distribution

### External Options

- Google Analytics
- Plausible Analytics
- Umami Analytics

---

## Continuous Deployment

With GitHub integration:

1. Make changes locally
2. Commit: `git commit -m "Update feature"`
3. Push: `git push origin main`
4. Automatic deployment triggers
5. Preview URL available within 2-3 minutes

---

## Rollback

### Vercel

1. Go to project deployments
2. Find previous working deployment
3. Click "..." → "Promote to Production"

### Netlify

1. Go to Deploys tab
2. Find previous deploy
3. Click "Publish deploy"

---

## Cost

All recommended platforms offer generous free tiers:

- **Vercel**: Free for personal projects, unlimited bandwidth
- **Netlify**: 100GB bandwidth/month free
- **GitHub Pages**: Free for public repositories
- **Railway**: $5/month starter plan

---

## Next Steps After Deployment

1. Share live URL with stakeholders
2. Gather user feedback
3. Monitor analytics
4. Plan feature enhancements
5. Consider adding:
   - Real AI/LLM integration
   - Backend API
   - Database for persistent storage
   - User authentication
   - Admin panel

---

## Support

For deployment issues:
- Check platform status pages
- Review build logs
- Consult platform documentation
- Check GitHub Issues for known problems

---

**Congratulations!** 🎉 Your KCS Navigator is now live!
