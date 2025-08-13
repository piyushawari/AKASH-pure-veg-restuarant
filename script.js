// Sample data - In a real application, this would come from an API
const menuData = [
    {
        id: 1,
        name: "Main Course",
        description: "Hearty and flavorful main dishes that showcase the best of Indian vegetarian cuisine",
        items: [
            {
                id: 1,
                name: "Paneer Butter Masala",
                description: "Rich and creamy tomato-based curry with cottage cheese, aromatic spices, and fresh herbs",
                price: 220,
                image_url: "https://images.unsplash.com/photo-1631452180539-96aca7d48617?w=400&h=300&fit=crop",
                is_spicy: false,
                is_recommended: true,
                is_available: true
            },
            {
                id: 2,
                name: "Vegetable Biryani",
                description: "Aromatic basmati rice layered with mixed vegetables, saffron, and traditional spices",
                price: 250,
                image_url: "https://images.unsplash.com/photo-1563379091339-03246963d49a?w=400&h=300&fit=crop",
                is_spicy: true,
                is_recommended: true,
                is_available: true
            },
            {
                id: 3,
                name: "Dal Tadka",
                description: "Yellow lentils tempered with cumin, mustard seeds, and aromatic spices",
                price: 180,
                image_url: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop",
                is_spicy: true,
                is_recommended: false,
                is_available: true
            },
            {
                id: 4,
                name: "Palak Paneer",
                description: "Fresh spinach curry with cottage cheese cubes in a creamy, aromatic gravy",
                price: 200,
                image_url: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop",
                is_spicy: false,
                is_recommended: false,
                is_available: true
            }
        ]
    },
    {
        id: 2,
        name: "South Indian",
        description: "Traditional South Indian delicacies prepared with authentic recipes and techniques",
        items: [
            {
                id: 5,
                name: "Masala Dosa",
                description: "Crispy rice crepe filled with spiced potato curry, served with coconut chutney and sambar",
                price: 180,
                image_url: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&h=300&fit=crop",
                is_spicy: true,
                is_recommended: true,
                is_available: true
            },
            {
                id: 6,
                name: "Idli Sambar",
                description: "Soft steamed rice cakes served with lentil soup and coconut chutney",
                price: 120,
                image_url: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&h=300&fit=crop",
                is_spicy: false,
                is_recommended: false,
                is_available: true
            },
            {
                id: 7,
                name: "Uttapam",
                description: "Thick rice pancake topped with vegetables and served with chutneys",
                price: 150,
                image_url: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&h=300&fit=crop",
                is_spicy: false,
                is_recommended: false,
                is_available: true
            }
        ]
    },
    {
        id: 3,
        name: "Appetizers",
        description: "Delicious starters to begin your meal with authentic Indian flavors",
        items: [
            {
                id: 8,
                name: "Samosa",
                description: "Crispy pastry filled with spiced potatoes and peas, served with mint chutney",
                price: 80,
                image_url: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=400&h=300&fit=crop",
                is_spicy: true,
                is_recommended: true,
                is_available: true
            },
            {
                id: 9,
                name: "Paneer Tikka",
                description: "Marinated cottage cheese cubes grilled with bell peppers and onions",
                price: 220,
                image_url: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&h=300&fit=crop",
                is_spicy: true,
                is_recommended: false,
                is_available: true
            },
            {
                id: 10,
                name: "Pani Puri",
                description: "Crispy shells filled with spiced water, chutneys, and potatoes",
                price: 100,
                image_url: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400&h=300&fit=crop",
                is_spicy: true,
                is_recommended: true,
                is_available: true
            }
        ]
    },
    {
        id: 4,
        name: "Desserts",
        description: "Sweet endings to complete your authentic Indian dining experience",
        items: [
            {
                id: 11,
                name: "Gulab Jamun",
                description: "Soft milk dumplings soaked in rose-flavored sugar syrup",
                price: 120,
                image_url: "https://images.unsplash.com/photo-1571167857229-4175b20d1a5d?w=400&h=300&fit=crop",
                is_spicy: false,
                is_recommended: true,
                is_available: true
            },
            {
                id: 12,
                name: "Kulfi",
                description: "Traditional Indian ice cream flavored with cardamom and pistachios",
                price: 100,
                image_url: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
                is_spicy: false,
                is_recommended: false,
                is_available: true
            }
        ]
    }
];

