/* ==========================================
   CAR DATASET & GLOBAL CONSTANTS
   ========================================== */
const CARS_DATABASE = [
    {
        id: 1,
        brand: 'Tesla',
        model: 'Model S Plaid',
        category: 'Electric',
        secondaryCategory: 'Luxury',
        pricePerDay: 150,
        fuel: 'Electric',
        transmission: 'Automatic',
        seats: 5,
        rating: 4.9,
        reviewsCount: 142,
        mileage: '390 mi range',
        engine: 'Tri-Motor AWD',
        year: 2024,
        features: ['GPS Navigation', 'Autopilot', 'Heated Seats', 'Bluetooth', 'Air Conditioning', 'Premium Audio'],
        safety: ['Collision Warning', 'Lane Assist', '8 Airbags', '360 Camera'],
        available: true,
        colors: ['#111318', '#e2e8f0', '#ef4444'],
        images: [
            createCarSVG('#3b82f6', 'Tesla Model S'),
            createCarSVG('#1e293b', 'Tesla Model S Side'),
            createCarSVG('#e2e8f0', 'Tesla Model S Interior')
        ]
    },
    {
        id: 2,
        brand: 'Ford',
        model: 'Mustang Shelby GT500',
        category: 'Sports',
        secondaryCategory: 'Hatchback', // For filter match diversity
        pricePerDay: 120,
        fuel: 'Petrol',
        transmission: 'Manual',
        seats: 4,
        rating: 4.8,
        reviewsCount: 98,
        mileage: '15 MPG',
        engine: '5.2L Supercharged V8',
        year: 2023,
        features: ['GPS Navigation', 'Track Apps', 'Leather Seats', 'Bluetooth', 'Air Conditioning', 'Active Exhaust'],
        safety: ['Launch Control', 'Rear Camera', 'Brembo Brakes', 'Traction Control'],
        available: true,
        colors: ['#ef4444', '#1e293b', '#f59e0b'],
        images: [
            createCarSVG('#ef4444', 'Mustang Shelby'),
            createCarSVG('#1e293b', 'Mustang Side'),
            createCarSVG('#f59e0b', 'Mustang Rear')
        ]
    },
    {
        id: 3,
        brand: 'Jeep',
        model: 'Grand Cherokee L',
        category: 'SUV',
        secondaryCategory: 'Luxury',
        pricePerDay: 95,
        fuel: 'Diesel',
        transmission: 'Automatic',
        seats: 7,
        rating: 4.7,
        reviewsCount: 86,
        mileage: '22 MPG',
        engine: '3.6L Pentastar V6',
        year: 2024,
        features: ['GPS Navigation', '4WD Terrain System', 'Panoramic Roof', 'Bluetooth', 'Air Conditioning', 'Apple CarPlay'],
        safety: ['Adaptive Cruise Control', 'Blind Spot Monitor', 'Lane Keep Assist', 'Hill Descent Control'],
        available: true,
        colors: ['#10b981', '#1e293b', '#64748b'],
        images: [
            createCarSVG('#10b981', 'Grand Cherokee'),
            createCarSVG('#64748b', 'Cherokee Rear'),
            createCarSVG('#ffffff', 'Cherokee Interior')
        ]
    },
    {
        id: 4,
        brand: 'BMW',
        model: '7 Series Sedan',
        category: 'Luxury',
        secondaryCategory: 'Sedan',
        pricePerDay: 200,
        fuel: 'Petrol',
        transmission: 'Automatic',
        seats: 5,
        rating: 4.9,
        reviewsCount: 110,
        mileage: '24 MPG',
        engine: '4.4L TwinPower Turbo V8',
        year: 2024,
        features: ['GPS Navigation', 'Executive Seating', 'Theater Screen', 'Bluetooth', 'Air Conditioning', 'Massaging Seats'],
        safety: ['Night Vision', 'Hands-Free Driving', 'Automatic Parking', '360 Surround View'],
        available: true,
        colors: ['#0f172a', '#e2e8f0', '#1d4ed8'],
        images: [
            createCarSVG('#1e293b', 'BMW 7 Series'),
            createCarSVG('#0f172a', 'BMW Front Grid'),
            createCarSVG('#e2e8f0', 'BMW Premium cabin')
        ]
    },
    {
        id: 5,
        brand: 'Audi',
        model: 'e-tron GT',
        category: 'Electric',
        secondaryCategory: 'Sports',
        pricePerDay: 175,
        fuel: 'Electric',
        transmission: 'Automatic',
        seats: 4,
        rating: 4.8,
        reviewsCount: 56,
        mileage: '238 mi range',
        engine: 'Dual-Motor Quattro AWD',
        year: 2023,
        features: ['GPS Navigation', 'Virtual Cockpit', 'Carbon Ceramic Brakes', 'Bluetooth', 'Air Conditioning', 'Matrix LED Headlights'],
        safety: ['Cross Traffic Assist', 'Pre-Sense Front', 'Exit Warning', 'Lane Departure Warning'],
        available: false,
        colors: ['#64748b', '#1e293b', '#e2e8f0'],
        images: [
            createCarSVG('#64748b', 'Audi e-tron GT'),
            createCarSVG('#1e293b', 'e-tron Sports Silhouette'),
            createCarSVG('#e2e8f0', 'e-tron Dashboard')
        ]
    },
    {
        id: 6,
        brand: 'Volkswagen',
        model: 'Golf GTI',
        category: 'Hatchback',
        secondaryCategory: 'Sports',
        pricePerDay: 55,
        fuel: 'Petrol',
        transmission: 'Manual',
        seats: 5,
        rating: 4.6,
        reviewsCount: 120,
        mileage: '30 MPG',
        engine: '2.0L TSI Turbocharged I4',
        year: 2023,
        features: ['GPS Navigation', 'GTI Plaid Seats', 'Sport Suspension', 'Bluetooth', 'Air Conditioning', 'Harmon Kardon Audio'],
        safety: ['Park Assist', 'Rear Traffic Alert', 'Travel Assist', 'Dynamic Road Sign Display'],
        available: true,
        colors: ['#ef4444', '#ffffff', '#0f172a'],
        images: [
            createCarSVG('#dc2626', 'Golf GTI Hatch'),
            createCarSVG('#ffffff', 'Golf Side Profile'),
            createCarSVG('#111827', 'GTI Cockpit')
        ]
    },
    {
        id: 7,
        brand: 'Porsche',
        model: '911 Carrera S',
        category: 'Sports',
        secondaryCategory: 'Luxury',
        pricePerDay: 250,
        fuel: 'Petrol',
        transmission: 'Automatic',
        seats: 2,
        rating: 4.9,
        reviewsCount: 75,
        mileage: '20 MPG',
        engine: '3.0L Twin-Turbo Flat-6',
        year: 2024,
        features: ['GPS Navigation', 'Sport Chrono Package', 'Active Suspension', 'Bluetooth', 'Air Conditioning', 'BOSE Sound System'],
        safety: ['Wet Mode Detection', 'Warn and Brake Assist', 'ParkAssist', 'LED Headlights'],
        available: true,
        colors: ['#ea580c', '#0f172a', '#e2e8f0'],
        images: [
            createCarSVG('#ea580c', 'Porsche 911 Carrera'),
            createCarSVG('#1e293b', 'Porsche 911 Silhouette'),
            createCarSVG('#e2e8f0', 'Porsche Rear Spoilers')
        ]
    },
    {
        id: 8,
        brand: 'Hyundai',
        model: 'Ioniq 5',
        category: 'Electric',
        secondaryCategory: 'SUV',
        pricePerDay: 70,
        fuel: 'Electric',
        transmission: 'Automatic',
        seats: 5,
        rating: 4.7,
        reviewsCount: 68,
        mileage: '303 mi range',
        engine: 'Single-Motor RWD',
        year: 2024,
        features: ['GPS Navigation', 'Ultra-fast Charging', 'Relaxation Seats', 'Bluetooth', 'Air Conditioning', 'V2L Capability'],
        safety: ['Smart Cruise Control', 'Highway Driving Assist', 'Surround View Monitor', 'Remote Smart Parking'],
        available: true,
        colors: ['#06b6d4', '#e2e8f0', '#1e293b'],
        images: [
            createCarSVG('#06b6d4', 'Hyundai Ioniq 5'),
            createCarSVG('#e2e8f0', 'Ioniq 5 Rear Hatch'),
            createCarSVG('#1e293b', 'Ioniq 5 Futuristic cabin')
        ]
    }
];

