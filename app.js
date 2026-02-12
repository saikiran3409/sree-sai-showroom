// Products Database
const productsData = [
    // Televisions
    {
        id: 1,
        name: "65\" 4K QLED Smart TV",
        brand: "Samsung",
        category: "Televisions",
        price: 89999,
        originalPrice: 129999,
        discount: 30,
        rating: 5,
        reviews: 248,
        badge: "Best Seller",
        image: "tv",
        description: "Experience stunning picture quality with 4K QLED technology. Features smart TV capabilities, HDR support, and immersive audio for the ultimate entertainment experience."
    },
    {
        id: 2,
        name: "55\" OLED 4K Smart TV",
        brand: "LG",
        category: "Televisions",
        price: 119990,
        originalPrice: 159990,
        discount: 25,
        rating: 5,
        reviews: 189,
        badge: "Premium",
        image: "tv",
        description: "Perfect blacks and infinite contrast with OLED technology. Includes AI-powered picture enhancement and webOS smart platform."
    },
    {
        id: 3,
        name: "43\" Full HD Smart TV",
        brand: "Sony",
        category: "Televisions",
        price: 42990,
        originalPrice: 59990,
        discount: 28,
        rating: 4,
        reviews: 156,
        image: "tv",
        description: "Vibrant Full HD display with smart features and built-in streaming apps. Perfect for medium-sized rooms."
    },
    
    // Mobile Phones
    {
        id: 4,
        name: "iPhone 15 Pro Max 256GB",
        brand: "Apple",
        category: "Mobile Phones",
        price: 149900,
        originalPrice: 159900,
        discount: 6,
        rating: 5,
        reviews: 512,
        badge: "New",
        image: "phone",
        description: "The most advanced iPhone ever with A17 Pro chip, titanium design, and ProMotion display. Features advanced camera system with 5x optical zoom."
    },
    {
        id: 5,
        name: "Galaxy S24 Ultra 512GB",
        brand: "Samsung",
        category: "Mobile Phones",
        price: 134999,
        originalPrice: 149999,
        discount: 10,
        rating: 5,
        reviews: 428,
        badge: "Hot Deal",
        image: "phone",
        description: "Ultimate Galaxy experience with S Pen, 200MP camera, and AI-powered features. Includes 5G connectivity and all-day battery life."
    },
    {
        id: 6,
        name: "OnePlus 12 256GB",
        brand: "OnePlus",
        category: "Mobile Phones",
        price: 64999,
        originalPrice: 69999,
        discount: 7,
        rating: 4,
        reviews: 285,
        image: "phone",
        description: "Flagship performance with Snapdragon 8 Gen 3. Features 120Hz AMOLED display and ultra-fast 100W charging."
    },
    
    // Laptops
    {
        id: 7,
        name: "XPS 15 Laptop i7 16GB 512GB",
        brand: "Dell",
        category: "Laptops",
        price: 124990,
        originalPrice: 149990,
        discount: 17,
        rating: 5,
        reviews: 189,
        image: "laptop",
        description: "Premium laptop with stunning InfinityEdge display. Intel Core i7, 16GB RAM, and dedicated graphics for creators and professionals."
    },
    {
        id: 8,
        name: "MacBook Pro 14\" M3 Pro",
        brand: "Apple",
        category: "Laptops",
        price: 199900,
        originalPrice: 219900,
        discount: 9,
        rating: 5,
        reviews: 324,
        badge: "Premium",
        image: "laptop",
        description: "Revolutionary M3 Pro chip delivers exceptional performance. Liquid Retina XDR display and up to 18 hours battery life."
    },
    {
        id: 9,
        name: "ThinkPad X1 Carbon Gen 11",
        brand: "Lenovo",
        category: "Laptops",
        price: 139990,
        originalPrice: 169990,
        discount: 18,
        rating: 5,
        reviews: 167,
        image: "laptop",
        description: "Business-class ultrabook with carbon fiber construction. Features enterprise security and all-day battery."
    },
    
    // Home Appliances
    {
        id: 10,
        name: "7.5kg Fully Automatic Washing Machine",
        brand: "LG",
        category: "Home Appliances",
        price: 22990,
        originalPrice: 32990,
        discount: 30,
        rating: 4,
        reviews: 156,
        badge: "Hot Deal",
        image: "washer",
        description: "Efficient washing with AI Direct Drive technology. Features TurboWash and Steam technology for deep cleaning."
    },
    {
        id: 11,
        name: "260L Frost Free Refrigerator",
        brand: "Samsung",
        category: "Home Appliances",
        price: 28990,
        originalPrice: 38990,
        discount: 26,
        rating: 4,
        reviews: 203,
        image: "fridge",
        description: "Spacious refrigerator with digital inverter technology. Features convertible modes and deodorizer."
    },
    {
        id: 12,
        name: "1.5 Ton 5 Star Split AC",
        brand: "Daikin",
        category: "Home Appliances",
        price: 42990,
        originalPrice: 54990,
        discount: 22,
        rating: 5,
        reviews: 142,
        image: "ac",
        description: "Energy-efficient air conditioner with copper condenser. Features PM 2.5 filter and eco mode."
    },
    
    // Audio
    {
        id: 13,
        name: "AirPods Pro 2nd Gen",
        brand: "Apple",
        category: "Audio",
        price: 24900,
        originalPrice: 26900,
        discount: 7,
        rating: 5,
        reviews: 892,
        badge: "Best Seller",
        image: "audio",
        description: "Premium noise cancellation with Adaptive Audio. Features spatial audio and up to 6 hours listening time."
    },
    {
        id: 14,
        name: "WH-1000XM5 Headphones",
        brand: "Sony",
        category: "Audio",
        price: 29990,
        originalPrice: 34990,
        discount: 14,
        rating: 5,
        reviews: 567,
        image: "audio",
        description: "Industry-leading noise cancellation with premium sound quality. Ultra-comfortable design for all-day wear."
    },
    {
        id: 15,
        name: "Soundbar with Subwoofer",
        brand: "Samsung",
        category: "Audio",
        price: 34990,
        originalPrice: 44990,
        discount: 22,
        rating: 4,
        reviews: 234,
        image: "audio",
        description: "Immersive home theater sound with wireless subwoofer. Dolby Atmos support and seamless TV integration."
    },
    
    // Cameras
    {
        id: 16,
        name: "EOS R6 Mark II Mirrorless",
        brand: "Canon",
        category: "Cameras",
        price: 229990,
        originalPrice: 259990,
        discount: 12,
        rating: 5,
        reviews: 89,
        badge: "Premium",
        image: "camera",
        description: "Professional full-frame mirrorless camera. 24.2MP sensor with 40fps continuous shooting and 6K video."
    },
    {
        id: 17,
        name: "Alpha 7 IV Full Frame",
        brand: "Sony",
        category: "Cameras",
        price: 239990,
        originalPrice: 269990,
        discount: 11,
        rating: 5,
        reviews: 124,
        image: "camera",
        description: "Versatile hybrid camera for photos and videos. 33MP sensor with advanced autofocus and 4K 60fps."
    },
    {
        id: 18,
        name: "GoPro HERO 12 Black",
        brand: "GoPro",
        category: "Cameras",
        price: 44990,
        originalPrice: 49990,
        discount: 10,
        rating: 5,
        reviews: 345,
        image: "camera",
        description: "Ultimate action camera with 5.3K video. Features HyperSmooth 6.0 stabilization and waterproof design."
    },
    
    // Smart Home
    {
        id: 19,
        name: "Echo Dot 5th Gen",
        brand: "Amazon",
        category: "Smart Home",
        price: 4999,
        originalPrice: 5999,
        discount: 17,
        rating: 4,
        reviews: 1234,
        badge: "Best Seller",
        image: "smart",
        description: "Compact smart speaker with Alexa. Control smart home devices, play music, and get information hands-free."
    },
    {
        id: 20,
        name: "Nest Thermostat",
        brand: "Google",
        category: "Smart Home",
        price: 14990,
        originalPrice: 17990,
        discount: 17,
        rating: 4,
        reviews: 456,
        image: "smart",
        description: "Smart thermostat that learns your schedule. Save energy and control temperature from anywhere."
    },
    {
        id: 21,
        name: "Smart Video Doorbell",
        brand: "Ring",
        category: "Smart Home",
        price: 12990,
        originalPrice: 15990,
        discount: 19,
        rating: 4,
        reviews: 678,
        image: "smart",
        description: "See and speak to visitors from anywhere. Features 1080p HD video and motion detection."
    },
    
    // Accessories
    {
        id: 22,
        name: "Magic Keyboard for iPad",
        brand: "Apple",
        category: "Accessories",
        price: 29900,
        originalPrice: 32900,
        discount: 9,
        rating: 5,
        reviews: 234,
        image: "accessory",
        description: "Premium keyboard with trackpad for iPad. Features floating design and backlit keys."
    },
    {
        id: 23,
        name: "Portable SSD 2TB",
        brand: "Samsung",
        category: "Accessories",
        price: 16990,
        originalPrice: 21990,
        discount: 23,
        rating: 5,
        reviews: 567,
        image: "accessory",
        description: "Ultra-fast portable storage with USB 3.2 Gen 2. Compact and durable for on-the-go professionals."
    },
    {
        id: 24,
        name: "Wireless Charging Pad",
        brand: "Belkin",
        category: "Accessories",
        price: 3999,
        originalPrice: 4999,
        discount: 20,
        rating: 4,
        reviews: 890,
        image: "accessory",
        description: "Fast wireless charging for compatible devices. Sleek design with LED indicator."
    }
];