const eventsData = [
    {
        id: 1,
        title: "Diwali Special Feast",
        description: "Join us for a grand celebration of Diwali with a special festive menu featuring traditional sweets and delicacies. Experience the joy of the festival of lights with your family and friends.",
        event_date: "2024-11-01",
        start_time: "18:00",
        end_time: "22:00",
        image_url: "https://images.unsplash.com/photo-1573371686815-3b33e21b9ed6?w=600&h=400&fit=crop",
        price: 499,
        max_capacity: 50,
        is_active: true
    },
    {
        id: 2,
        title: "Cooking Workshop - North Indian Cuisine",
        description: "Learn to cook authentic North Indian dishes from our expert chefs. This hands-on workshop includes cooking three main dishes and takes you through traditional techniques.",
        event_date: "2024-10-25",
        start_time: "15:00",
        end_time: "18:00",
        image_url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop",
        price: 799,
        max_capacity: 20,
        is_active: true
    }
];

// State management
let currentPage = 'home';
let isMenuOpen = false;

// Utility functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function formatTime(timeString) {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour}:${minutes} ${ampm}`;
}

// DOM manipulation functions
function createElement(tag, className = '', content = '') {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content) element.innerHTML = content;
    return element;
}

function createSVG(iconName, size = 20) {
    const icons = {
        star: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"></polygon>
        </svg>`,
        award: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="8" r="7"></circle>
            <polyline points="8.21,13.89 7,23 12,20 17,23 15.79,13.88"></polyline>
        </svg>`,
        leaf: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M17 8c0 8-7 15-7 15S3 16 3 8a7 7 0 0 1 14 0z"></path>
            <path d="m7.5 8 2.5 2.5L12.5 8"></path>
        </svg>`,
        users: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="m22 21-3-3"></path>
            <circle cx="19" cy="15" r="3"></circle>
        </svg>`,
        flame: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path>
        </svg>`,
        calendar: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>`,
        clock: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12,6 12,12 16,14"></polyline>
        </svg>`,
        user: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
        </svg>`,
        mail: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
            <polyline points="22,6 12,13 2,6"></polyline>
        </svg>`,
        phone: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
        </svg>`,
        mapPin: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
        </svg>`,
        rupee: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 3h12"></path>
            <path d="M6 8h12"></path>
            <path d="m6 13 8.5 8"></path>
            <path d="M6 13h3"></path>
            <path d="M9 13c6.667 0 6.667-10 0-10"></path>
        </svg>`
    };
    return icons[iconName] || '';
}