const TAX_RATE = 0.08; // 8% sales tax
const INSURANCE_DAILY_RATE = 15; // $15 per day insurance

/* Helper to render stylish vector car placeholders inside SVG */
function createCarSVG(color, label) {
    const text = label.toUpperCase();
    const encoded = encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 250" width="100%" height="100%">
            <defs>
                <linearGradient id="carGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="${color}" />
                    <stop offset="100%" stop-color="#0b0f19" stop-opacity="0.8" />
                </linearGradient>
                <linearGradient id="roadGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="rgba(79,70,229,0)" />
                    <stop offset="50%" stop-color="rgba(79,70,229,0.2)" />
                    <stop offset="100%" stop-color="rgba(79,70,229,0)" />
                </linearGradient>
            </defs>
            <!-- Background grids/graphics -->
            <rect width="500" height="250" fill="#131c2e" rx="10"/>
            <path d="M 50 180 L 450 180" stroke="url(#roadGrad)" stroke-width="6" />
            
            <!-- Sleek Car Vector Outline -->
            <g transform="translate(40, -10)">
                <!-- Wheels shadow -->
                <ellipse cx="110" cy="180" rx="35" ry="10" fill="#070a13" opacity="0.6"/>
                <ellipse cx="310" cy="180" rx="35" ry="10" fill="#070a13" opacity="0.6"/>
                
                <!-- Main Body -->
                <path d="M 60 150 Q 70 115 100 110 Q 130 108 170 85 Q 230 50 310 85 Q 360 85 375 110 L 390 135 Q 405 142 395 155 Q 380 162 370 162 L 80 162 Q 60 160 60 150 Z" fill="url(#carGrad)" />
                
                <!-- Cabin Window Cover -->
                <path d="M 175 90 Q 225 60 300 90 L 340 90 L 320 110 L 165 110 Z" fill="#070a13" opacity="0.8" />
                <path d="M 185 95 L 235 95 L 235 107 L 175 107 Z" fill="#60a5fa" opacity="0.5" />
                <path d="M 245 95 L 295 95 L 310 107 L 245 107 Z" fill="#60a5fa" opacity="0.5" />
                
                <!-- Front Headlight -->
                <polygon points="380,125 395,130 385,135" fill="#f59e0b" />
                <path d="M 395 130 Q 430 130 450 145 Q 430 150 395 130" fill="rgba(245,158,11,0.2)" />
                
                <!-- Tail Light -->
                <rect x="65" y="125" width="10" height="15" rx="3" fill="#ef4444" />
                
                <!-- Wheels -->
                <circle cx="110" cy="170" r="24" fill="#111827" stroke="#4b5563" stroke-width="4"/>
                <circle cx="110" cy="170" r="10" fill="#9ca3af" />
                <circle cx="310" cy="170" r="24" fill="#111827" stroke="#4b5563" stroke-width="4"/>
                <circle cx="310" cy="170" r="10" fill="#9ca3af" />
            </g>

            <!-- Decorative Text Overlay -->
            <text x="250" y="225" font-family="'Outfit', sans-serif" font-weight="900" font-size="14" fill="#cbd5e1" text-anchor="middle" letter-spacing="2">${text}</text>
        </svg>
    `);
    return `data:image/svg+xml;utf8,${encoded}`;
}

/* ==========================================
   GLOBAL APP CONTROLLER
   ========================================== */
document.addEventListener('DOMContentLoaded', () => {
    // Hide Loader
    const loader = document.getElementById('loader-wrapper');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
        }, 600);
    }

    // Sticky Navbar & Active links
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
        highlightActiveSection();
        toggleBackToTopButton();
    });

    // Mobile Navigation Drawer Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // Theme Toggle Initialization
    const themeBtn = document.querySelector('.theme-toggle');
    if (themeBtn) {
        // Load saved theme
        const savedTheme = localStorage.getItem('theme-preference') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        
        themeBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme-preference', newTheme);
            showToast(`Theme switched to ${newTheme} mode!`, 'info');
        });
    }

    // Back to Top functionality
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Favorites loading
    if (!localStorage.getItem('fav-cars')) {
        localStorage.setItem('fav-cars', JSON.stringify([]));
    }

    // Compare list initializing
    window.compareList = [];

    // Scroll reveal initialization
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial load run
});

/* Helper to Toggle Back to Top Button visibility */
function toggleBackToTopButton() {
    const btn = document.getElementById('back-to-top');
    if (btn) {
        if (window.scrollY > 500) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    }
}

/* Helper to highlight active section on scroll */
function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const height = section.offsetHeight;
        const top = section.offsetTop - 120;
        const id = section.getAttribute('id');
        
        if (scrollY > top && scrollY <= top + height) {
            const activeLink = document.querySelector(`.nav-link[href*="${id}"]`);
            if (activeLink) {
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                activeLink.classList.add('active');
            }
        }
    });
}

/* Scroll reveal engine */
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const elementTop = reveal.getBoundingClientRect().top;
        const elementVisible = 120;
        
        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('active');
        }
    });
}

/* ==========================================
   TOAST NOTIFICATION ENGINE
   ========================================== */
function showToast(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let iconClass = 'fa-check-circle';
    if (type === 'danger') iconClass = 'fa-times-circle';
    if (type === 'warning') iconClass = 'fa-exclamation-triangle';
    if (type === 'info') iconClass = 'fa-info-circle';

    toast.innerHTML = `
        <i class="fas ${iconClass} toast-icon"></i>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    // Slide out and remove
    setTimeout(() => {
        toast.classList.add('fade-out');
        toast.addEventListener('animationend', () => {
            toast.remove();
        });
    }, 3500);
}

