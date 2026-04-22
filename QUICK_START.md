# Quick Start Guide

## Installation (First Time)

```bash
# Navigate to project
cd "c:\practical exam"

# Install all dependencies
npm install

# Start development server
npm start
```

The app will open at `http://localhost:3000`

## Development

### Available Commands

| Command | Purpose |
|---------|---------|
| `npm start` | Start dev server (http://localhost:3000) |
| `npm run build` | Create production build |
| `npm test` | Run tests |
| `npm run deploy` | Deploy to GitHub Pages |

### Development Workflow

1. **Make changes** to components in `src/`
2. **Browser auto-reloads** (hot reload)
3. **Check DevTools** for errors (F12)
4. **Test locally** before deploying

## Project Layout

```
src/
├── App.jsx              # Main component
├── index.css            # Global styles
├── components/          # React components
│   ├── Header.jsx
│   ├── ProductList.jsx
│   ├── ProductCard.jsx
│   └── Cart.jsx
├── store/
│   └── store.js         # State management
└── styles/              # Component CSS
    ├── App.css
    ├── Header.css
    ├── ProductList.css
    ├── ProductCard.css
    └── Cart.css
```

## Making Changes

### Add a New Product

Edit `src/store/store.js`:

```javascript
export const useProductStore = create((set) => ({
  products: [
    // ... existing products ...
    { 
      id: 7, 
      name: 'New Product', 
      price: 299, 
      image: 'https://via.placeholder.com/300?text=NewProduct',
      category: 'electronics' 
    },
  ],
}));
```

### Change Brand Colors

All colors use `#667eea` and `#764ba2`. Search for these in `src/styles/*.css` and change them.

### Modify Product Categories

Edit categories array in `src/components/ProductList.jsx`:

```javascript
const categories = ['all', 'electronics', 'accessories', 'new-category'];
```

Then add products with that category.

## Deployment Steps

### First Time Setup

1. **Create GitHub account** at github.com
2. **Create new repository**
3. **Update package.json homepage**
4. **Initialize Git:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_REPO_URL
   git push -u origin main
   ```

### Deploy

```bash
# Build optimized version
npm run build

# Deploy to GitHub Pages
npm run deploy

# Your site will be live in ~5 minutes
```

## Testing Service Worker

### Test Offline Support

1. Run `npm start`
2. Open DevTools (F12)
3. Go to **Application** tab
4. Click **Service Workers**
5. Check **Offline** checkbox
6. Reload page
7. App should still work!

### Test on Mobile

1. Build and deploy
2. Scan QR code or visit URL on phone
3. Press share menu
4. Select "Add to Home Screen"
5. App will be installed!

## Troubleshooting

### Issue: npm command not found
**Solution:** Install Node.js from nodejs.org

### Issue: React files not found
**Solution:** Make sure you're in the correct directory:
```bash
cd "c:\practical exam"
```

### Issue: Port 3000 already in use
**Solution:** Kill the process or use different port:
```bash
npm start -- --port 3001
```

### Issue: styles not loading
**Solution:** Check CSS file paths are correct in imports

### Issue: Service Worker not registering
**Solution:** Must use `npm run build` and serve from public folder

## Testing Checklist

Before deploying to GitHub Pages, verify:

- [ ] `npm start` launches without errors
- [ ] All pages load correctly
- [ ] Add to cart works
- [ ] Cart shows correct total
- [ ] Login/logout works
- [ ] Responsive on mobile (DevTools)
- [ ] Service worker registers (DevTools → Application)

## Next Steps

1. ✅ Install dependencies
2. ✅ Test locally
3. ✅ Create GitHub repository
4. ✅ Deploy with `npm run deploy`
5. Install on mobile
6. Add real products/API
7. Integrate payment processor
8. Set up backend

## Common Tasks

### Update Product Images

Change the image URL in `src/store/store.js`:

```javascript
image: 'https://your-image-url.com/image.jpg'
```

### Add New Feature

1. Create component in `src/components/`
2. Create CSS in `src/styles/`
3. Import in `src/App.jsx`
4. Use in render

### Test Production Build

```bash
npm run build
npm install -g serve
serve -s build
```

Visit `http://localhost:3000` to test optimized build.

## Performance Tips

1. **Image Optimization** - Use smaller, compressed images
2. **Avoid Large Bundles** - Code split components
3. **Cache Assets** - Service worker handles this
4. **Minify Code** - `npm run build` does this
5. **Lazy Load** - Load components on demand

## Security Notes

- Keep `npm` packages updated: `npm update`
- Don't expose API keys in code
- Use environment variables for secrets
- Validate all user input

## Resources

- [React Docs](https://react.dev)
- [Zustand Docs](https://github.com/pmndrs/zustand)
- [PWA Guide](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
- [GitHub Pages](https://pages.github.com)

Ready to start? Run: `npm install && npm start` 🚀
