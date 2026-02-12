# Sree Sai TV Showroom - E-Commerce Web Application

A fully functional e-commerce web application for electronics and home appliances retail.

## Features

### ✅ Fully Functional Features:
1. **Product Catalog**
   - 24 products across 8 categories
   - Real product images (SVG)
   - Product ratings and reviews
   - Price, discount, and badge displays

2. **Shopping Cart**
   - Add/remove products
   - Quantity adjustment
   - Real-time price calculation
   - Free shipping on orders above ₹10,000
   - Persistent storage (localStorage)
   - Checkout simulation

3. **Wishlist**
   - Save favorite products
   - Add to cart from wishlist
   - Persistent storage

4. **Search & Filter**
   - Search by product name, brand, category
   - Filter by category (8 categories)
   - Real-time results

5. **Product Details**
   - Full product information modal
   - Add to cart/wishlist from details
   - Product descriptions

6. **User Interface**
   - Responsive design (mobile, tablet, desktop)
   - Smooth animations and transitions
   - Toast notifications
   - Modal windows
   - Sticky header

7. **Navigation**
   - Category-based navigation
   - Smooth scrolling
   - Active state indicators

## Installation & Deployment

### Option 1: Direct Browser Use (Simplest)
1. Open `index.html` in any modern web browser
2. The app works completely offline - no server needed!

### Option 2: Local HTTP Server (Recommended for Testing)

**Using Python:**
```bash
# Python 3
cd showroom-app
python -m http.server 8000
```
Then open: http://localhost:8000

**Using Node.js:**
```bash
# Install http-server globally
npm install -g http-server

# Run server
cd showroom-app
http-server -p 8000
```
Then open: http://localhost:8000

### Option 3: Deploy to GitHub Pages (FREE Hosting)

1. Create a GitHub account at https://github.com
2. Create a new repository named `sree-sai-showroom`
3. Upload all files (index.html, app.js)
4. Go to Settings → Pages
5. Select branch: main
6. Your site will be live at: `https://yourusername.github.io/sree-sai-showroom`

### Option 4: Deploy to Netlify (FREE & Fast)

1. Go to https://netlify.com and sign up
2. Drag and drop the `showroom-app` folder
3. Instant deployment!
4. Get a custom URL like: `https://sree-sai-showroom.netlify.app`

### Option 5: Deploy to Vercel (FREE)

1. Go to https://vercel.com and sign up
2. Click "Add New Project"
3. Upload the folder
4. Instant deployment!

## File Structure

```
showroom-app/
├── index.html          # Main HTML file
├── app.js              # JavaScript with all functionality
└── README.md           # This file
```

## Usage Guide

### For Customers:
1. **Browse Products**: Click categories or use search
2. **View Details**: Click on any product card
3. **Add to Cart**: Click "Add to Cart" button
4. **Manage Cart**: Click cart icon to view/edit
5. **Wishlist**: Click heart icon on products
6. **Checkout**: Review cart and click "Proceed to Checkout"

### For Admins/Developers:
- All products are in `app.js` in the `productsData` array
- To add products: Add new objects to the array
- To modify categories: Edit the `categories` array
- Cart & wishlist use localStorage (persists across sessions)

## Customization

### Add New Products:
Edit `app.js` and add to `productsData`:
```javascript
{
    id: 25,
    name: "Your Product Name",
    brand: "Brand Name",
    category: "Category",
    price: 10000,
    originalPrice: 15000,
    discount: 33,
    rating: 5,
    reviews: 100,
    badge: "New",  // optional
    image: "tv",   // tv, phone, laptop, washer, fridge, ac, audio, camera, smart, accessory
    description: "Product description here"
}
```

### Change Colors:
Edit CSS variables in `index.html`:
```css
:root {
    --primary: #FF3B30;      /* Main brand color */
    --secondary: #0A0E27;    /* Dark color */
    --accent: #FFD60A;       /* Accent color */
}
```

## Browser Support

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## Data Persistence

- Cart items are saved in browser localStorage
- Wishlist items are saved in browser localStorage
- Data persists across page refreshes
- Clearing browser data will reset cart & wishlist

## No Backend Required!

This is a **100% client-side application**. Everything runs in the browser:
- No server needed
- No database required
- No API calls
- Works completely offline

## Future Enhancements (Optional)

To make this production-ready, you could add:
1. Backend server (Node.js/Express)
2. Database (MongoDB/PostgreSQL)
3. User authentication
4. Payment gateway integration
5. Order management system
6. Admin panel
7. Email notifications
8. Product reviews system

## Support

For questions or issues:
- Email: info@sreesaitv.com
- Phone: +91 1234567890

## License

© 2025 Sree Sai TV Showroom. All rights reserved.