/* ==========================================
   FAVORITES ENGINE (LOCAL STORAGE)
   ========================================== */
function toggleFavorite(carId, element = null) {
    let favs = JSON.parse(localStorage.getItem('fav-cars')) || [];
    const index = favs.indexOf(carId);
    
    if (index === -1) {
        favs.push(carId);
        localStorage.setItem('fav-cars', JSON.stringify(favs));
        showToast('Vehicle added to Favorites! ❤️', 'success');
        if (element) element.classList.add('active');
    } else {
        favs.splice(index, 1);
        localStorage.setItem('fav-cars', JSON.stringify(favs));
        showToast('Removed from Favorites.', 'info');
        if (element) element.classList.remove('active');
    }
    
    // Refresh page catalogs or dynamic renders if present
    if (typeof renderCatalog === 'function') {
        renderCatalog();
    }
}

function isFavorite(carId) {
    const favs = JSON.parse(localStorage.getItem('fav-cars')) || [];
    return favs.includes(carId);
}

/* ==========================================
   COMPARE CARS UTILITIES
   ========================================== */
function toggleCompare(carId) {
    const index = window.compareList.indexOf(carId);
    
    if (index === -1) {
        if (window.compareList.length >= 3) {
            showToast('You can compare a maximum of 3 cars!', 'warning');
            return;
        }
        window.compareList.push(carId);
        showToast('Added to compare list!', 'success');
    } else {
        window.compareList.splice(index, 1);
        showToast('Removed from compare list.', 'info');
    }
    
    updateCompareDrawer();
}

function updateCompareDrawer() {
    const drawer = document.getElementById('compare-drawer');
    if (!drawer) return;

    if (window.compareList.length > 0) {
        drawer.classList.add('active');
    } else {
        drawer.classList.remove('active');
    }

    // Fill slots
    for (let i = 0; i < 3; i++) {
        const slot = document.getElementById(`compare-slot-${i}`);
        if (!slot) continue;

        if (i < window.compareList.length) {
            const car = CARS_DATABASE.find(c => c.id === window.compareList[i]);
            slot.innerHTML = `
                <div class="compare-slot-name">${car.brand} ${car.model}</div>
                <div class="compare-slot-remove" onclick="removeCompareSlot(${car.id})">
                    <i class="fas fa-times-circle"></i>
                </div>
            `;
            slot.classList.add('filled');
        } else {
            slot.innerHTML = `<div>Slot Empty</div>`;
            slot.classList.remove('filled');
        }
    }
}

function removeCompareSlot(carId) {
    const index = window.compareList.indexOf(carId);
    if (index !== -1) {
        window.compareList.splice(index, 1);
    }
    updateCompareDrawer();
    
    // Uncheck compare inputs/buttons if list updates
    const checkbox = document.getElementById(`compare-check-${carId}`);
    if (checkbox) checkbox.checked = false;
}

