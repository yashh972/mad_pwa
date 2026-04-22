# 📋 Deployment Checklist for GitHub Pages

## Pre-Deployment Checklist ✅

### Local Testing
- [ ] Run `npm install` - all dependencies installed
- [ ] Run `npm start` - app launches without errors
- [ ] Open http://localhost:3000 - app loads correctly
- [ ] Test all pages (Home, Products, Cart)
- [ ] Add product to cart - works correctly
- [ ] View cart - totals are correct
- [ ] Test login/logout - authentication works
- [ ] Open DevTools (F12) - no console errors
- [ ] Check network tab - images load correctly
- [ ] Test responsive design (F12 → Toggle device toolbar)
- [ ] Verify on mobile size (375px)
- [ ] Verify on tablet size (768px)
- [ ] Verify on desktop size (1920px)

### Service Worker Testing
- [ ] Open DevTools → Application tab
- [ ] Check "Service Workers" section
- [ ] Service Worker is registered ✓
- [ ] Check offline mode
  - [ ] Check "Offline" checkbox
  - [ ] Reload page
  - [ ] App still works offline
- [ ] Check "Cache Storage"
  - [ ] Cache is created
  - [ ] Static assets are cached
- [ ] Check "Local Storage"
  - [ ] Cart data persists
  - [ ] User data persists

### Code Quality
- [ ] No `console.log()` statements (optional)
- [ ] No broken links
- [ ] All images load correctly
- [ ] All CSS classes are used
- [ ] No unused imports
- [ ] Component names are capitalized
- [ ] Files are properly organized

### PWA Manifest
- [ ] `public/manifest.json` exists
- [ ] App name is set
- [ ] Icons are referenced
- [ ] Start URL is "/"
- [ ] Display is "standalone"
- [ ] Theme color is set

---

## Step 1: Create GitHub Repository

**Before proceeding, you need a GitHub account!**

### Checklist