// Page rendering functions
function renderHomePage() {
    return `
        <!-- Hero Section -->
        <section class="hero">
            <div class="hero-container">
                <div class="hero-grid">
                    <div class="hero-content">
                        <div>
                            <h1 class="hero-title">AKASH</h1>
                            <p class="hero-subtitle">Pure Veg Restaurant</p>
                            <p class="hero-description">
                                Experience authentic Indian vegetarian cuisine crafted with traditional recipes 
                                passed down through generations. Located in the heart of Pune, we bring you 
                                the finest flavors from across India.
                            </p>
                        </div>
                        
                        <div class="hero-buttons">
                            <a href="#" class="hero-button primary" data-page="menu">View Our Menu</a>
                            <a href="#" class="hero-button secondary" data-page="reservations">Make Reservation</a>
                        </div>
                    </div>
                    
                    <div class="hero-image">
                        <div class="hero-image-container">
                            <img
                                src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=600&fit=crop"
                                alt="Delicious Indian vegetarian thali"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Features Section -->
        <section class="features">
            <div class="features-container">
                <div class="section-header">
                    <h2 class="section-title">Why Choose AKASH?</h2>
                    <p class="section-description">
                        We pride ourselves on delivering exceptional dining experiences with 
                        authentic flavors, fresh ingredients, and warm hospitality.
                    </p>
                </div>
                
                <div class="features-grid">
                    <div class="feature-card">
                        <div class="feature-icon green">
                            ${createSVG('leaf', 32)}
                        </div>
                        <h3 class="feature-title">100% Vegetarian</h3>
                        <p class="feature-description">
                            Pure vegetarian cuisine prepared with the finest ingredients
                        </p>
                    </div>
                    
                    <div class="feature-card">
                        <div class="feature-icon orange">
                            ${createSVG('award', 32)}
                        </div>
                        <h3 class="feature-title">Authentic Recipes</h3>
                        <p class="feature-description">
                            Traditional family recipes passed down through generations
                        </p>
                    </div>
                    
                    <div class="feature-card">
                        <div class="feature-icon green">
                            ${createSVG('star', 32)}
                        </div>
                        <h3 class="feature-title">Premium Quality</h3>
                        <p class="feature-description">
                            Fresh ingredients sourced daily for the best taste
                        </p>
                    </div>
                    
                    <div class="feature-card">
                        <div class="feature-icon orange">
                            ${createSVG('users', 32)}
                        </div>
                        <h3 class="feature-title">Family Friendly</h3>
                        <p class="feature-description">
                            Perfect atmosphere for families and special occasions
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Featured Dishes -->
        <section class="featured-dishes">
            <div class="features-container">
                <div class="section-header">
                    <h2 class="section-title">Signature Dishes</h2>
                    <p class="section-description">
                        Discover our most loved dishes that keep our guests coming back for more
                    </p>
                </div>
                
                <div class="dishes-grid">
                    <div class="dish-card">
                        <img
                            src="https://images.unsplash.com/photo-1631452180539-96aca7d48617?w=400&h=300&fit=crop"
                            alt="Paneer Butter Masala"
                        />
                        <div class="dish-info">
                            <h3 class="dish-title">Paneer Butter Masala</h3>
                            <p class="dish-description">
                                Rich and creamy tomato-based curry with cottage cheese
                            </p>
                            <div class="dish-price">₹220</div>
                        </div>
                    </div>
                    
                    <div class="dish-card">
                        <img
                            src="https://images.unsplash.com/photo-1563379091339-03246963d49a?w=400&h=300&fit=crop"
                            alt="Vegetable Biryani"
                        />
                        <div class="dish-info">
                            <h3 class="dish-title">Vegetable Biryani</h3>
                            <p class="dish-description">
                                Aromatic basmati rice layered with mixed vegetables and spices
                            </p>
                            <div class="dish-price">₹250</div>
                        </div>
                    </div>
                    
                    <div class="dish-card">
                        <img
                            src="https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&h=300&fit=crop"
                            alt="Masala Dosa"
                        />
                        <div class="dish-info">
                            <h3 class="dish-title">Masala Dosa</h3>
                            <p class="dish-description">
                                Crispy rice crepe filled with spiced potato curry
                            </p>
                            <div class="dish-price">₹180</div>
                        </div>
                    </div>
                </div>
                
                <div class="section-cta">
                    <a href="#" class="cta-button" data-page="menu">View Full Menu</a>
                </div>
            </div>
        </section>
    `;
}