function openCompareModal() {
    if (window.compareList.length < 2) {
        showToast('Please select at least 2 cars to compare!', 'warning');
        return;
    }

    const modal = document.getElementById('compare-modal');
    const tableBody = document.getElementById('compare-table-body');
    if (!modal || !tableBody) return;

    const selectedCars = window.compareList.map(id => CARS_DATABASE.find(c => c.id === id));
    
    // Construct columns
    let html = `
        <tr>
            <th>Specification</th>
            ${selectedCars.map(car => `<th>${car.brand} ${car.model}</th>`).join('')}
        </tr>
        <tr>
            <td>Category</td>
            ${selectedCars.map(car => `<td>${car.category}</td>`).join('')}
        </tr>
        <tr>
            <td>Price Per Day</td>
            ${selectedCars.map(car => `<td class="price-value">$${car.pricePerDay}</td>`).join('')}
        </tr>
        <tr>
            <td>Fuel / Energy</td>
            ${selectedCars.map(car => `<td>${car.fuel}</td>`).join('')}
        </tr>
        <tr>
            <td>Transmission</td>
            ${selectedCars.map(car => `<td>${car.transmission}</td>`).join('')}
        </tr>
        <tr>
            <td>Seats Capacity</td>
            ${selectedCars.map(car => `<td>${car.seats} Passengers</td>`).join('')}
        </tr>
        <tr>
            <td>Engine / Output</td>
            ${selectedCars.map(car => `<td>${car.engine}</td>`).join('')}
        </tr>
        <tr>
            <td>Performance Rating</td>
            ${selectedCars.map(car => `<td>⭐ ${car.rating} (${car.reviewsCount} reviews)</td>`).join('')}
        </tr>
        <tr>
            <td>GPS Navigation</td>
            ${selectedCars.map(car => car.features.includes('GPS Navigation') ? 
                `<td class="compare-feature-check"><i class="fas fa-check"></i></td>` : 
                `<td class="compare-feature-cross"><i class="fas fa-times"></i></td>`).join('')}
        </tr>
        <tr>
            <td>Autopilot / Drive Assist</td>
            ${selectedCars.map(car => (car.features.includes('Autopilot') || car.safety.includes('Adaptive Cruise Control')) ? 
                `<td class="compare-feature-check"><i class="fas fa-check"></i></td>` : 
                `<td class="compare-feature-cross"><i class="fas fa-times"></i></td>`).join('')}
        </tr>
    `;

    tableBody.innerHTML = html;
    modal.classList.add('active');
}

function closeCompareModal() {
    const modal = document.getElementById('compare-modal');
    if (modal) modal.classList.remove('active');
}

/* ==========================================
   CAR DETAILS MODAL / PREVIEW
   ========================================== */
function openCarDetailsModal(carId) {
    const car = CARS_DATABASE.find(c => c.id === carId);
    if (!car) return;

    const modal = document.getElementById('details-modal');
    const container = document.getElementById('details-modal-content');
    if (!modal || !container) return;

    // Reset current active thumbnail state
    window.currentDetailsImageIndex = 0;
    window.detailsCarImages = car.images;

    const specsHTML = Object.entries({
        'Model Year': car.year,
        'Engine/Motor': car.engine,
        'Fuel Type': car.fuel,
        'Transmission': car.transmission,
        'Seating Capacity': `${car.seats} Seats`,
        'Fuel Economy/Range': car.mileage
    }).map(([label, val]) => `
        <div class="details-spec-row">
            <span class="details-spec-label">${label}</span>
            <span class="details-spec-val">${val}</span>
        </div>
    `).join('');

    const featuresHTML = car.features.map(f => `
        <div class="details-feature-item">
            <i class="fas fa-check-circle"></i>
            <span>${f}</span>
        </div>
    `).join('');

    const safetyHTML = car.safety.map(s => `
        <div class="details-feature-item" style="background-color:rgba(79,70,229,0.05)">
            <i class="fas fa-shield-alt" style="color:var(--primary)"></i>
            <span>${s}</span>
        </div>
    `).join('');

    const thumbnailsHTML = car.images.map((img, index) => `
        <div class="gallery-thumb ${index === 0 ? 'active' : ''}" onclick="switchDetailsImage(${index}, this)">
            <img src="${img}" alt="Car angle">
        </div>
    `).join('');

    container.innerHTML = `
        <div class="details-grid">
            <div class="details-gallery">
                <div class="gallery-main-img" onclick="zoomDetailsImage()">
                    <img id="details-main-view" src="${car.images[0]}" alt="${car.brand}">
                </div>
                <div class="gallery-thumbnails">
                    ${thumbnailsHTML}
                </div>
            </div>
            <div class="details-info">
                <span class="section-badge">${car.category}</span>
                <h2>${car.brand} ${car.model}</h2>
                <div class="car-rating">
                    <i class="fas fa-star"></i>
                    <span>${car.rating} (${car.reviewsCount} reviews)</span>
                </div>
                
                <div class="details-info-specs">
                    <h4>Vehicle Specifications</h4>
                    <div class="details-specs-list">
                        ${specsHTML}
                    </div>
                </div>
                
                <div class="details-features">
                    <h4>Premium Features</h4>
                    <div class="details-features-grid">
                        ${featuresHTML}
                    </div>
                </div>

                <div class="details-features">
                    <h4>Safety Technology</h4>
                    <div class="details-features-grid">
                        ${safetyHTML}
                    </div>
                </div>

                <div class="car-price-book" style="padding-top: 1.5rem; border-top: 1px solid var(--border-color)">
                    <div class="car-price">
                        <span class="price-value">$${car.pricePerDay}</span>
                        <span class="price-unit">/ Day</span>
                    </div>
                    <button class="btn-card-book" style="padding: 0.8rem 1.5rem" onclick="bookCarRedirect(${car.id})">
                        Rent This Car <i class="fas fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        </div>
    `;

    modal.classList.add('active');
}

function closeDetailsModal() {
    const modal = document.getElementById('details-modal');
    if (modal) modal.classList.remove('active');
}

function switchDetailsImage(index, element) {
    window.currentDetailsImageIndex = index;
    const view = document.getElementById('details-main-view');
    if (view && window.detailsCarImages) {
        view.src = window.detailsCarImages[index];
    }
    document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
    if (element) element.classList.add('active');
}

function zoomDetailsImage() {
    const view = document.getElementById('details-main-view');
    const preview = document.getElementById('fullscreen-preview');
    const zoomImg = document.getElementById('fullscreen-img');
    if (view && preview && zoomImg) {
        zoomImg.src = view.src;
        preview.style.display = 'flex';
    }
}

function closeFullscreenPreview() {
    const preview = document.getElementById('fullscreen-preview');
    if (preview) preview.style.display = 'none';
}

function bookCarRedirect(carId) {
    localStorage.setItem('selected-car-draft', carId);
    window.location.href = window.location.pathname.includes('pages/') ? 'booking.html' : 'pages/booking.html';
}

