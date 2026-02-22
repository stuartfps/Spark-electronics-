// ============================================
// Spark Electronics - Complete JavaScript
// Matches the HTML code you shared
// Includes: product data, cart, filters, modals, etc.
// ============================================

(function() {
    'use strict';
    
    // ---------- PRODUCT DATA (enriched with filter flags) ----------
    const topSellingPhones = [
        { name: "Galaxy A16 5G", storage: "128GB (Verizon)", rating: 4.4, reviews: 5341, priceUGX: 760000, model: "SM-A166UZKAWZW", new: false, is5G: true, bestseller: true },
        { name: "Galaxy A36 5G", storage: "256GB (Unlocked)", rating: 3.0, reviews: 2, priceUGX: 1800000, model: "SM-A366ULVBXAA", new: true, is5G: true, bestseller: false },
        { name: "iPhone SE (3rd gen)", storage: "128GB (All carriers)", rating: 4.7, reviews: 8230, priceUGX: 1630000, model: "MP9X3LL/A", new: false, is5G: false, bestseller: true },
        { name: "Redmi Note 13 Pro", storage: "256GB (Dual SIM)", rating: 4.5, reviews: 1240, priceUGX: 1140000, model: "MZB0H5HIN", new: true, is5G: true, bestseller: true },
        { name: "Motorola G84 5G", storage: "256GB (Unlocked)", rating: 4.3, reviews: 875, priceUGX: 1060000, model: "PAYG0025US", new: false, is5G: true, bestseller: false },
        { name: "Tecno Spark 20 Pro", storage: "256GB (Dual SIM)", rating: 4.2, reviews: 342, priceUGX: 912000, model: "TECNO-LG7n", new: true, is5G: false, bestseller: false }
    ];

    const popularPhones = [
        { name: "Samsung Galaxy S24 Ultra", storage: "512GB", rating: 4.8, reviews: 12500, priceUGX: 5200000, model: "SM-S928B", new: false, is5G: true, bestseller: true },
        { name: "iPhone 15 Pro Max", storage: "256GB", rating: 4.9, reviews: 18700, priceUGX: 5850000, model: "A3106", new: false, is5G: true, bestseller: true },
        { name: "Tecno Phantom V Fold", storage: "512GB", rating: 4.3, reviews: 540, priceUGX: 3150000, model: "PHANTOM-V", new: true, is5G: true, bestseller: false },
        { name: "Infinix GT 20 Pro", storage: "256GB", rating: 4.4, reviews: 890, priceUGX: 1250000, model: "X6871", new: false, is5G: true, bestseller: false },
        { name: "Samsung Galaxy A55 5G", storage: "128GB", rating: 4.5, reviews: 2300, priceUGX: 1450000, model: "SM-A556B", new: true, is5G: true, bestseller: true },
        { name: "iPhone 14", storage: "128GB", rating: 4.6, reviews: 5600, priceUGX: 3400000, model: "MPUF3LL/A", new: false, is5G: false, bestseller: true },
        { name: "Tecno Camon 30 Pro", storage: "256GB", rating: 4.2, reviews: 1100, priceUGX: 1050000, model: "CK8n", new: false, is5G: true, bestseller: false },
        { name: "Xiaomi 14 Ultra", storage: "512GB", rating: 4.7, reviews: 3200, priceUGX: 4650000, model: "24030PN60G", new: true, is5G: true, bestseller: true }
    ];

    const newArrivals = [
        { name: "Samsung Galaxy S26 Ultra", storage: "512GB", rating: 0, reviews: 0, priceUGX: 5500000, model: "SM-S268B", new: true, is5G: true, bestseller: false, release: "Coming Feb 2026" },
        { name: "Apple AI Glasses", storage: "N/A", rating: 0, reviews: 0, priceUGX: 3800000, model: "AIGLASS", new: true, is5G: false, bestseller: false, release: "Late 2026" },
        { name: "LG CLOiD Robot", storage: "N/A", rating: 0, reviews: 0, priceUGX: 8900000, model: "CLOiD-1", new: true, is5G: false, bestseller: false, release: "Q3 2026" },
        { name: "Clicks Communicator", storage: "128GB", rating: 0, reviews: 0, priceUGX: 1900000, model: "CLK-01", new: true, is5G: true, bestseller: false, release: "Late 2026" }
    ];

    const cheapSpeakers = [
        { name: "Oraimo Boom 2", storage: "20W, BT 5.3", rating: 4.5, reviews: 3200, priceUGX: 85000, model: "OR-SP210", new: false, is5G: false, bestseller: true },
        { name: "JBL Go 4", storage: "Waterproof, 7hrs", rating: 4.7, reviews: 5600, priceUGX: 135000, model: "JBLGO4-BLK", new: true, is5G: false, bestseller: true },
        { name: "Anker Soundcore 2", storage: "24hrs playtime", rating: 4.6, reviews: 8900, priceUGX: 110000, model: "A3117", new: false, is5G: false, bestseller: true },
        { name: "Xiaomi Mi Compact", storage: "10W, lightweight", rating: 4.3, reviews: 2100, priceUGX: 55000, model: "XMC-01", new: false, is5G: false, bestseller: false },
        { name: "Tecno Megaboom", storage: "30W, RGB lights", rating: 4.4, reviews: 950, priceUGX: 125000, model: "T-MB100", new: true, is5G: false, bestseller: false },
        { name: "Oraimo Boom 3", storage: "40W, power bank", rating: 4.6, reviews: 1800, priceUGX: 165000, model: "OR-SP320", new: false, is5G: false, bestseller: true }
    ];

    const offersProducts = [
        { name: "Galaxy A16 5G", storage: "128GB", rating: 4.4, reviews: 5341, originalPriceUGX: 950000, priceUGX: 760000, model: "SM-A166U", new: false, is5G: true, bestseller: true },
        { name: "iPhone SE (3rd gen)", storage: "128GB", rating: 4.7, reviews: 8230, originalPriceUGX: 1850000, priceUGX: 1630000, model: "MP9X3LL/A", new: false, is5G: false, bestseller: true },
        { name: "Tecno Spark 20 Pro", storage: "256GB", rating: 4.2, reviews: 342, originalPriceUGX: 1100000, priceUGX: 912000, model: "TECNO-LG7n", new: false, is5G: false, bestseller: false },
        { name: "Oraimo Boom 2", storage: "20W", rating: 4.5, reviews: 3200, originalPriceUGX: 110000, priceUGX: 85000, model: "OR-SP210", new: false, is5G: false, bestseller: true },
        { name: "JBL Go 4", storage: "Waterproof", rating: 4.7, reviews: 5600, originalPriceUGX: 170000, priceUGX: 135000, model: "JBLGO4", new: true, is5G: false, bestseller: true },
        { name: "Samsung Galaxy A55 5G", storage: "128GB", rating: 4.5, reviews: 2300, originalPriceUGX: 1700000, priceUGX: 1450000, model: "SM-A556B", new: true, is5G: true, bestseller: true }
    ];

    // ---------- STATE VARIABLES ----------
    let currentProducts = topSellingPhones; // default to home
    let activeTab = 'home';
    let activeFilter = 'all'; // 'all', 'bestseller', '5g', 'under1m'
    let cart = [];
    let filterText = '';

    // ---------- DOM ELEMENTS ----------
    const grid = document.getElementById('productGrid');
    const searchInput = document.getElementById('searchInput');
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMessage');
    const cartBadge = document.getElementById('cartBadge');
    const cartDrawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('overlay');
    const cartItemsDiv = document.getElementById('cartItems');
    const cartTotalDiv = document.getElementById('cartTotal');
    const chips = document.querySelectorAll('.chip');

    // ---------- HELPER: SHOW TOAST NOTIFICATION ----------
    function showToast(msg) {
        if (!toast || !toastMsg) return;
        toastMsg.textContent = msg;
        toast.style.display = 'flex';
        setTimeout(() => {
            toast.style.display = 'none';
        }, 2000);
    }

    // ---------- WHATSAPP INTEGRATION ----------
    window.contactWhatsApp = function(productName, priceUGX) {
        const phone = '256780716209';
        const message = encodeURIComponent(
            `Hello Spark Electronics, I'm interested in ${productName} at Ush ${priceUGX.toLocaleString()}. Please assist.`
        );
        window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
        showToast('Opening WhatsApp...');
    };

    // ---------- SUPPORT TAB: DIRECT WHATSAPP ----------
    function openSupportWhatsApp() {
        const phone = '256780716209';
        const message = encodeURIComponent('Hello Spark Electronics, I need support.');
        window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
        showToast('Opening WhatsApp support...');
    }

    // ---------- CART FUNCTIONS ----------
    function addToCart(product) {
        const existing = cart.find(item => item.product.name === product.name);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ product, quantity: 1 });
        }
        updateCartBadge();
        updateCartDrawer();
        showToast(`${product.name} added to cart`);
    }

    function removeFromCart(index) {
        cart.splice(index, 1);
        updateCartBadge();
        updateCartDrawer();
        showToast('Item removed');
    }

    function updateQuantity(index, delta) {
        const item = cart[index];
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(index);
        } else {
            updateCartBadge();
            updateCartDrawer();
        }
    }

    function updateCartBadge() {
        if (!cartBadge) return;
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartBadge.textContent = count;
    }

    function updateCartDrawer() {
        if (!cartItemsDiv || !cartTotalDiv) return;
        
        if (cart.length === 0) {
            cartItemsDiv.innerHTML = '<p style="text-align:center; color:#888;">Your cart is empty</p>';
            cartTotalDiv.textContent = 'Total: Ush 0';
            return;
        }
        
        let html = '';
        let total = 0;
        cart.forEach((item, index) => {
            const price = item.product.priceUGX;
            const subtotal = price * item.quantity;
            total += subtotal;
            html += `
                <div class="cart-item">
                    <img src="" alt="upload later">
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.product.name}</div>
                        <div class="cart-item-price">Ush ${price.toLocaleString()}</div>
                        <div class="cart-item-quantity">
                            <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">−</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">+</button>
                            <span class="cart-item-remove" onclick="removeFromCart(${index})"><i class="fas fa-trash"></i></span>
                        </div>
                    </div>
                </div>
            `;
        });
        cartItemsDiv.innerHTML = html;
        cartTotalDiv.textContent = `Total: Ush ${total.toLocaleString()}`;
    }

    // ---------- TOGGLE CART DRAWER ----------
    window.toggleCart = function() {
        if (!cartDrawer || !overlay) return;
        cartDrawer.classList.toggle('open');
        overlay.classList.toggle('show');
    };

    // ---------- IMAGE UPLOAD FUNCTIONS ----------
    window.triggerUpload = function(cardIndex) {
        const input = document.getElementById('upload_' + cardIndex);
        if (input) input.click();
    };

    window.previewImage = function(input, cardIndex) {
        if (input.files && input.files[0]) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const img = document.getElementById('preview_' + cardIndex);
                const placeholder = document.querySelector(`.placeholder-${cardIndex}`);
                if (img) {
                    img.src = e.target.result;
                    img.style.display = 'block';
                }
                if (placeholder) placeholder.style.display = 'none';
                showToast('📸 Image uploaded');
            };
            reader.readAsDataURL(input.files[0]);
        }
    };

    // ---------- FILTER BY CHIP ----------
    window.filterByChip = function(filter) {
        activeFilter = filter;
        // Update active chip class
        chips.forEach(chip => chip.classList.remove('active'));
        event.target.classList.add('active');
        renderProducts();
    };

    // ---------- RENDER PRODUCTS WITH ACTIVE FILTER AND SEARCH ----------
    function renderProducts() {
        if (!grid) return;
        
        let filtered = currentProducts.filter(p => 
            p.name.toLowerCase().includes(filterText.toLowerCase()) ||
            (p.storage && p.storage.toLowerCase().includes(filterText.toLowerCase()))
        );

        // Apply chip filter
        if (activeFilter === 'bestseller') {
            filtered = filtered.filter(p => p.bestseller === true);
        } else if (activeFilter === '5g') {
            filtered = filtered.filter(p => p.is5G === true);
        } else if (activeFilter === 'under1m') {
            filtered = filtered.filter(p => p.priceUGX < 1000000);
        } // 'all' does no extra filtering

        let html = '';
        filtered.forEach((p, idx) => {
            const uniqueId = `${activeTab}_${idx}`;
            const fullStars = Math.floor(p.rating);
            const halfStar = p.rating % 1 >= 0.5 ? 1 : 0;
            let starsHtml = '';
            for (let i = 0; i < fullStars; i++) starsHtml += '★';
            if (halfStar) starsHtml += '½';
            starsHtml = starsHtml.padEnd(5, '☆');
            const newBadge = p.new ? '<span class="new-badge">New</span>' : '';
            
            let priceHtml = '';
            if (p.originalPriceUGX) {
                priceHtml = `
                    <div class="price">
                        <span class="original-price">Ush ${p.originalPriceUGX.toLocaleString()}</span>
                        Ush ${p.priceUGX.toLocaleString()}
                    </div>
                `;
            } else {
                priceHtml = `<div class="price">Ush ${p.priceUGX.toLocaleString()}</div>`;
            }
            
            html += `
                <div class="product-card">
                    ${newBadge}
                    <div class="image-upload-area" onclick="triggerUpload('${uniqueId}')">
                        <img id="preview_${uniqueId}" style="display:none;" alt="product">
                        <div class="upload-placeholder placeholder-${uniqueId}">
                            <i class="fas fa-cloud-upload-alt"></i>
                            <span>Tap to add photo</span>
                        </div>
                        <input type="file" id="upload_${uniqueId}" class="hidden-input" accept="image/*" onchange="previewImage(this, '${uniqueId}')">
                    </div>
                    <div class="product-title">${p.name}</div>
                    <div class="product-storage">${p.storage}</div>
                    <div class="rating">
                        <span class="stars">${starsHtml}</span>
                        <span class="rating-count">(${p.reviews.toLocaleString()})</span>
                    </div>
                    ${priceHtml}
                    <div class="model">${p.model}</div>
                    <div class="actions">
                        <button class="btn-primary" onclick="contactWhatsApp('${p.name}', ${p.priceUGX}); addToCart(${JSON.stringify(p).replace(/"/g, '&quot;')})">Buy now</button>
                        <button class="btn-secondary" onclick="showToast('Learn more about ${p.name}')">Learn more</button>
                    </div>
                    <a href="#" class="support-link" onclick="showToast('Support page')">Find support <i class="fas fa-chevron-right"></i></a>
                </div>
            `;
        });

        if (filtered.length === 0) {
            html = '<p style="grid-column: span 2; text-align: center; padding: 3rem;">🔍 No products match your filters.</p>';
        }
        grid.innerHTML = html;
    }

    // ---------- FILTER PRODUCTS FROM SEARCH BUTTON ----------
    window.filterProducts = function() {
        if (!searchInput) return;
        filterText = searchInput.value.trim();
        renderProducts();
    };

    // ---------- LIVE SEARCH ----------
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            filterText = this.value.trim();
            renderProducts();
        });
    }

    // ---------- SWITCH BETWEEN TABS (HOME, PHONES, AUDIO, NEW, OFFERS, SUPPORT) ----------
    window.switchPage = function(page, clickedElement) {
        const tabs = document.querySelectorAll('.nav-links a');
        tabs.forEach(tab => tab.classList.remove('active'));
        clickedElement.classList.add('active');
        activeTab = page;

        if (page === 'home') currentProducts = topSellingPhones;
        else if (page === 'phones') currentProducts = popularPhones;
        else if (page === 'audio') currentProducts = cheapSpeakers;
        else if (page === 'new') currentProducts = newArrivals;
        else if (page === 'offers') currentProducts = offersProducts;
        else if (page === 'support') { 
            openSupportWhatsApp(); 
            currentProducts = []; 
        }

        // Reset filter to 'all' and update chip UI
        activeFilter = 'all';
        chips.forEach(chip => {
            chip.classList.remove('active');
            if (chip.innerText.includes('All')) chip.classList.add('active');
        });

        if (searchInput) searchInput.value = '';
        filterText = '';

        if (page === 'support') {
            if (grid) grid.innerHTML = '<p style="grid-column: span 2; text-align: center; padding: 3rem;">📞 WhatsApp opened. You can continue shopping.</p>';
        } else if (currentProducts.length === 0) {
            if (grid) grid.innerHTML = `<p style="grid-column: span 2; text-align: center; padding: 3rem;">✨ ${page.charAt(0).toUpperCase() + page.slice(1)} page coming soon!</p>`;
        } else {
            renderProducts();
        }
    };

    // ---------- POPUP MODAL FOR INFO (ABOUT, LOCATIONS, CONTACT, HELP) ----------
    window.showPopup = function(type) {
        const modal = document.getElementById('infoModal');
        const title = document.getElementById('modalTitle');
        const text = document.getElementById('modalText');
        
        if (!modal || !title || !text) return;
        
        if (type === 'about') {
            title.innerText = 'About Spark Electronics';
            text.innerText = 'Spark Electronics Uganda has been serving customers since 2020. We offer genuine electronics at competitive prices with reliable after-sales support.';
        } else if (type === 'locations') {
            title.innerText = 'Our Store Locations';
            text.innerText = 'Kampala: Shop 12, Ben Kiwanuka St.\nJinja: Plot 7, Main Street\nGulu: Next to Freedom Square';
        } else if (type === 'contact') {
            title.innerText = 'Contact Us';
            text.innerText = 'Phone: +256 780 716209\nEmail: info@spark.co.ug\nHours: Mon-Sat 9am-6pm';
        } else if (type === 'help') {
            title.innerText = 'Help Center';
            text.innerText = 'FAQs: How to track order? / Returns policy / Warranty info. For immediate assistance, use WhatsApp.';
        }
        modal.classList.add('show');
    };

    // ---------- CLOSE MODAL ----------
    window.closeModal = function() {
        const infoModal = document.getElementById('infoModal');
        const socialModal = document.getElementById('socialModal');
        if (infoModal) infoModal.classList.remove('show');
        if (socialModal) socialModal.classList.remove('show');
    };

    // ---------- SOCIAL MODAL (SIMULATED FEED) ----------
    window.openSocialModal = function(platform) {
        const modal = document.getElementById('socialModal');
        const content = document.getElementById('socialModalContent');
        
        if (!modal || !content) return;
        
        let feedHtml = '';
        if (platform === 'facebook') {
            feedHtml = `
                <h3><i class="fab fa-facebook" style="color:#1877f2;"></i> Facebook Feed</h3>
                <div class="social-post">
                    <div class="post-header"><i class="fab fa-facebook" style="color:#1877f2;"></i> <span>Spark Electronics</span></div>
                    <div class="post-content">🔥 New Galaxy S26 Ultra arriving soon! Pre‑order now.</div>
                    <div class="post-actions">
                        <button onclick="showToast('Liked!')"><i class="fas fa-thumbs-up"></i> Like (24)</button>
                        <button onclick="showToast('Comment feature')"><i class="fas fa-comment"></i> Comment (5)</button>
                        <button onclick="showToast('Followed!')"><i class="fas fa-user-plus"></i> Follow</button>
                    </div>
                </div>
                <div class="social-post">
                    <div class="post-header"><i class="fab fa-facebook" style="color:#1877f2;"></i> <span>Tech Uganda</span></div>
                    <div class="post-content">We love Spark Electronics – best prices in town!</div>
                    <div class="post-actions">
                        <button onclick="showToast('Liked!')"><i class="fas fa-thumbs-up"></i> Like (12)</button>
                        <button onclick="showToast('Comment feature')"><i class="fas fa-comment"></i> Comment (2)</button>
                        <button onclick="showToast('Followed!')"><i class="fas fa-user-plus"></i> Follow</button>
                    </div>
                </div>
            `;
        } else if (platform === 'twitter') {
            feedHtml = `
                <h3><i class="fab fa-twitter" style="color:#1da1f2;"></i> Twitter Feed</h3>
                <div class="social-post">
                    <div class="post-header"><i class="fab fa-twitter" style="color:#1da1f2;"></i> <span>@SparkUg</span></div>
                    <div class="post-content">🚀 Flash sale on all Bluetooth speakers! Use code SPARK20.</div>
                    <div class="post-actions">
                        <button onclick="showToast('Retweeted!')"><i class="fas fa-retweet"></i> Retweet (8)</button>
                        <button onclick="showToast('Liked!')"><i class="fas fa-heart"></i> Like (15)</button>
                        <button onclick="showToast('Followed!')"><i class="fas fa-user-plus"></i> Follow</button>
                    </div>
                </div>
                <div class="social-post">
                    <div class="post-header"><i class="fab fa-twitter" style="color:#1da1f2;"></i> <span>@TechReview</span></div>
                    <div class="post-content">Just got the Galaxy A36 – amazing battery life! @SparkUg</div>
                    <div class="post-actions">
                        <button onclick="showToast('Retweeted!')"><i class="fas fa-retweet"></i> Retweet (3)</button>
                        <button onclick="showToast('Liked!')"><i class="fas fa-heart"></i> Like (7)</button>
                        <button onclick="showToast('Followed!')"><i class="fas fa-user-plus"></i> Follow</button>
                    </div>
                </div>
            `;
        } else if (platform === 'instagram') {
            feedHtml = `
                <h3><i class="fab fa-instagram" style="color:#e4405f;"></i> Instagram Feed</h3>
                <div class="social-post">
                    <div class="post-header"><i class="fab fa-instagram" style="color:#e4405f;"></i> <span>spark_electronics_ug</span></div>
                    <div class="post-content">📸 Behind the scenes at our Kampala store. Come visit!</div>
                    <div class="post-actions">
                        <button onclick="showToast('Liked!')"><i class="fas fa-heart"></i> Like (45)</button>
                        <button onclick="showToast('Comment feature')"><i class="fas fa-comment"></i> Comment (6)</button>
                        <button onclick="showToast('Followed!')"><i class="fas fa-user-plus"></i> Follow</button>
                    </div>
                </div>
                <div class="social-post">
                    <div class="post-header"><i class="fab fa-instagram" style="color:#e4405f;"></i> <span>uganda_tech</span></div>
                    <div class="post-content">✨ New phone just dropped – check @spark_electronics_ug</div>
                    <div class="post-actions">
                        <button onclick="showToast('Liked!')"><i class="fas fa-heart"></i> Like (22)</button>
                        <button onclick="showToast('Comment feature')"><i class="fas fa-comment"></i> Comment (3)</button>
                        <button onclick="showToast('Followed!')"><i class="fas fa-user-plus"></i> Follow</button>
                    </div>
                </div>
            `;
        } else if (platform === 'youtube') {
            feedHtml = `
                <h3><i class="fab fa-youtube" style="color:#ff0000;"></i> YouTube Feed</h3>
                <div class="social-post">
                    <div class="post-header"><i class="fab fa-youtube" style="color:#ff0000;"></i> <span>Spark TV</span></div>
                    <div class="post-content">▶️ Watch our latest unboxing: Galaxy S26 Ultra – 4K HDR</div>
                    <div class="post-actions">
                        <button onclick="showToast('Liked!')"><i class="fas fa-thumbs-up"></i> Like (1.2k)</button>
                        <button onclick="showToast('Subscribed!')"><i class="fas fa-bell"></i> Subscribe</button>
                        <button onclick="showToast('Shared!')"><i class="fas fa-share"></i> Share</button>
                    </div>
                </div>
                <div class="social-post">
                    <div class="post-header"><i class="fab fa-youtube" style="color:#ff0000;"></i> <span>Tech Uganda</span></div>
                    <div class="post-content">🔊 Best budget speakers 2026 – featuring Spark Electronics!</div>
                    <div class="post-actions">
                        <button onclick="showToast('Liked!')"><i class="fas fa-thumbs-up"></i> Like (850)</button>
                        <button onclick="showToast('Subscribed!')"><i class="fas fa-bell"></i> Subscribe</button>
                        <button onclick="showToast('Shared!')"><i class="fas fa-share"></i> Share</button>
                    </div>
                </div>
            `;
        }
        feedHtml += '<button class="modal-close" onclick="closeModal()">Close</button>';
        content.innerHTML = feedHtml;
        modal.classList.add('show');
    };

    // ---------- COOKIE CONSENT ----------
    const cookieBanner = document.getElementById('cookieBanner');
    if (cookieBanner) {
        if (!localStorage.getItem('cookieConsent')) {
            cookieBanner.style.display = 'flex';
        } else {
            cookieBanner.style.display = 'none';
        }
    }

    window.acceptCookies = function() {
        localStorage.setItem('cookieConsent', 'accepted');
        const banner = document.getElementById('cookieBanner');
        if (banner) banner.style.display = 'none';
        showToast('Cookies accepted');
    };

    window.denyCookies = function() {
        localStorage.setItem('cookieConsent', 'denied');
        const banner = document.getElementById('cookieBanner');
        if (banner) banner.style.display = 'none';
        showToast('Cookies denied (non‑essential disabled)');
    };

    // ---------- INITIAL RENDER ----------
    renderProducts();

    // ---------- EXPOSE FUNCTIONS GLOBALLY (so HTML onclick can access them) ----------
    window.addToCart = addToCart;
    window.removeFromCart = removeFromCart;
    window.updateQuantity = updateQuantity;
    window.showToast = showToast;
})();