- [ ] Have GitHub account (create at github.com)
- [ ] Signed in to GitHub
- [ ] Navigate to [Create New Repo](https://github.com/new)
- [ ] Repository name: `ecommerce-pwa` (or your choice)
- [ ] Description: "Ecommerce Progressive Web App"
- [ ] Make it **Public** (required for GitHub Pages)
- [ ] Do NOT check "Initialize with README"
- [ ] Click "Create repository"

### After Creation

- [ ] Repository is created
- [ ] You see repository URL
- [ ] Copy your repository URL (looks like: https://github.com/YOUR_USERNAME/ecommerce-pwa.git)

---

## Step 2: Initialize Git Locally

### Checklist

```bash
# Open PowerShell in your project folder
cd "c:\practical exam"

# Initialize Git
git init

# Add all files
git add .

# First commit
git commit -m "Initial commit: Ecommerce PWA"

# Create main branch
git branch -M main

# Add remote (replace with YOUR URL)
git remote add origin https://github.com/YOUR_USERNAME/ecommerce-pwa.git

# Push to GitHub
git push -u origin main
```

### Verify

- [ ] Command `git init` executed
- [ ] Command `git add .` executed
- [ ] Command `git commit` executed
- [ ] Command `git branch -M main` executed
- [ ] Command `git remote add origin...` executed with YOUR URL
- [ ] Command `git push -u origin main` executed
- [ ] No errors in terminal
- [ ] Refresh GitHub repository page
- [ ] Your files appear on GitHub ✓

---

## Step 3: Update package.json

### Find and Update Homepage

1. Open `package.json` in editor
2. Find the line: `"homepage": "https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPO_NAME"`
3. Replace with your actual GitHub username and repo name
4. Example: `"homepage": "https://johndoe.github.io/ecommerce-pwa"`
5. Save the file

### Checklist

- [ ] Opened `package.json`
- [ ] Found `"homepage"` line
- [ ] Updated with correct GitHub username
- [ ] Updated with correct repository name
- [ ] Saved the file
- [ ] No typos in homepage URL

### Verify in Terminal

```bash
# Run this to check package.json is valid
npm ls
# Should NOT show errors
```

- [ ] Ran `npm ls` - no errors
- [ ] package.json is valid

---

## Step 4: Build Production Version

### Checklist

```bash
# In your project folder
npm run build
```

- [ ] Ran `npm run build` command
- [ ] No errors in output
- [ ] Build completed successfully
- [ ] New `build/` folder created

### Verify Build

- [ ] `build/` folder exists in project
- [ ] `build/` contains:
  - [ ] `index.html`
  - [ ] `js/` folder
  - [ ] `css/` folder
  - [ ] `manifest.json`
  - [ ] `service-worker.js`
  - [ ] `favicon.ico`
  - [ ] `logos/` folder

---

## Step 5: Deploy to GitHub Pages

### Checklist

```bash
# Deploy to GitHub Pages
npm run deploy
```

- [ ] Ran `npm run deploy` command
- [ ] No errors in output
- [ ] Deployment completed
- [ ] Terminal shows success message

### What Happens

- [ ] `build/` folder contents pushed to `gh-pages` branch
- [ ] GitHub Pages automatically serves the app
- [ ] Your app becomes live

---

## Step 6: Verify Deployment on GitHub

### Check GitHub Pages Branch

1. Go to your GitHub repository
2. Click branches icon (shows "main") near top
3. You should see both:
   - [ ] `main` branch (your source code)
   - [ ] `gh-pages` branch (deployed app)

### Checklist

- [ ] `main` branch exists
- [ ] `gh-pages` branch exists
- [ ] Clicked on `gh-pages` branch
- [ ] `build/` folder contents appear
  - [ ] `index.html` visible
  - [ ] `manifest.json` visible
  - [ ] `service-worker.js` visible

---

## Step 7: Enable GitHub Pages

### Navigate to Settings

1. Go to your GitHub repository
2. Click **Settings** (top menu, right side)
3. Find **Pages** in left sidebar
4. Look for **Build and deployment** section

### Configure Pages

- [ ] Source: **Deploy from a branch**
- [ ] Branch: **gh-pages**
- [ ] Folder: **/ (root)**
- [ ] Click **Save**

### Checklist

- [ ] Opened Settings
- [ ] Found Pages section
- [ ] Source set to "Deploy from a branch"
- [ ] Branch set to "gh-pages"
- [ ] Folder set to "/ (root)"
- [ ] Changes saved

---

## Step 8: Access Your Live App

### Get Your URL

Your app is available at:
```
https://YOUR_GITHUB_USERNAME.github.io/ecommerce-pwa
```

### Checklist

- [ ] GitHub Pages URL is shown on Settings → Pages
- [ ] Copy the URL
- [ ] Open in browser
- [ ] App loads successfully ✓
- [ ] No 404 error
- [ ] All assets load (images, CSS, JS)

### Verify App Works

Once loaded, test:

- [ ] Home page loads
- [ ] Products page accessible
- [ ] Product images show
- [ ] Add to cart works
- [ ] Cart page shows items
- [ ] No console errors (F12)
- [ ] Responsive on mobile (DevTools)

---

## Step 9: Test Service Worker on GitHub Pages

### Checklist

1. **Open your live app** (from Step 8)
2. **Open DevTools** (F12)
3. **Go to Application tab**
4. **Click Service Workers** in left sidebar
5. **Verify Service Worker is registered**
   - [ ] Status shows "active"
   - [ ] URL shows `/service-worker.js`
6. **Check Offline Support**
   - [ ] Check "Offline" checkbox
   - [ ] Reload page (or navigate)
   - [ ] App still works offline ✓
7. **Check Cache Storage**
   - [ ] Expand "Cache Storage"
   - [ ] See cache names (e.g., "eshop-v1")
   - [ ] Cached files listed
8. **Check Local Storage**
   - [ ] Add item to cart on live app
   - [ ] Go to DevTools → Local Storage
   - [ ] See "cart" data saved ✓
   - [ ] See "user" data if logged in ✓

---

## Step 10: Test Installation (Mobile)

### On Android Phone

- [ ] Visit your app URL
- [ ] Tap menu (⋮) or share button
- [ ] Look for "Install app" or "Add to Home Screen"
- [ ] Tap it
- [ ] App appears on home screen ✓
- [ ] Tap icon - app opens full-screen
- [ ] No browser URL bar visible ✓

### On iPhone/iPad

- [ ] Visit your app URL in Safari
- [ ] Tap Share button (⤴️)
- [ ] Tap "Add to Home Screen"
- [ ] Name appears (your app name)
- [ ] Tap "Add"
- [ ] App appears on home screen ✓
- [ ] Tap icon - app opens full-screen
- [ ] No Safari UI visible ✓

### Checklist

- [ ] Tested install on at least one device
- [ ] Install works without errors
- [ ] App opens full-screen
- [ ] No browser UI visible
- [ ] App name displays correctly

---

## Step 11: Ongoing Maintenance

### For Future Updates

**Checklist for every update:**

1. Make code changes locally
2. [ ] Test with `npm start`
3. [ ] Commit to Git: `git add .` → `git commit -m "message"` → `git push`
4. [ ] Build production: `npm run build`
5. [ ] Deploy: `npm run deploy`
6. [ ] Wait 2-5 minutes for GitHub to update
7. [ ] Refresh your live app in browser
8. [ ] Hard refresh (Ctrl+Shift+R) if needed
9. [ ] Verify changes appear
10. [ ] Test service worker still works

### Checklist

- [ ] Understand the update process
- [ ] Know how to commit changes
- [ ] Know how to deploy updates
- [ ] Know how to hard refresh cache

---

## Common Issues During Deployment

### Issue: Service Worker won't register

**Symptom:** DevTools shows no service worker

**Solution:**
1. Must be HTTPS (GitHub Pages is automatic)
2. Wait 5 minutes for deployment to complete
3. Hard refresh: Ctrl+Shift+R
4. Check console (F12) for errors

**Checklist:**
- [ ] Used GitHub Pages (not local)
- [ ] Waited for deployment to complete
- [ ] Tried hard refresh
- [ ] Checked console for errors

---

### Issue: Styles are broken / not loading

**Symptom:** App shows but looks wrong

**Solution:**
1. Check `homepage` in package.json is correct
2. Verify build folder has CSS files
3. Check browser console for errors

**Checklist:**
- [ ] `homepage` matches your GitHub Pages URL exactly
- [ ] Run `npm run build` again
- [ ] Run `npm run deploy` again
- [ ] Wait 5 minutes
- [ ] Hard refresh browser

---

### Issue: 404 Not Found

**Symptom:** "Page not found" error

**Solution:**
1. Verify GitHub Pages is enabled in Settings
2. Check gh-pages branch exists
3. Verify build folder was deployed

**Checklist:**
- [ ] GitHub Pages enabled in Settings
- [ ] gh-pages branch exists (check branches)
- [ ] Ran `npm run deploy` successfully
- [ ] URL is exactly: `https://username.github.io/reponame`

---

### Issue: App doesn't update after deployment

**Symptom:** Changes don't appear on live site

**Solution:**
1. Service Worker caches old version
2. Hard refresh browser (Ctrl+Shift+R)
3. Clear browser cache
4. Close all tabs and reopen

**Checklist:**
- [ ] Tried hard refresh (Ctrl+Shift+R)
- [ ] Tried in incognito/private mode
- [ ] Waited 5 minutes
- [ ] Tried different browser

---

## Final Verification Checklist ✅

### Your App is Ready When:

- [ ] Live at https://username.github.io/ecommerce-pwa
- [ ] All pages load without errors
- [ ] Products display correctly
- [ ] Shopping cart works
- [ ] Service Worker registers
- [ ] Works offline (test in DevTools)
- [ ] Data persists (cart, user)
- [ ] Responsive on mobile
- [ ] Install prompt works (mobile)
- [ ] No console errors
- [ ] Performance is good (Lighthouse)

---

## Success! 🎉

Your ecommerce PWA is now:

✅ **Live on GitHub Pages**  
✅ **Accessible from any device**  
✅ **Works offline with Service Worker**  
✅ **Installable on mobile/desktop**  
✅ **Production-ready**  

### Next Steps:

1. Share your app URL with others
2. Test install on real devices
3. Add real products
4. Integrate payment processor
5. Set up backend API
6. Add more features

**Congratulations! Your PWA is deployed!** 🚀

---

## Need Help?

Refer to these documents:
- **QUICK_START.md** - Quick reference
- **PWA_STUDY_GUIDE.md** - PWA concepts
- **GITHUB_PAGES_DEPLOYMENT.md** - Detailed deployment steps
- **README.md** - Full documentation

Happy deploying! 🎊