/* ==========================================
   BOOKING & CALCULATION LOGIC
   ========================================== */
function initBookingForm() {
    const carSelect = document.getElementById('booking-car-select');
    if (!carSelect) return;

    // Populate car options
    carSelect.innerHTML = '<option value="">-- Choose Car --</option>';
    CARS_DATABASE.forEach(car => {
        carSelect.innerHTML += `<option value="${car.id}" ${!car.available ? 'disabled' : ''}>${car.brand} ${car.model} ($${car.pricePerDay}/day) ${!car.available ? '[Unavailable]' : ''}</option>`;
    });

    // Check if we redirect from catalog
    const draftCarId = localStorage.getItem('selected-car-draft');
    if (draftCarId) {
        carSelect.value = draftCarId;
        localStorage.removeItem('selected-car-draft');
    }

    // Set Min Date values for Pickups to prevent past dates selection
    const pickupDateInput = document.getElementById('pickup-date');
    const returnDateInput = document.getElementById('return-date');
    const todayStr = new Date().toISOString().split('T')[0];
    
    if (pickupDateInput) pickupDateInput.min = todayStr;
    if (returnDateInput) returnDateInput.min = todayStr;

    // Event listeners
    [carSelect, pickupDateInput, returnDateInput, document.getElementById('insurance-check')].forEach(element => {
        if (element) {
            element.addEventListener('change', calculateBookingPrice);
        }
    });

    // Populate other form fields if we have booking draft draft
    const formDraft = JSON.parse(localStorage.getItem('booking-form-draft'));
    if (formDraft) {
        Object.entries(formDraft).forEach(([name, val]) => {
            const field = document.getElementById(name);
            if (field) field.value = val;
        });
    }

    calculateBookingPrice();
}

function calculateBookingPrice() {
    const carId = parseInt(document.getElementById('booking-car-select')?.value);
    const pickupStr = document.getElementById('pickup-date')?.value;
    const returnStr = document.getElementById('return-date')?.value;
    const insChecked = document.getElementById('insurance-check')?.checked;

    const resultBox = document.getElementById('calc-summary-panel');
    const calcIntro = document.getElementById('calc-intro-text');
    if (!resultBox) return;

    if (!carId || !pickupStr || !returnStr) {
        resultBox.style.display = 'none';
        if (calcIntro) calcIntro.style.display = 'block';
        return;
    }

    const car = CARS_DATABASE.find(c => c.id === carId);
    if (!car) return;

    if (calcIntro) calcIntro.style.display = 'none';
    resultBox.style.display = 'block';

    // Calculate dates
    const pickupDate = new Date(pickupStr);
    const returnDate = new Date(returnStr);
    const diffTime = returnDate.getTime() - pickupDate.getTime();
    
    let days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (days < 0) days = 0;

    // Prices calculation
    const basePrice = car.pricePerDay * days;
    const insuranceFee = insChecked ? INSURANCE_DAILY_RATE * days : 0;
    const taxes = (basePrice + insuranceFee) * TAX_RATE;
    
    // Dynamic Discount system (Weekend / long term discounts)
    let discount = 0;
    let appliedOffer = "";
    
    if (days >= 7) {
        discount = basePrice * 0.15; // 15% Long Term discount
        appliedOffer = "Long-Term Rental Discount (15%)";
    } else {
        // Check if weekend days involved (Saturday=6, Sunday=0)
        let hasWeekend = false;
        let scanDate = new Date(pickupDate);
        while (scanDate <= returnDate) {
            if (scanDate.getDay() === 0 || scanDate.getDay() === 6) {
                hasWeekend = true;
                break;
            }
            scanDate.setDate(scanDate.getDate() + 1);
        }
        if (hasWeekend && days >= 2) {
            discount = basePrice * 0.1; // 10% Weekend discount
            appliedOffer = "Weekend Special Discount (10%)";
        }
    }

    const total = basePrice + insuranceFee + taxes - discount;

    // Render calculator panel HTML elements
    document.getElementById('calc-brand-model').innerText = `${car.brand} ${car.model}`;
    document.getElementById('calc-img').src = car.images[0];
    document.getElementById('calc-category').innerText = car.category;
    document.getElementById('calc-rate').innerText = `$${car.pricePerDay}/day`;

    document.getElementById('calc-val-days').innerText = `${days} Days`;
    document.getElementById('calc-val-base').innerText = `$${basePrice.toFixed(2)}`;
    document.getElementById('calc-val-insurance').innerText = `$${insuranceFee.toFixed(2)}`;
    document.getElementById('calc-val-taxes').innerText = `$${taxes.toFixed(2)}`;
    
    const discRow = document.getElementById('calc-row-discount');
    if (discount > 0) {
        discRow.style.display = 'flex';
        document.getElementById('calc-val-discount').innerText = `-$${discount.toFixed(2)}`;
        document.getElementById('calc-offer-badge').innerText = appliedOffer;
        document.getElementById('calc-offer-badge').style.display = 'inline-block';
    } else {
        discRow.style.display = 'none';
        document.getElementById('calc-offer-badge').style.display = 'none';
    }

    document.getElementById('calc-val-total').innerText = `$${total.toFixed(2)}`;
}