// Categories
const categories = [
    { name: "Televisions", icon: "📺", count: 3 },
    { name: "Mobile Phones", icon: "📱", count: 3 },
    { name: "Laptops", icon: "💻", count: 3 },
    { name: "Home Appliances", icon: "🏠", count: 3 },
    { name: "Audio", icon: "🎧", count: 3 },
    { name: "Cameras", icon: "📷", count: 3 },
    { name: "Smart Home", icon: "🏡", count: 3 },
    { name: "Accessories", icon: "⚡", count: 3 }
];

// App State
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let currentFilter = 'All Products';
let currentProducts = productsData;

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    renderCategories();
    renderNavigation();
    renderProducts(productsData);
    updateCartCount();
    updateWishlistCount();
    
    // Search on Enter key
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

// Render Categories
function renderCategories() {
    const grid = document.getElementById('categoriesGrid');
    grid.innerHTML = categories.map(cat => `
        <div class="category-card" onclick="filterByCategory('${cat.name}')">
            <span class="category-icon">${cat.icon}</span>
            <div class="category-name">${cat.name}</div>
            <div class="category-count">${productsData.filter(p => p.category === cat.name).length}+ Products</div>
        </div>
    `).join('');
}

// Render Navigation
function renderNavigation() {
    const nav = document.getElementById('navContent');
    const allLink = `<a href="#productsSection" class="nav-link ${currentFilter === 'All Products' ? 'active' : ''}" onclick="filterByCategory('All Products')">All Products</a>`;
    const categoryLinks = categories.map(cat => 
        `<a href="#productsSection" class="nav-link ${currentFilter === cat.name ? 'active' : ''}" onclick="filterByCategory('${cat.name}')">${cat.name}</a>`
    ).join('');
    nav.innerHTML = allLink + categoryLinks;
}

