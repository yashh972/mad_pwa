# GitHub Pages Deployment Guide

## Step-by-Step Deployment Instructions

### Phase 1: Local Setup & Git Initialization

1. **Open Terminal/PowerShell in your project**
   ```bash
   cd "c:\practical exam"
   ```

2. **Install npm dependencies**
   ```bash
   npm install
   ```

3. **Initialize Git repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Ecommerce PWA setup"
   ```

### Phase 2: Create GitHub Repository

1. Go to [GitHub](https://github.com/new)
2. Create a new repository:
   - Name: `ecommerce-pwa` (or your choice)
   - Description: "Ecommerce Progressive Web App"
   - Make it **Public** (required for free GitHub Pages)
   - Do NOT initialize with README/license

3. After creation, you'll see instructions. Run these in your terminal:
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/ecommerce-pwa.git
   git push -u origin main
   ```

### Phase 3: Update Configuration

1. **Update package.json homepage field**
   
   Open `package.json` and find the `"homepage"` line.
   
   Change this:
   ```json
   "homepage": "https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPO_NAME"
   ```
   
   Example:
   ```json
   "homepage": "https://johndoe.github.io/ecommerce-pwa"
   ```

2. **Verify deploy script exists in package.json**
   
   Make sure this line is present:
   ```json
   "deploy": "gh-pages -d build"
   ```

### Phase 4: Build & Deploy

1. **Build production version**
   ```bash
   npm run build
   ```
   
   This creates a `build/` folder with optimized files.

2. **Deploy to GitHub Pages**
   ```bash
   npm run deploy
   ```
   
   This command:
   - Takes everything from the `build/` folder
   - Pushes it to the `gh-pages` branch
   - GitHub automatically serves it

3. **Check deployment status**
   - Go to your GitHub repository
   - Click "Settings" → "Pages"
   - You should see: "Your site is live at: https://YOUR_USERNAME.github.io/YOUR_REPO_NAME"

### Phase 5: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** (top right)
3. Scroll to **Pages** section
4. Source should show: **Deploy from a branch**
5. Select branch: **gh-pages**
6. Save

### Phase 6: Verify Your Site

1. Visit: `https://YOUR_USERNAME.github.io/ecommerce-pwa`
2. You should see the EShop PWA loading
3. Test functionality:
   - Browse products
   - Add items to cart
   - Check service worker registration in DevTools

## Testing Service Worker on GitHub Pages

1. Open your deployed site in Chrome
2. Press **F12** to open DevTools
3. Go to **Application** tab
4. Click **Service Workers**
5. You should see your service worker registered
6. Check the **Offline** checkbox
7. Reload the page - it should still work!

## Updating Your Site

Every time you make changes:

1. **Commit changes to git**
   ```bash
   git add .
   git commit -m "Update: describe your changes"
   git push
   ```

2. **Rebuild and redeploy**
   ```bash
   npm run build
   npm run deploy
   ```

3. **Changes appear automatically** at your live URL

## Troubleshooting

### Issue: "Cannot find module 'zustand'"
**Solution:** Run `npm install`

### Issue: Site shows 404
**Solution:** 
- Verify `homepage` in package.json is correct
- Check GitHub Pages settings point to gh-pages branch
- Wait 5 minutes for deployment to complete

### Issue: Styles are broken
**Solution:** Check that `homepage` path matches deployment URL exactly

### Issue: Service Worker not registering
**Solution:** 
- GitHub Pages requires HTTPS (automatic)
- Clear browser cache
- Check DevTools console for errors

### Issue: "gh-pages not found"
**Solution:** Run `npm install --save-dev gh-pages`

## Advanced: Custom Domain

To use your own domain (optional):

1. Purchase domain from provider (GoDaddy, Namecheap, etc.)
2. In your GitHub repo → Settings → Pages
3. Add custom domain
4. Create CNAME file in `public/` folder with your domain name
5. Follow your domain provider's DNS instructions

## Continuous Deployment (Optional)

Create `.github/workflows/deploy.yml` to auto-deploy on push:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./build
```

## Important Notes

1. **GitHub Pages is free** but repository must be public
2. **HTTPS is automatic** - your site will have SSL certificate
3. **Unlimited bandwidth** - no worries about traffic
4. **Static site only** - no server-side code (backend calls must go to external APIs)
5. **Custom domain** - can be added but not required

## Your Live Ecommerce PWA

Once deployed, your app will:

✅ Load from GitHub Pages  
✅ Work offline with Service Worker  
✅ Be installable on mobile/desktop  
✅ Sync data with localStorage  
✅ Show in app stores (if you want)

## Next: Make It Your Own

1. Add your logo/favicon
2. Customize colors and branding
3. Add real product data
4. Integrate payment processor
5. Set up backend API
6. Add analytics

Congratulations! Your PWA is live! 🎉