function handleBookingSubmit(event) {
    event.preventDefault();
    
    // Form Inputs
    const fields = ['cust-name', 'cust-email', 'cust-phone', 'pickup-loc', 'pickup-date', 'pickup-time', 'return-date', 'return-time', 'booking-car-select'];
    let isValid = true;

    // Hide previous error flags
    document.querySelectorAll('.form-error').forEach(e => e.style.display = 'none');

    // Required fields check
    fields.forEach(f => {
        const input = document.getElementById(f);
        if (input && !input.value.trim()) {
            const err = document.getElementById(`err-${f}`);
            if (err) {
                err.innerText = 'This field is required.';
                err.style.display = 'block';
            }
            isValid = false;
        }
    });

    if (!isValid) {
        showToast('Please fill out all required fields!', 'danger');
        return;
    }

    // Check specific Validations
    const email = document.getElementById('cust-email').value;
    const phone = document.getElementById('cust-phone').value;
    const pickupDateStr = document.getElementById('pickup-date').value;
    const returnDateStr = document.getElementById('return-date').value;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        const err = document.getElementById('err-cust-email');
        if (err) {
            err.innerText = 'Please enter a valid email address.';
            err.style.display = 'block';
        }
        isValid = false;
    }

    const phoneRegex = /^[0-9+\s-]{10,15}$/;
    if (!phoneRegex.test(phone)) {
        const err = document.getElementById('err-cust-phone');
        if (err) {
            err.innerText = 'Enter a valid phone number (minimum 10 digits).';
            err.style.display = 'block';
        }
        isValid = false;
    }

    const pickupDate = new Date(pickupDateStr);
    const returnDate = new Date(returnDateStr);

    if (pickupDate < new Date().setHours(0,0,0,0)) {
        const err = document.getElementById('err-pickup-date');
        if (err) {
            err.innerText = 'Pickup date cannot be in the past.';
            err.style.display = 'block';
        }
        isValid = false;
    }

    if (returnDate <= pickupDate) {
        const err = document.getElementById('err-return-date');
        if (err) {
            err.innerText = 'Return date must be at least 1 day after pickup date.';
            err.style.display = 'block';
        }
        isValid = false;
    }

    if (!isValid) {
        showToast('Validation errors occurred.', 'danger');
        return;
    }

    // Capture fields values for booking persistence draft
    const draftData = {};
    fields.forEach(f => {
        const val = document.getElementById(f).value;
        draftData[f] = val;
    });
    localStorage.setItem('booking-form-draft', JSON.stringify(draftData));

    // Confirm Booking!
    const carId = parseInt(document.getElementById('booking-car-select').value);
    const car = CARS_DATABASE.find(c => c.id === carId);

    // Dynamic Calculate Invoice
    const days = Math.ceil((returnDate.getTime() - pickupDate.getTime()) / (1000 * 60 * 60 * 24));
    const basePrice = car.pricePerDay * days;
    const insuranceFee = document.getElementById('insurance-check').checked ? INSURANCE_DAILY_RATE * days : 0;
    const taxes = (basePrice + insuranceFee) * TAX_RATE;
    let discount = 0;
    if (days >= 7) discount = basePrice * 0.15;
    else if (days >= 2) discount = basePrice * 0.1; // estimate
    const total = basePrice + insuranceFee + taxes - discount;

    // Show Confirmation popup modal
    const confirmModal = document.getElementById('booking-confirm-modal');
    if (confirmModal) {
        const summaryPanel = document.getElementById('confirm-summary-panel');
        if (summaryPanel) {
            summaryPanel.innerHTML = `
                <div style="text-align: center; margin-bottom: 1.5rem;">
                    <i class="fas fa-check-circle" style="font-size: 4rem; color: var(--success);"></i>
                    <h3 style="margin-top: 1rem; font-size: 1.6rem;">Booking Confirmed Successfully</h3>
                    <p style="color: var(--text-muted)">Your order ticket has been processed.</p>
                </div>
                <div style="background-color: var(--bg-tertiary); padding: 1.5rem; border-radius: var(--radius-md); font-size: 0.95rem;">
                    <p><strong>Customer Name:</strong> ${document.getElementById('cust-name').value}</p>
                    <p><strong>Rented Car:</strong> ${car.brand} ${car.model} (${car.year})</p>
                    <p><strong>Pickup Details:</strong> ${document.getElementById('pickup-loc').value} | ${pickupDateStr} @ ${document.getElementById('pickup-time').value}</p>
                    <p><strong>Return Date:</strong> ${returnDateStr} @ ${document.getElementById('return-time').value}</p>
                    <p><strong>Rental Duration:</strong> ${days} days</p>
                    <p style="border-top: 1px dashed var(--border-color); margin-top: 0.75rem; padding-top: 0.75rem; font-size: 1.15rem; font-weight: 800;">
                        <strong>Total Charged:</strong> $${total.toFixed(2)}
                    </p>
                </div>
            `;
        }
        confirmModal.classList.add('active');
        showToast('Booking Successful! ✔', 'success');

        // Clear booking draft upon success
        localStorage.removeItem('booking-form-draft');
        event.target.reset();
        calculateBookingPrice();
    }
}

function closeConfirmModal() {
    const confirmModal = document.getElementById('booking-confirm-modal');
    if (confirmModal) confirmModal.classList.remove('active');
}

/* ==========================================
   CATALOG FILTERING & POPULATION ENGINE
   ========================================== */
function initCatalogFilters() {
    const searchInput = document.getElementById('catalog-search-bar');
    const brandSelect = document.getElementById('filter-brand');
    const fuelSelect = document.getElementById('filter-fuel');
    const seatsSelect = document.getElementById('filter-seats');
    const ratingSelect = document.getElementById('filter-rating');
    const priceSlider = document.getElementById('filter-price-range');

    // Bind filters
    [searchInput, brandSelect, fuelSelect, seatsSelect, ratingSelect, priceSlider].forEach(element => {
        if (element) {
            element.addEventListener('input', renderCatalog);
            element.addEventListener('change', renderCatalog);
        }
    });

    // Category check boxes
    const checkBoxes = document.querySelectorAll('.category-check');
    checkBoxes.forEach(box => {
        box.addEventListener('change', renderCatalog);
    });

    // Availability filter radio
    const availRadio = document.querySelectorAll('input[name="filter-avail"]');
    availRadio.forEach(radio => {
        radio.addEventListener('change', renderCatalog);
    });

    // Set Slider labels dynamically
    if (priceSlider) {
        priceSlider.addEventListener('input', () => {
            const label = document.getElementById('filter-price-label');
            if (label) label.innerText = `$${priceSlider.value}`;
        });
    }

    // Pre-populate last search query from localStorage if exists
    const lastSearch = localStorage.getItem('last-search-query');
    if (lastSearch && searchInput) {
        searchInput.value = lastSearch;
    }

    // Initial render
    renderCatalog();
}