// Filter by Category
function filterByCategory(category) {
    currentFilter = category;
    const title = document.getElementById('productsSectionTitle');
    
    if (category === 'All Products') {
        currentProducts = productsData;
        title.textContent = 'Featured Products';
    } else {
        currentProducts = productsData.filter(p => p.category === category);
        title.textContent = category;
    }
    
    renderProducts(currentProducts);
    renderNavigation();
    
    // Scroll to products
    document.getElementById('productsSection').scrollIntoView({ behavior: 'smooth' });
}

// Search Products
function performSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (!query) {
        showToast('Please enter a search term');
        return;
    }
    
    const results = productsData.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
    );
    
    if (results.length === 0) {
        showToast('No products found for "' + query + '"');
        return;
    }
    
    currentProducts = results;
    currentFilter = 'Search Results';
    document.getElementById('productsSectionTitle').textContent = `Search Results for "${query}"`;
    renderProducts(currentProducts);
    renderNavigation();
    document.getElementById('productsSection').scrollIntoView({ behavior: 'smooth' });
}

// Render Products
function renderProducts(products) {
    const grid = document.getElementById('productsGrid');
    
    if (products.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 60px; color: var(--text-light);">No products found in this category.</p>';
        return;
    }
    
    grid.innerHTML = products.map(product => {
        const isInWishlist = wishlist.some(item => item.id === product.id);
        const stars = '⭐'.repeat(product.rating);
        
        return `
            <div class="product-card">
                <div class="product-image" onclick="openProductDetail(${product.id})">
                    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                    <button class="wishlist-btn ${isInWishlist ? 'active' : ''}" onclick="event.stopPropagation(); toggleWishlist(${product.id})">
                        ${isInWishlist ? '❤️' : '🤍'}
                    </button>
                    ${generateProductImage(product.image)}
                </div>
                <div class="product-info">
                    <div class="product-brand">${product.brand}</div>
                    <div class="product-name" onclick="openProductDetail(${product.id})">${product.name}</div>
                    <div class="product-rating">
                        <span class="stars">${stars}</span>
                        <span class="rating-count">(${product.reviews})</span>
                    </div>
                    <div class="product-price">
                        <span class="current-price">₹${product.price.toLocaleString('en-IN')}</span>
                        <span class="original-price">₹${product.originalPrice.toLocaleString('en-IN')}</span>
                        <span class="discount">${product.discount}% OFF</span>
                    </div>
                    <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        `;
    }).join('');
}