function renderMenuPage() {
    let html = `
        <!-- Hero Section -->
        <section class="hero">
            <div class="hero-container">
                <div class="section-header">
                    <h1 class="section-title" style="font-size: 3rem;">Our Menu</h1>
                    <p class="section-description" style="font-size: 1.125rem; max-width: 600px;">
                        Discover our authentic Indian vegetarian cuisine, prepared with traditional recipes 
                        and the finest ingredients. Each dish tells a story of India's rich culinary heritage.
                    </p>
                </div>
            </div>
        </section>

        <!-- Menu Categories -->
        <section style="padding-bottom: 64px; padding-left: 24px; padding-right: 24px;">
            <div style="max-width: 1280px; margin: 0 auto;">
    `;

    menuData.forEach(category => {
        html += `
            <div class="menu-category">
                <div class="category-header">
                    <h2 class="category-title">${category.name}</h2>
                    ${category.description ? `<p class="category-description">${category.description}</p>` : ''}
                </div>
                
                ${category.items.length > 0 ? `
                    <div class="menu-grid">
                        ${category.items.map(item => `
                            <div class="menu-card">
                                ${item.image_url ? `
                                    <div style="position: relative;">
                                        <img src="${item.image_url}" alt="${item.name}" />
                                        ${item.is_recommended ? `
                                            <div class="chef-special">Chef's Special</div>
                                        ` : ''}
                                    </div>
                                ` : ''}
                                
                                <div class="menu-card-content">
                                    <div class="menu-item-header">
                                        <h3 class="menu-item-title">${item.name}</h3>
                                        ${item.is_spicy ? `<div class="spicy-icon">${createSVG('flame', 20)}</div>` : ''}
                                    </div>
                                    
                                    ${item.description ? `
                                        <p class="menu-item-description">${item.description}</p>
                                    ` : ''}
                                    
                                    <div class="menu-item-footer">
                                        <span class="menu-item-price">₹${item.price}</span>
                                        ${!item.is_available ? `
                                            <span class="unavailable">Currently Unavailable</span>
                                        ` : ''}
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                ` : `
                    <div style="text-align: center; padding: 32px 0;">
                        <p style="color: var(--vintage-brown); opacity: 0.5;">
                            No items available in this category at the moment.
                        </p>
                    </div>
                `}
            </div>
        `;
    });

    html += `
            </div>
        </section>

        <!-- Call to Action -->
        <section style="padding: 64px 24px; background-color: var(--vintage-cream);">
            <div style="max-width: 1024px; margin: 0 auto; text-align: center;">
                <h2 class="section-title" style="margin-bottom: 16px;">Ready to Experience AKASH?</h2>
                <p class="section-description" style="margin-bottom: 32px;">
                    Book your table now or call us for takeaway orders
                </p>
                <div style="display: flex; flex-wrap: wrap; gap: 16px; justify-content: center;">
                    <a href="#" class="cta-button" data-page="reservations">Make Reservation</a>
                    <a href="tel:+919876543210" class="event-button secondary">Call for Takeaway</a>
                </div>
            </div>
        </section>
    `;

    return html;
}

function renderReservationsPage() {
    return `
        <!-- Hero Section -->
        <section class="hero">
            <div class="hero-container">
                <div class="section-header">
                    <h1 class="section-title" style="font-size: 3rem;">Make a Reservation</h1>
                    <p class="section-description" style="font-size: 1.125rem; max-width: 600px;">
                        Reserve your table at AKASH Pure Veg Restaurant and enjoy an unforgettable 
                        dining experience with authentic Indian vegetarian cuisine.
                    </p>
                </div>
            </div>
        </section>

        <!-- Reservation Form -->
        <section class="reservation-form-section">
            <div class="form-grid">
                <!-- Form -->
                <div class="form-container">
                    <h2 class="form-title">Reservation Details</h2>
                    
                    <div id="reservation-message"></div>

                    <form id="reservation-form">
                        <div class="form-row">
                            <div class="form-group">
                                <label class="form-label" for="name">
                                    ${createSVG('user', 16)}
                                    Full Name *
                                </label>
                                <input type="text" id="name" name="name" class="form-input" placeholder="Enter your full name" required />
                            </div>
                            
                            <div class="form-group">
                                <label class="form-label" for="email">
                                    ${createSVG('mail', 16)}
                                    Email *
                                </label>
                                <input type="email" id="email" name="email" class="form-input" placeholder="Enter your email" required />
                            </div>
                        </div>

                        <div class="form-row">
                            <div class="form-group">
                                <label class="form-label" for="phone">
                                    ${createSVG('phone', 16)}
                                    Phone Number *
                                </label>
                                <input type="tel" id="phone" name="phone" class="form-input" placeholder="+91 98765 43210" required />
                            </div>
                            
                            <div class="form-group">
                                <label class="form-label" for="party_size">
                                    ${createSVG('users', 16)}
                                    Party Size *
                                </label>
                                <select id="party_size" name="party_size" class="form-select" required>
                                    ${Array.from({length: 20}, (_, i) => `
                                        <option value="${i + 1}" ${i === 1 ? 'selected' : ''}>${i + 1} ${i === 0 ? 'Guest' : 'Guests'}</option>
                                    `).join('')}
                                </select>
                            </div>
                        </div>

                        <div class="form-row">
                            <div class="form-group">
                                <label class="form-label" for="reservation_date">
                                    ${createSVG('calendar', 16)}
                                    Date *
                                </label>
                                <input type="date" id="reservation_date" name="reservation_date" class="form-input" 
                                       min="${new Date().toISOString().split('T')[0]}" required />
                            </div>
                            
                            <div class="form-group">
                                <label class="form-label" for="reservation_time">
                                    ${createSVG('clock', 16)}
                                    Time *
                                </label>
                                <select id="reservation_time" name="reservation_time" class="form-select" required>
                                    <option value="">Select time</option>
                                    ${generateTimeOptions()}
                                </select>
                            </div>
                        </div>

                        <div class="form-group">
                            <label class="form-label" for="special_requests">Special Requests</label>
                            <textarea id="special_requests" name="special_requests" class="form-textarea" 
                                      placeholder="Any special dietary requirements, occasion details, or seating preferences..."></textarea>
                        </div>

                        <button type="submit" class="submit-button" id="submit-btn">Reserve Table</button>
                    </form>
                </div>

                <!-- Restaurant Info -->
                <div class="info-cards">
                    <div class="info-card">
                        <h3 class="info-title">Restaurant Information</h3>
                        <div class="info-item">
                            <div class="info-icon">${createSVG('clock', 20)}</div>
                            <div>
                                <div style="font-weight: 500;">Operating Hours</div>
                                <div style="font-size: 0.875rem; opacity: 0.75;">Monday - Sunday: 11:00 AM - 11:00 PM</div>
                            </div>
                        </div>
                        <div class="info-item">
                            <div class="info-icon">${createSVG('phone', 20)}</div>
                            <div>
                                <div style="font-weight: 500;">Phone</div>
                                <div style="font-size: 0.875rem; opacity: 0.75;">+91 98765 43210</div>
                            </div>
                        </div>
                        <div class="info-item">
                            <div class="info-icon">${createSVG('mail', 20)}</div>
                            <div>
                                <div style="font-weight: 500;">Email</div>
                                <div style="font-size: 0.875rem; opacity: 0.75;">info@akashpureveg.com</div>
                            </div>
                        </div>
                    </div>

                    <div class="info-card green">
                        <h3 class="info-title">Reservation Policy</h3>
                        <ul class="info-list">
                            <li>• Reservations are confirmed within 24 hours</li>
                            <li>• Please arrive within 15 minutes of your reservation time</li>
                            <li>• For parties of 8 or more, please call us directly</li>
                            <li>• Cancellations accepted up to 2 hours before</li>
                            <li>• Special dietary requirements can be accommodated</li>
                        </ul>
                    </div>

                    <div class="info-card orange">
                        <h3 class="info-title">Need Immediate Assistance?</h3>
                        <p style="font-size: 0.875rem; margin-bottom: 16px;">
                            For same-day reservations or special arrangements, please call us directly.
                        </p>
                        <a href="tel:+919876543210" class="cta-button" style="background-color: var(--vintage-cream); color: var(--vintage-orange);">
                            Call Now
                        </a>
                    </div>
                </div>
            </div>
        </section>
    `;
}

function renderEventsPage() {
    let html = `
        <!-- Hero Section -->
        <section class="hero">
            <div class="hero-container">
                <div class="section-header">
                    <h1 class="section-title" style="font-size: 3rem;">Special Events</h1>
                    <p class="section-description" style="font-size: 1.125rem; max-width: 600px;">
                        Join us for special celebrations, cultural festivals, cooking workshops, 
                        and memorable dining experiences throughout the year.
                    </p>
                </div>
            </div>
        </section>

        <!-- Events List -->
        <section style="padding-bottom: 64px; padding-left: 24px; padding-right: 24px;">
            <div style="max-width: 1536px; margin: 0 auto;">
    `;

    if (eventsData.length === 0) {
        html += `
            <div class="empty-state">
                <div class="empty-icon">${createSVG('calendar', 64)}</div>
                <h2 class="empty-title">No Upcoming Events</h2>
                <p class="empty-description">
                    We're planning exciting new events for our guests. 
                    Check back soon or call us to stay updated!
                </p>
                <a href="tel:+919876543210" class="cta-button">Call for Updates</a>
            </div>
        `;
    } else {
        html += `<div class="events-grid">`;
        eventsData.forEach(event => {
            html += `
                <div class="event-card">
                    ${event.image_url ? `
                        <img src="${event.image_url}" alt="${event.title}" />
                    ` : ''}
                    
                    <div class="event-content">
                        <h2 class="event-title">${event.title}</h2>
                        
                        <div class="event-details">
                            <div class="event-detail">
                                <div class="event-icon">${createSVG('calendar', 20)}</div>
                                <span style="font-weight: 500;">${formatDate(event.event_date)}</span>
                            </div>
                            
                            ${event.start_time && event.end_time ? `
                                <div class="event-detail">
                                    <div class="event-icon">${createSVG('clock', 20)}</div>
                                    <span>${formatTime(event.start_time)} - ${formatTime(event.end_time)}</span>
                                </div>
                            ` : ''}
                            
                            ${event.price ? `
                                <div class="event-detail">
                                    <div class="event-icon">${createSVG('rupee', 20)}</div>
                                    <span style="font-weight: 500;">₹${event.price} per person</span>
                                </div>
                            ` : ''}
                            
                            ${event.max_capacity ? `
                                <div class="event-detail">
                                    <div class="event-icon">${createSVG('users', 20)}</div>
                                    <span>Limited to ${event.max_capacity} guests</span>
                                </div>
                            ` : ''}
                        </div>
                        
                        ${event.description ? `
                            <p class="event-description">${event.description}</p>
                        ` : ''}
                        
                        <div class="event-actions">
                            <a href="#" class="event-button" data-page="reservations">Reserve Now</a>
                            <a href="tel:+919876543210" class="event-button secondary">Call for Details</a>
                        </div>
                    </div>
                </div>
            `;
        });
        html += `</div>`;
    }

    html += `
            </div>
        </section>

        <!-- Call to Action -->
        <section style="padding: 64px 24px; background-color: var(--vintage-cream);">
            <div style="max-width: 1024px; margin: 0 auto; text-align: center;">
                <h2 class="section-title" style="margin-bottom: 16px;">Stay Updated on Our Events</h2>
                <p class="section-description" style="margin-bottom: 32px;">
                    Don't miss out on our special celebrations and exclusive dining experiences. 
                    Follow us or call to learn about upcoming events.
                </p>
                <div style="display: flex; flex-wrap: wrap; gap: 16px; justify-content: center;">
                    <a href="tel:+919876543210" class="cta-button">Call Us</a>
                    <a href="#" class="event-button secondary" data-page="reservations">Make Reservation</a>
                </div>
            </div>
        </section>
    `;

    return html;
}

// Helper functions
function generateTimeOptions() {
    let options = '';
    for (let hour = 11; hour <= 22; hour++) {
        for (let minute = 0; minute < 60; minute += 30) {
            const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
            const display = `${hour > 12 ? hour - 12 : hour}:${minute.toString().padStart(2, '0')} ${hour >= 12 ? 'PM' : 'AM'}`;
            options += `<option value="${time}">${display}</option>`;
        }
    }
    return options;
}

// Navigation functions
function setActivePage(page) {
    currentPage = page;
    
    // Update navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        const linkPage = link.getAttribute('data-page');
        if (linkPage === page) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Render page content
    const mainContent = document.getElementById('main-content');
    
    switch (page) {
        case 'home':
            mainContent.innerHTML = renderHomePage();
            break;
        case 'menu':
            mainContent.innerHTML = renderMenuPage();
            break;
        case 'reservations':
            mainContent.innerHTML = renderReservationsPage();
            setupReservationForm();
            break;
        case 'events':
            mainContent.innerHTML = renderEventsPage();
            break;
        default:
            mainContent.innerHTML = renderHomePage();
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Close mobile menu if open
    if (isMenuOpen) {
        toggleMobileMenu();
    }
}

function toggleMobileMenu() {
    const mobileNav = document.querySelector('.mobile-nav');
    const menuIcon = document.querySelector('.menu-icon');
    const closeIcon = document.querySelector('.close-icon');
    
    isMenuOpen = !isMenuOpen;
    
    if (isMenuOpen) {
        mobileNav.classList.remove('hidden');
        menuIcon.classList.add('hidden');
        closeIcon.classList.remove('hidden');
    } else {
        mobileNav.classList.add('hidden');
        menuIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
    }
}

// Form handling
function setupReservationForm() {
    const form = document.getElementById('reservation-form');
    const messageDiv = document.getElementById('reservation-message');
    const submitBtn = document.getElementById('submit-btn');
    
    if (!form) return;
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';
        messageDiv.innerHTML = '';
        
        const formData = new FormData(form);
        const reservation = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            party_size: parseInt(formData.get('party_size')),
            reservation_date: formData.get('reservation_date'),
            reservation_time: formData.get('reservation_time'),
            special_requests: formData.get('special_requests') || ''
        };
        
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Show success message
            messageDiv.innerHTML = `
                <div class="message success">
                    Reservation submitted successfully! We will call you to confirm within 24 hours.
                </div>
            `;
            
            // Reset form
            form.reset();
            
            // Set minimum date for date input
            document.getElementById('reservation_date').min = new Date().toISOString().split('T')[0];
            
        } catch (error) {
            messageDiv.innerHTML = `
                <div class="message error">
                    Failed to submit reservation. Please try again or call us directly.
                </div>
            `;
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Reserve Table';
        }
    });
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Navigation event listeners
    document.addEventListener('click', (e) => {
        const target = e.target.closest('[data-page]');
        if (target) {
            e.preventDefault();
            const page = target.getAttribute('data-page');
            setActivePage(page);
        }
        
        if (e.target.closest('.mobile-menu-toggle')) {
            toggleMobileMenu();
        }
        
        // Close mobile menu when clicking nav links
        if (e.target.closest('.mobile-nav .nav-link')) {
            toggleMobileMenu();
        }
    });
    
    // Initialize home page
    setActivePage('home');
});

// Handle browser back/forward buttons
window.addEventListener('popstate', (e) => {
    const page = e.state?.page || 'home';
    setActivePage(page);
});