function renderCatalog() {
    const grid = document.getElementById('catalog-cars-grid');
    if (!grid) return;

    // Collect query values
    const query = document.getElementById('catalog-search-bar')?.value.toLowerCase().trim() || "";
    const brand = document.getElementById('filter-brand')?.value || "";
    const fuel = document.getElementById('filter-fuel')?.value || "";
    const seats = document.getElementById('filter-seats')?.value || "";
    const rating = parseFloat(document.getElementById('filter-rating')?.value || 0);
    const maxPrice = parseFloat(document.getElementById('filter-price-range')?.value || 300);

    // Save current search to local storage
    if (query) {
        localStorage.setItem('last-search-query', query);
    }

    // Categories array selected
    const activeCategories = [];
    document.querySelectorAll('.category-check:checked').forEach(box => {
        activeCategories.push(box.value);
    });

    // Availability status selected
    let availStatus = "all";
    document.querySelectorAll('input[name="filter-avail"]:checked').forEach(radio => {
        availStatus = radio.value;
    });

    // Perform sorting
    const sortBy = document.getElementById('catalog-sort-select')?.value || 'recommended';

    // Filtering logic loop
    let filteredCars = CARS_DATABASE.filter(car => {
        // Name / Brand match
        if (query) {
            const matchesQuery = car.brand.toLowerCase().includes(query) || car.model.toLowerCase().includes(query);
            if (!matchesQuery) return false;
        }

        // Brand dropdown match
        if (brand && car.brand !== brand) return false;

        // Fuel Type match
        if (fuel && car.fuel !== fuel) return false;

        // Seats match
        if (seats) {
            if (seats === '5+' && car.seats < 5) return false;
            if (seats === '7' && car.seats !== 7) return false;
            if (seats === '2' && car.seats !== 2) return false;
        }

        // Rating match
        if (rating && car.rating < rating) return false;

        // Price range match
        if (car.pricePerDay > maxPrice) return false;

        // Categories check
        if (activeCategories.length > 0) {
            const matchesCat = activeCategories.includes(car.category) || activeCategories.includes(car.secondaryCategory);
            if (!matchesCat) return false;
        }

        // Availability check
        if (availStatus === 'available' && !car.available) return false;
        if (availStatus === 'unavailable' && car.available) return false;

        return true;
    });

    // Sort output data
    if (sortBy === 'price-low') {
        filteredCars.sort((a, b) => a.pricePerDay - b.pricePerDay);
    } else if (sortBy === 'price-high') {
        filteredCars.sort((a, b) => b.pricePerDay - a.pricePerDay);
    } else if (sortBy === 'rating') {
        filteredCars.sort((a, b) => b.rating - a.rating);
    }

    // Render count
    const countLabel = document.getElementById('catalog-results-count-label');
    if (countLabel) countLabel.innerText = `${filteredCars.length} cars found`;

    // Render Cards in Grid
    if (filteredCars.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 4rem 1rem;">
                <i class="fas fa-car-crash" style="font-size: 3rem; color: var(--text-muted); margin-bottom:1rem;"></i>
                <h3>No Cars Matching Your Filters</h3>
                <p style="color:var(--text-muted)">Try adjusting your search criteria or resetting filters.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = filteredCars.map(car => {
        const isFav = isFavorite(car.id);
        const inCompare = window.compareList.includes(car.id);

        return `
            <div class="car-card reveal slide-up active">
                <div class="car-image-container">
                    <span class="car-badge-category">${car.category}</span>
                    <button class="car-card-fav ${isFav ? 'active' : ''}" onclick="toggleFavorite(${car.id}, this)">
                        <i class="fas fa-heart"></i>
                    </button>
                    <img src="${car.images[0]}" alt="${car.brand} ${car.model}">
                </div>
                <div class="car-info">
                    <div class="car-brand-model">
                        <span class="availability-flag ${car.available ? 'available' : 'unavailable'}">
                            ${car.available ? 'Available' : 'Rented Out'}
                        </span>
                        <h3 style="margin-top: 0.5rem">${car.brand} ${car.model}</h3>
                    </div>
                    <div class="car-rating">
                        <i class="fas fa-star"></i>
                        <span>${car.rating} (${car.reviewsCount} reviews)</span>
                    </div>
                    
                    <div class="car-specs-grid">
                        <div class="spec-item"><i class="fas fa-gas-pump"></i> ${car.fuel}</div>
                        <div class="spec-item"><i class="fas fa-cog"></i> ${car.transmission}</div>
                        <div class="spec-item"><i class="fas fa-users"></i> ${car.seats} Seats</div>
                        <div class="spec-item"><i class="fas fa-tachometer-alt"></i> ${car.mileage}</div>
                    </div>
                    
                    <div style="margin-bottom: 1rem;">
                        <label class="control">
                            <input type="checkbox" id="compare-check-${car.id}" ${inCompare ? 'checked' : ''} onchange="toggleCompare(${car.id})">
                            <span class="control-indicator"></span>
                            Add to Compare
                        </label>
                    </div>

                    <div class="car-price-book">
                        <div class="car-price">
                            <span class="price-value">$${car.pricePerDay}</span>
                            <span class="price-unit">/ Day</span>
                        </div>
                    </div>

                    <div class="car-actions">
                        <button class="btn-card-details" onclick="openCarDetailsModal(${car.id})">View Specs</button>
                        <button class="btn-card-book" ${!car.available ? 'disabled style="background:var(--text-muted); cursor:not-allowed;"' : ''} onclick="bookCarRedirect(${car.id})">Book Now</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

/* ==========================================
   INDEX/HOME DYNAMIC UTILITIES
   ========================================== */
function initFeaturedCars() {
    const container = document.getElementById('featured-cars-grid');
    if (!container) return;

    // Pick top 3 rated cars
    const topCars = CARS_DATABASE.slice(0, 3);
    
    container.innerHTML = topCars.map(car => {
        const isFav = isFavorite(car.id);
        return `
            <div class="car-card reveal slide-up">
                <div class="car-image-container">
                    <span class="car-badge-category">${car.category}</span>
                    <button class="car-card-fav ${isFav ? 'active' : ''}" onclick="toggleFavorite(${car.id}, this)">
                        <i class="fas fa-heart"></i>
                    </button>
                    <img src="${car.images[0]}" alt="${car.brand} ${car.model}">
                </div>
                <div class="car-info">
                    <div class="car-brand-model">
                        <h3 style="margin-top: 0.25rem">${car.brand} ${car.model}</h3>
                    </div>
                    <div class="car-rating">
                        <i class="fas fa-star"></i>
                        <span>${car.rating} (${car.reviewsCount} reviews)</span>
                    </div>
                    <div class="car-specs-grid">
                        <div class="spec-item"><i class="fas fa-gas-pump"></i> ${car.fuel}</div>
                        <div class="spec-item"><i class="fas fa-cog"></i> ${car.transmission}</div>
                        <div class="spec-item"><i class="fas fa-users"></i> ${car.seats} Seats</div>
                        <div class="spec-item"><i class="fas fa-tachometer-alt"></i> ${car.mileage}</div>
                    </div>
                    <div class="car-price-book">
                        <div class="car-price">
                            <span class="price-value">$${car.pricePerDay}</span>
                            <span class="price-unit">/ Day</span>
                        </div>
                    </div>
                    <div class="car-actions">
                        <button class="btn-card-details" onclick="openCarDetailsModal(${car.id})">Specs</button>
                        <button class="btn-card-book" onclick="bookCarRedirect(${car.id})">Book Now</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

/* Review / Testimonials Slider Controls */
let currentReviewIndex = 0;
function moveReviewSlide(direction) {
    const slider = document.querySelector('.reviews-slider');
    const slides = document.querySelectorAll('.review-slide');
    if (!slider || slides.length === 0) return;

    currentReviewIndex += direction;

    if (currentReviewIndex < 0) {
        currentReviewIndex = slides.length - 1;
    } else if (currentReviewIndex >= slides.length) {
        currentReviewIndex = 0;
    }

    slider.style.transform = `translateX(-${currentReviewIndex * 100}%)`;
}

/* FAQ Accordion Click Listeners */
function initFAQAccordions() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const btn = item.querySelector('.faq-question-btn');
        if (btn) {
            btn.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                faqItems.forEach(i => i.classList.remove('active'));
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        }
    });
}

/* Home Quick Search Redirect */
function handleHomeSearchSubmit(event) {
    event.preventDefault();
    const brand = document.getElementById('home-search-brand')?.value || "";
    const type = document.getElementById('home-search-type')?.value || "";

    if (brand || type) {
        // Pre-fill filter flags in localStorage
        localStorage.setItem('home-search-brand-draft', brand);
        localStorage.setItem('home-search-type-draft', type);
    }
    window.location.href = 'pages/cars.html';
}

function checkHomeSearchRedirects() {
    const brand = localStorage.getItem('home-search-brand-draft');
    const type = localStorage.getItem('home-search-type-draft');

    if (brand || type) {
        const brandSelect = document.getElementById('filter-brand');
        if (brandSelect && brand) brandSelect.value = brand;

        if (type) {
            const checkbox = document.querySelector(`.category-check[value="${type}"]`);
            if (checkbox) checkbox.checked = true;
        }

        localStorage.removeItem('home-search-brand-draft');
        localStorage.removeItem('home-search-type-draft');
    }
}

/* Contact form Message Confirmation */
function handleContactSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const message = document.getElementById('contact-message').value;

    if (!name || !email || !message) {
        showToast('Please fill out all fields in the contact form.', 'danger');
        return;
    }

    showToast('Your message has been sent successfully! We will contact you soon.', 'success');
    event.target.reset();
}