// Generate Product Image SVG
function generateProductImage(type) {
    const images = {
        tv: `<svg viewBox="0 0 200 150" width="200" height="150">
            <rect x="20" y="30" width="160" height="90" rx="5" fill="#1D1D1F"/>
            <rect x="25" y="35" width="150" height="70" fill="#0A0E27"/>
            <rect x="80" y="110" width="40" height="5" rx="2" fill="#1D1D1F"/>
        </svg>`,
        phone: `<svg viewBox="0 0 200 150" width="120" height="150">
            <rect x="50" y="20" width="100" height="120" rx="10" fill="#1D1D1F"/>
            <rect x="55" y="25" width="90" height="105" rx="8" fill="#0A0E27"/>
            <circle cx="100" cy="135" r="3" fill="#FF3B30"/>
        </svg>`,
        laptop: `<svg viewBox="0 0 200 150" width="180" height="130">
            <rect x="30" y="40" width="140" height="80" rx="5" fill="#1D1D1F"/>
            <rect x="35" y="45" width="130" height="60" fill="#0A0E27"/>
            <circle cx="100" cy="75" r="10" fill="#FF3B30"/>
            <rect x="90" y="105" width="20" height="3" rx="1" fill="#1D1D1F"/>
        </svg>`,
        washer: `<svg viewBox="0 0 200 150" width="140" height="140">
            <rect x="40" y="20" width="120" height="120" rx="10" fill="#1D1D1F"/>
            <circle cx="100" cy="80" r="40" fill="#0A0E27"/>
            <circle cx="100" cy="80" r="30" fill="#F5F5F7"/>
            <rect x="60" y="30" width="30" height="8" rx="2" fill="#0A0E27"/>
            <circle cx="130" cy="34" r="4" fill="#FF3B30"/>
        </svg>`,
        fridge: `<svg viewBox="0 0 200 150" width="120" height="150">
            <rect x="50" y="10" width="100" height="130" rx="8" fill="#1D1D1F"/>
            <line x1="50" y1="70" x2="150" y2="70" stroke="#0A0E27" stroke-width="2"/>
            <rect x="60" y="30" width="4" height="20" rx="2" fill="#F5F5F7"/>
            <rect x="60" y="90" width="4" height="30" rx="2" fill="#F5F5F7"/>
        </svg>`,
        ac: `<svg viewBox="0 0 200 150" width="160" height="100">
            <rect x="30" y="40" width="140" height="60" rx="8" fill="#1D1D1F"/>
            <rect x="40" y="50" width="120" height="40" rx="4" fill="#0A0E27"/>
            <line x1="60" y1="95" x2="60" y2="105" stroke="#F5F5F7" stroke-width="2"/>
            <line x1="100" y1="95" x2="100" y2="105" stroke="#F5F5F7" stroke-width="2"/>
            <line x1="140" y1="95" x2="140" y2="105" stroke="#F5F5F7" stroke-width="2"/>
        </svg>`,
        audio: `<svg viewBox="0 0 200 150" width="140" height="140">
            <circle cx="100" cy="75" r="60" fill="#F5F5F7"/>
            <circle cx="100" cy="75" r="50" fill="#1D1D1F"/>
            <circle cx="100" cy="75" r="30" fill="#0A0E27"/>
            <circle cx="100" cy="75" r="15" fill="#FF3B30"/>
        </svg>`,
        camera: `<svg viewBox="0 0 200 150" width="160" height="120">
            <rect x="40" y="50" width="120" height="70" rx="8" fill="#1D1D1F"/>
            <circle cx="100" cy="85" r="25" fill="#0A0E27"/>
            <circle cx="100" cy="85" r="15" fill="#F5F5F7"/>
            <rect x="130" y="40" width="20" height="10" rx="3" fill="#1D1D1F"/>
            <circle cx="140" cy="65" r="3" fill="#FF3B30"/>
        </svg>`,
        smart: `<svg viewBox="0 0 200 150" width="120" height="120">
            <circle cx="100" cy="75" r="50" fill="#1D1D1F"/>
            <circle cx="100" cy="75" r="40" fill="#0A0E27"/>
            <circle cx="100" cy="60" r="8" fill="#FF3B30"/>
            <circle cx="85" cy="80" r="6" fill="#FFD60A"/>
            <circle cx="115" cy="80" r="6" fill="#FFD60A"/>
            <circle cx="100" cy="95" r="6" fill="#FFD60A"/>
        </svg>`,
        accessory: `<svg viewBox="0 0 200 150" width="140" height="100">
            <rect x="40" y="50" width="120" height="60" rx="10" fill="#1D1D1F"/>
            <rect x="50" y="60" width="100" height="40" rx="6" fill="#0A0E27"/>
            <circle cx="100" cy="80" r="12" fill="#FF3B30"/>
            <line x1="75" y1="55" x2="125" y2="55" stroke="#FFD60A" stroke-width="2"/>
        </svg>`
    };
    
    return images[type] || images.accessory;
}

