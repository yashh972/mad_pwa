# EShop - Ecommerce PWA

A modern, fully-featured ecommerce Progressive Web App built with React, designed to work offline and be installable on any device.

## Features

✅ **Progressive Web App (PWA)**
- Installable on mobile and desktop
- Offline support with service workers
- Push notifications ready
- App-like experience

✅ **Ecommerce Features**
- Product catalog with filtering
- Shopping cart management
- Basic checkout flow
- User authentication
- Responsive design

✅ **Modern Technology Stack**
- React 19
- Zustand for state management
- Service Workers for offline support
- LocalStorage for persistence

## Project Structure

```
.
├── public/
│   ├── index.html           # Main HTML file
│   ├── manifest.json        # PWA manifest
│   ├── service-worker.js    # Service worker for offline support
│   ├── favicon.ico
│   └── logo192.png, logo512.png
├── src/
│   ├── components/          # React components
│   │   ├── Header.jsx
│   │   ├── ProductList.jsx
│   │   ├── ProductCard.jsx
│   │   └── Cart.jsx
│   ├── pages/              # Page components
│   ├── store/              # Zustand store (state management)
│   │   └── store.js
│   ├── styles/             # CSS files
│   ├── App.jsx             # Main App component
│   └── index.js            # Entry point
├── package.json
├── .gitignore
└── README.md
```

## Installation & Local Development

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Clone or navigate to the project**
   ```bash
   cd "c:\practical exam"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000`

4. **Build for production**
   ```bash
   npm run build
   ```

## Deployment to GitHub Pages

### Prerequisites
- GitHub account
- Git installed
- Repository created on GitHub

### Steps

1. **Update package.json homepage**
   ```json
   "homepage": "https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPO_NAME"
   ```

2. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Initialize git and add remote**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

4. **Deploy to GitHub Pages**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Settings → Pages
   - Set "Source" to "gh-pages" branch
   - Your site will be live at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME`

## Understanding PWA Concepts

### Service Worker
Located in `public/service-worker.js`, it:
- Caches app resources on first load
- Serves cached content when offline
- Updates cache when back online
- Implements "Cache First" strategy

### Web App Manifest
Located in `public/manifest.json`, it defines:
- App name and icon
- Display mode (standalone = app-like)
- Start URL and theme colors
- Installation prompts

### Offline Support
- Service Worker caches static assets
- App continues functioning offline
- Shopping cart data persists via localStorage
- User data persists via localStorage

## State Management with Zustand

The app uses Zustand for simple, lightweight state management:

```javascript
// Products Store - manages product data and filtering
// Cart Store - manages shopping cart with localStorage
// User Store - manages authentication state
```

All stores automatically sync to localStorage for persistence.

## Key Files Explained

| File | Purpose |
|------|---------|
| `public/service-worker.js` | Offline support, caching strategy |
| `public/manifest.json` | PWA metadata and installation |
| `src/store/store.js` | State management (Zustand) |
| `src/components/*` | UI components |
| `src/styles/*` | Component styling |
| `src/App.jsx` | Main application component |

## Features Breakdown

### Product Catalog
- Display all products in grid layout
- Filter by category
- Product cards with images and prices
- Add to cart functionality

### Shopping Cart
- View all cart items
- Adjust quantities
- Remove items
- Calculate totals
- Persistent storage

### User Authentication
- Simple email-based login
- User greeting in header
- Logout functionality
- Persistent user session

### Checkout
- User authentication required
- Order summary
- Simulated payment processing
- Ready for payment integration

## Customization Guide

### Add More Products
Edit `src/store/store.js`:
```javascript
products: [
  { id: 1, name: 'Product Name', price: 999, image: 'URL', category: 'category' },
  // Add more...
]
```

### Change App Colors
Edit CSS files in `src/styles/` - look for color values like `#667eea`

### Add Payment Integration
Modify `Cart.jsx` handleCheckout to integrate:
- Stripe
- PayPal
- Square
- Your payment provider

### Extend Functionality
- Add product details page
- Implement order history
- Add user reviews
- Integrate real product API
- Add admin dashboard

## Testing Offline Support

1. Build the app: `npm run build`
2. Install serve: `npm install -g serve`
3. Run locally: `serve -s build`
4. Open DevTools → Application → Service Workers
5. Check "Offline" checkbox
6. Browse - app should work offline!

## Performance Tips

1. **Image Optimization** - Use optimized images for faster loading
2. **Code Splitting** - React automatically code-splits components
3. **Lazy Loading** - Load components on demand
4. **Caching** - Service worker caches all static assets
5. **Minification** - Production build automatically minifies

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Service Worker not registering | Check browser console, ensure HTTPS or localhost |
| GitHub Pages not updating | Run `npm run deploy` and check gh-pages branch |
| Cart data not persisting | Check localStorage in DevTools Application tab |
| Styles not loading after deploy | Verify `homepage` in package.json matches deploy URL |

## Next Steps

1. Add real backend API integration
2. Implement secure payment processing
3. Add product search functionality
4. Build admin dashboard
5. Add analytics and monitoring
6. Optimize images and assets
7. Set up CI/CD pipeline

## Resources

- [PWA Documentation](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
- [Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Web App Manifest](https://developer.mozilla.org/en-US/docs/Web/Manifest)
- [React Documentation](https://react.dev)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [GitHub Pages Guide](https://pages.github.com)

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Support

For issues or questions, refer to:
1. Check the troubleshooting section above
2. Review PWA documentation
3. Check browser console for errors
4. Verify GitHub Pages settings