/* Promotion Code Copy Utility */
function copyPromoCode(code, element) {
    navigator.clipboard.writeText(code).then(() => {
        showToast(`Promo code "${code}" copied to clipboard!`, 'success');
        if (element) {
            const originalText = element.innerText;
            element.innerText = 'COPIED!';
            setTimeout(() => {
                element.innerText = originalText;
            }, 2000);
        }
    }).catch(err => {
        showToast('Failed to copy promo code.', 'danger');
    });
}

// Expose functions globally for inline HTML event handlers and inline scripts
window.createCarSVG = createCarSVG;
window.toggleBackToTopButton = toggleBackToTopButton;
window.highlightActiveSection = highlightActiveSection;
window.revealOnScroll = revealOnScroll;
window.showToast = showToast;
window.toggleFavorite = toggleFavorite;
window.isFavorite = isFavorite;
window.toggleCompare = toggleCompare;
window.updateCompareDrawer = updateCompareDrawer;
window.removeCompareSlot = removeCompareSlot;
window.openCompareModal = openCompareModal;
window.closeCompareModal = closeCompareModal;
window.openCarDetailsModal = openCarDetailsModal;
window.closeDetailsModal = closeDetailsModal;
window.switchDetailsImage = switchDetailsImage;
window.zoomDetailsImage = zoomDetailsImage;
window.closeFullscreenPreview = closeFullscreenPreview;
window.bookCarRedirect = bookCarRedirect;
window.initBookingForm = initBookingForm;
window.calculateBookingPrice = calculateBookingPrice;
window.handleBookingSubmit = handleBookingSubmit;
window.closeConfirmModal = closeConfirmModal;
window.initCatalogFilters = initCatalogFilters;
window.renderCatalog = renderCatalog;
window.initFeaturedCars = initFeaturedCars;
window.moveReviewSlide = moveReviewSlide;
window.initFAQAccordions = initFAQAccordions;
window.handleHomeSearchSubmit = handleHomeSearchSubmit;
window.checkHomeSearchRedirects = checkHomeSearchRedirects;
window.handleContactSubmit = handleContactSubmit;
window.copyPromoCode = copyPromoCode;