// Cart Functions
function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartCount();
    showToast('✓ Added to cart!', 'success');
    
    // Visual feedback on button
    const button = event.target;
    const originalText = button.textContent;
    button.textContent = '✓ Added!';
    button.classList.add('added');
    
    setTimeout(() => {
        button.textContent = originalText;
        button.classList.remove('added');
    }, 1500);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCart();
    showToast('Item removed from cart');
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            renderCart();
        }
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const countElement = document.getElementById('cartCount');
    
    if (count > 0) {
        countElement.textContent = count;
        countElement.style.display = 'flex';
    } else {
        countElement.style.display = 'none';
    }
}

function openCart() {
    renderCart();
    document.getElementById('cartModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    document.getElementById('cartModal').classList.remove('active');
    document.body.style.overflow = '';
}

function renderCart() {
    const container = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <h3>Your cart is empty</h3>
                <p>Add some products to get started!</p>
                <button class="hero-btn" onclick="closeCart()">Continue Shopping</button>
            </div>
        `;
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 10000 ? 0 : 500;
    const total = subtotal + shipping;
    
    container.innerHTML = `
        ${cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    ${generateProductImage(item.image)}
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-brand">${item.brand}</div>
                    <h3>${item.name}</h3>
                    <div class="quantity-control">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <div class="cart-item-actions">
                    <div class="cart-item-price">₹${(item.price * item.quantity).toLocaleString('en-IN')}</div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        `).join('')}
        
        <div class="cart-summary">
            <div class="summary-row">
                <span>Subtotal:</span>
                <span>₹${subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div class="summary-row">
                <span>Shipping:</span>
                <span>${shipping === 0 ? 'FREE' : '₹' + shipping.toLocaleString('en-IN')}</span>
            </div>
            <div class="summary-row total">
                <span>Total:</span>
                <span>₹${total.toLocaleString('en-IN')}</span>
            </div>
            <button class="checkout-btn" onclick="checkout()">Proceed to Checkout</button>
        </div>
    `;
}

function checkout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = total > 10000 ? 0 : 500;
    const finalTotal = total + shipping;
    
    // Simulate checkout
    showToast('Processing your order of ₹' + finalTotal.toLocaleString('en-IN') + '...', 'success');
    
    setTimeout(() => {
        showToast('Order placed successfully! 🎉', 'success');
        cart = [];
        saveCart();
        updateCartCount();
        closeCart();
    }, 2000);
}

// Wishlist Functions
function toggleWishlist(productId) {
    const product = productsData.find(p => p.id === productId);
    const existingIndex = wishlist.findIndex(item => item.id === productId);
    
    if (existingIndex >= 0) {
        wishlist.splice(existingIndex, 1);
        showToast('Removed from wishlist');
    } else {
        wishlist.push(product);
        showToast('❤️ Added to wishlist!', 'success');
    }
    
    saveWishlist();
    updateWishlistCount();
    renderProducts(currentProducts); // Refresh to update heart icons
}

function removeFromWishlist(productId) {
    wishlist = wishlist.filter(item => item.id !== productId);
    saveWishlist();
    updateWishlistCount();
    renderWishlist();
    showToast('Item removed from wishlist');
}

function saveWishlist() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function updateWishlistCount() {
    const count = wishlist.length;
    const countElement = document.getElementById('wishlistCount');
    
    if (count > 0) {
        countElement.textContent = count;
        countElement.style.display = 'flex';
    } else {
        countElement.style.display = 'none';
    }
}

function openWishlist() {
    renderWishlist();
    document.getElementById('wishlistModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeWishlist() {
    document.getElementById('wishlistModal').classList.remove('active');
    document.body.style.overflow = '';
}

function renderWishlist() {
    const container = document.getElementById('wishlistItems');
    
    if (wishlist.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">❤️</div>
                <h3>Your wishlist is empty</h3>
                <p>Save your favorite products here!</p>
                <button class="hero-btn" onclick="closeWishlist()">Continue Shopping</button>
            </div>
        `;
        return;
    }
    
    container.innerHTML = wishlist.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                ${generateProductImage(item.image)}
            </div>
            <div class="cart-item-info">
                <div class="cart-item-brand">${item.brand}</div>
                <h3>${item.name}</h3>
                <div class="product-price">
                    <span class="current-price">₹${item.price.toLocaleString('en-IN')}</span>
                    <span class="discount">${item.discount}% OFF</span>
                </div>
            </div>
            <div class="cart-item-actions">
                <button class="add-to-cart" onclick="addToCart(${item.id}); removeFromWishlist(${item.id})">Add to Cart</button>
                <button class="remove-btn" onclick="removeFromWishlist(${item.id})">Remove</button>
            </div>
        </div>
    `).join('');
}

// Product Detail Modal
function openProductDetail(productId) {
    const product = productsData.find(p => p.id === productId);
    const stars = '⭐'.repeat(product.rating);
    const isInWishlist = wishlist.some(item => item.id === product.id);
    
    const detailHtml = `
        <div class="detail-image">
            ${generateProductImage(product.image)}
        </div>
        <div class="detail-info">
            <div class="detail-brand">${product.brand}</div>
            <h2>${product.name}</h2>
            <div class="detail-rating">
                <span class="stars">${stars}</span>
                <span class="rating-count">(${product.reviews} reviews)</span>
            </div>
            <div class="detail-price">
                <span class="current-price">₹${product.price.toLocaleString('en-IN')}</span>
                <span class="original-price">₹${product.originalPrice.toLocaleString('en-IN')}</span>
                <span class="discount">${product.discount}% OFF</span>
            </div>
            <p class="detail-description">${product.description}</p>
            <div class="detail-actions">
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                <button class="wishlist-btn ${isInWishlist ? 'active' : ''}" style="width: auto; position: static; padding: 0 24px; border-radius: 12px; font-size: 16px;" onclick="toggleWishlist(${product.id})">
                    ${isInWishlist ? '❤️ In Wishlist' : '🤍 Add to Wishlist'}
                </button>
            </div>
        </div>
    `;
    
    document.getElementById('productDetail').innerHTML = detailHtml;
    document.getElementById('productModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProductDetail() {
    document.getElementById('productModal').classList.remove('active');
    document.body.style.overflow = '';
}

// Utility Functions
function scrollToProducts() {
    document.getElementById('productsSection').scrollIntoView({ behavior: 'smooth' });
}

function showToast(message, type = '') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    toast.className = 'toast show ' + type;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function showContactInfo() {
    showToast('📞 Contact: +91 1234567890 | 📧 Email: info@sreesaitv.com', 'success');
}

function showStoreLocator() {
    showToast('📍 Main Store: 123 Main Street, Your City', 'success');
}

function showTrackOrder() {
    showToast('Track your order feature coming soon!');
}

// Close modals on outside click
window.onclick = function(event) {
    const cartModal = document.getElementById('cartModal');
    const productModal = document.getElementById('productModal');
    const wishlistModal = document.getElementById('wishlistModal');
    
    if (event.target === cartModal) {
        closeCart();
    }
    if (event.target === productModal) {
        closeProductDetail();
    }
    if (event.target === wishlistModal) {
        closeWishlist();
    }
}
