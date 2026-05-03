/* ========================================
   VisionOptic - JavaScript Functionality
   ======================================== */

// Product Data (15 products)
const products = [
    {
        id: 1,
        name: "Classic Aviator",
        category: "sunglasses",
        gender: "pria",
        price: 899000,
        originalPrice: 1199000,
        image: "https://i.pinimg.com/736x/15/7d/c8/157dc8a97de13d97900466fcf3d16723.jpg",
        badge: "bestseller",
        rating: 4.9,
        reviews: 128,
        description: "Kacamata aviator klasik dengan frame titanium ringan dan lensa polarized UV400."
    },
    {
        id: 2,
        name: "Modern Round",
        category: "frame",
        gender: "wanita",
        price: 650000,
        originalPrice: null,
        image: "https://i.pinimg.com/736x/54/ca/36/54ca3625e8515551152afcc62b2aa0be.jpg",
        badge: "new",
        rating: 4.7,
        reviews: 85,
        description: "Frame bulat modern dengan desain minimalis, cocok untuk wajah oval dan kotak."
    },
    {
        id: 3,
        name: "Sport Pro",
        category: "sunglasses",
        gender: "pria",
        price: 1250000,
        originalPrice: 1500000,
        image: "https://i.pinimg.com/1200x/86/c5/0d/86c50dfb7039a4be3dcea49c529621b2.jpg",
        badge: "sale",
        rating: 4.8,
        reviews: 92,
        description: "Kacamata olahraga dengan grip anti-slip dan lensa anti-glare untuk aktivitas outdoor."
    },
    {
        id: 4,
        name: "Elegant Cat Eye",
        category: "frame",
        gender: "wanita",
        price: 789000,
        originalPrice: null,
        image: "https://i.pinimg.com/736x/6a/05/51/6a05513279b5ef67e0262ef395fb513f.jpg",
        badge: "bestseller",
        rating: 4.9,
        reviews: 156,
        description: "Frame cat eye elegan dengan aksen kristal, sempurna untuk tampilan feminin."
    },
    {
        id: 5,
        name: "Retro Square",
        category: "sunglasses",
        gender: "pria",
        price: 599000,
        originalPrice: 750000,
        image: "https://i.pinimg.com/736x/1e/2c/05/1e2c05645eff70cc9aa6bf588e1a0b48.jpg",
        badge: "sale",
        rating: 4.6,
        reviews: 73,
        description: "Desain retro square dengan frame acetate berkualitas tinggi dan engsel fleksibel."
    },
    {
        id: 6,
        name: "Minimalist Wire",
        category: "frame",
        gender: "wanita",
        price: 450000,
        originalPrice: null,
        image: "https://i.pinimg.com/736x/79/71/ef/7971efe50a0d18c4b24d91cedbae4b3f.jpg",
        badge: "new",
        rating: 4.5,
        reviews: 48,
        description: "Frame wire tipis dengan bobot ultra ringan, nyaman untuk penggunaan sehari-hari."
    },
    {
        id: 7,
        name: "Polarized Driver",
        category: "sunglasses",
        gender: "pria",
        price: 1100000,
        originalPrice: null,
        image: "https://i.pinimg.com/1200x/73/4d/0f/734d0fb5dd502d5d9aa30fdb4c4d182a.jpg",
        badge: null,
        rating: 4.8,
        reviews: 134,
        description: "Kacamata khusus mengemudi dengan lensa polarized anti-silau dan anti-fatigue."
    },
    {
        id: 8,
        name: "Vintage Oversized",
        category: "sunglasses",
        gender: "wanita",
        price: 750000,
        originalPrice: 950000,
        image: "https://i.pinimg.com/1200x/54/2a/af/542aafb5fefe8406ea3668be60d9b74d.jpg",
        badge: "sale",
        rating: 4.7,
        reviews: 89,
        description: "Kacamata oversized vintage dengan lensa gradient, trendi dan melindungi mata maksimal."
    },
    {
        id: 9,
        name: "Titanium Professional",
        category: "frame",
        gender: "pria",
        price: 1350000,
        originalPrice: null,
        image: "https://i.pinimg.com/1200x/eb/b3/49/ebb34992c86ca9edf94c8d3cb13b7970.jpg",
        badge: "new",
        rating: 4.9,
        reviews: 67,
        description: "Frame titanium premium dengan desain profesional, ringan dan tahan lama."
    },
    {
        id: 10,
        name: "Color Block",
        category: "frame",
        gender: "wanita",
        price: 520000,
        originalPrice: null,
        image: "https://i.pinimg.com/736x/22/fc/53/22fc53d275eafc38eb5b076a6a24c57a.jpg",
        badge: null,
        rating: 4.4,
        reviews: 56,
        description: "Frame dengan kombinasi warna bold, cocok untuk gaya kasual dan trendy."
    },
    {
        id: 11,
        name: "Blue Light Shield",
        category: "frame",
        gender: "unisex",
        price: 385000,
        originalPrice: 450000,
        image: "https://i.pinimg.com/736x/72/1c/8a/721c8a4070a954439651bbef0d9c7dd5.jpg",
        badge: "sale",
        rating: 4.8,
        reviews: 245,
        description: "Kacamata anti radiasi blue light untuk melindungi mata saat bekerja di depan layar."
    },
    {
        id: 12,
        name: "Wayfarer Classic",
        category: "sunglasses",
        gender: "pria",
        price: 799000,
        originalPrice: null,
        image: "https://i.pinimg.com/736x/02/42/7e/02427e24b8feb5c8c098d92d6b2e162a.jpg",
        badge: "bestseller",
        rating: 4.9,
        reviews: 189,
        description: "Iconic wayfarer dengan frame acetate dan lensa UV400, timeless style."
    },
    {
        id: 13,
        name: "Butterfly Chic",
        category: "sunglasses",
        gender: "wanita",
        price: 685000,
        originalPrice: null,
        image: "https://i.pinimg.com/1200x/80/36/91/8036912da12de1451c0e17c9e068657d.jpg",
        badge: "new",
        rating: 4.6,
        reviews: 72,
        description: "Desain butterfly yang chic dengan detail metal pada temple, statement piece."
    },
    {
        id: 14,
        name: "Rectangle Modern",
        category: "frame",
        gender: "pria",
        price: 575000,
        originalPrice: 725000,
        image: "https://image.made-in-china.com/365f3j00AaKqMJRhyZob/Model-Sederhana-Persegi-Panjang-Kacamata-Bingkai-Hitam-Clip-on-Kacamata-Penglihatan-Jernih-Ultem-Kacamata-Hitam.webp",
        badge: "sale",
        rating: 4.5,
        reviews: 63,
        description: "Frame kotak modern dengan kombinasi metal-acetate, profesional dan stylish."
    },
    {
        id: 15,
        name: "Hexagon Trend",
        category: "sunglasses",
        gender: "unisex",
        price: 925000,
        originalPrice: null,
        image: "https://i.pinimg.com/1200x/50/25/54/502554ec34264285eed953d2031c7bd5.jpg",
        badge: "new",
        rating: 4.7,
        reviews: 41,
        description: "Kacamata hexagon unik dengan lensa mirror, untuk tampilan yang berbeda."
    }
];

// Blog Data
const blogPosts = [
    {
        id: 1,
        title: "Tips Memilih Kacamata Sesuai Bentuk Wajah",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237e00c3?w=600&h=400&fit=crop",
        date: "15 Jan 2025",
        category: "Tips",
        excerpt: "Pelajari cara memilih frame kacamata yang sempurna untuk bentuk wajah Anda, dari oval hingga heart-shaped.",
        content: "Memilih kacamata yang tepat bukan hanya soal gaya, tapi juga kenyamanan dan fungsi..."
    },
    {
        id: 2,
        title: "Pentingnya Perlindungan UV untuk Kesehatan Mata",
        image: "https://images.unsplash.com/photo-1572635196237-14b3b48120ff?w=600&h=400&fit=crop",
        date: "10 Jan 2025",
        category: "Kesehatan",
        excerpt: "Pahami bahaya sinar UV dan mengapa kacamata dengan perlindungan UV400 sangat penting.",
        content: "Sinar ultraviolet (UV) dari matahari dapat menyebabkan berbagai masalah kesehatan mata..."
    },
    {
        id: 3,
        title: "Tren Kacamata 2025: Style Guide",
        image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=600&h=400&fit=crop",
        date: "5 Jan 2025",
        category: "Fashion",
        excerpt: "Update tren kacamata terkini yang akan mendominasi tahun 2025, dari retro hingga futuristic.",
        content: "Tahun 2025 menghadirkan berbagai tren kacamata menarik yang memadukan gaya klasik..."
    },
    {
        id: 4,
        title: "Cara Merawat Kacamata Agar Tahan Lama",
        image: "https://images.unsplash.com/photo-1574258495973-f260df2b4217?w=600&h=400&fit=crop",
        date: "28 Dec 2024",
        category: "Tips",
        excerpt: "Tips praktis membersihkan dan menyimpan kacamata dengan benar untuk menjaga kualitasnya.",
        content: "Kacamata yang dirawat dengan baik dapat bertahan hingga bertahun-tahun..."
    },
    {
        id: 5,
        title: "Blue Light Filter: Mitos atau Fakta?",
        image: "https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&h=400&fit=crop",
        date: "20 Dec 2024",
        category: "Kesehatan",
        excerpt: "Mengungkap kebenaran tentang kacamata anti blue light dan efektivitasnya.",
        content: "Di era digital, kita menghabiskan banyak waktu di depan layar gadget..."
    },
    {
        id: 6,
        title: "Perbedaan Lensa Single Vision dan Multifocal",
        image: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=600&h=400&fit=crop",
        date: "15 Dec 2024",
        category: "Edukasi",
        excerpt: "Panduan lengkap memahami jenis-jenis lensa kacamata sesuai kebutuhan penglihatan Anda.",
        content: "Memilih jenis lensa yang tepat sangat penting untuk kenyamanan penglihatan..."
    }
];

// Services Data
const services = [
    {
        id: 1,
        title: "Pemeriksaan Mata",
        description: "Pemeriksaan kesehatan mata lengkap dengan alat modern dan optometris berpengalaman.",
        icon: "fas fa-eye",
        price: "Gratis"
    },
    {
        id: 2,
        title: "Konsultasi Style",
        description: "Konsultasi personal untuk memilih frame yang sesuai dengan bentuk wajah dan gaya Anda.",
        icon: "fas fa-glasses",
        price: "Gratis"
    },
    {
        id: 3,
        title: "Pembuatan Lensa",
        description: "Pembuatan lensa custom sesuai resep dokter dengan teknologi digitally surfaced.",
        icon: "fas fa-cog",
        price: "Mulai Rp 200.000"
    },
    {
        id: 4,
        title: "Perbaikan Frame",
        description: "Layanan perbaikan dan penyesuaian frame untuk kenyamanan maksimal.",
        icon: "fas fa-tools",
        price: "Mulai Rp 50.000"
    },
    {
        id: 5,
        title: "Pembersihan Ultrasonic",
        description: "Pembersihan mendalam dengan teknologi ultrasonic untuk hasil maksimal.",
        icon: "fas fa-sparkles",
        price: "Rp 25.000"
    },
    {
        id: 6,
        title: "Garansi Produk",
        description: "Garansi frame dan lensa hingga 1 tahun untuk ketenangan pikiran Anda.",
        icon: "fas fa-shield-alt",
        price: "Termasuk"
    }
];

// Team Data
const teamMembers = [
    {
        name: "Dr. Ahmad Wijaya",
        role: "Optometris Senior",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop"
    },
    {
        name: "Sari Dewi, A.Md",
        role: "Optician",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop"
    },
    {
        name: "Budi Santoso",
        role: "Customer Relations",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop"
    },
    {
        name: "Maya Putri",
        role: "Style Consultant",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop"
    }
];

// Testimonials Data
const testimonials = [
    {
        name: "Rina Kusuma",
        role: "Pelanggan Setia",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
        rating: 5,
        text: "Pelayanan sangat memuaskan! Kacamata yang saya beli sangat nyaman dan stylenya cocok dengan wajah saya. Terima kasih VisionOptic!"
    },
    {
        name: "Andi Pratama",
        role: "Pengusaha",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
        rating: 5,
        text: "Proses pemeriksaan mata sangat profesional. Dr. Ahmad sangat detail dalam menjelaskan kondisi mata saya. Recommended!"
    },
    {
        name: "Dewi Anggraini",
        role: "Dokter",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf02805df?w=100&h=100&fit=crop",
        rating: 5,
        text: "Sudah 3 tahun beli kacamata di VisionOptic. Kualitas selalu terjaga dan harganya sangat reasonable untuk kualitas premium."
    },
    {
        name: "Fajar Nugroho",
        role: "Programmer",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
        rating: 5,
        text: "Kacamata anti blue light dari VisionOptic sangat membantu mengurangi kelelahan mata saat coding seharian. Top!"
    }
];

// DOM Elements
let navbar, hamburger, navMenu, productGrid, filterBtns;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Get DOM elements
    navbar = document.querySelector('.navbar');
    hamburger = document.querySelector('.hamburger');
    navMenu = document.querySelector('.nav-menu');
    productGrid = document.querySelector('.products-grid');
    filterBtns = document.querySelectorAll('.filter-btn');

    // Initialize all components
    initNavbar();
    initScrollAnimations();
    initMobileMenu();
    initProductFilter();
    renderProducts();
});

// Navbar scroll effect
function initNavbar() {
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Mobile menu toggle
function initMobileMenu() {
    if (!hamburger || !navMenu) return;

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Scroll animations using Intersection Observer
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');

                // Add staggered animation for children
                const children = entry.target.querySelectorAll('.stagger-item');
                children.forEach((child, index) => {
                    child.style.transitionDelay = `${index * 0.1}s`;
                    child.classList.add('animated');
                });
            }
        });
    }, observerOptions);

    // Observe all elements with animate-on-scroll class
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });

    // Also observe specific sections
    document.querySelectorAll('.feature-card, .service-card, .product-card, .blog-card, .team-card, .testimonial-card').forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

// Product filtering
function initProductFilter() {
    if (!filterBtns.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Filter products
            const filter = btn.dataset.filter;
            renderProducts(filter);
        });
    });
}

// Render products to grid
function renderProducts(filter = 'all') {
    if (!productGrid) return;

    let filteredProducts = products;

    if (filter !== 'all') {
        if (filter === 'pria' || filter === 'wanita') {
            filteredProducts = products.filter(p => p.gender === filter || p.gender === 'unisex');
        } else {
            filteredProducts = products.filter(p => p.category === filter);
        }
    }

    productGrid.innerHTML = filteredProducts.map((product, index) => `
    <div class="product-card animate-on-scroll fade-up stagger-${(index % 4) + 1}">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${product.badge ? `<span class="product-badge ${product.badge}">${product.badge === 'bestseller' ? 'Terlaris' : product.badge === 'new' ? 'Baru' : 'Diskon'}</span>` : ''}
        <div class="product-actions">
          <button class="action-btn" title="Tambah ke Wishlist" onclick="addToWishlist(${product.id})">
            <i class="far fa-heart"></i>
          </button>
          <button class="action-btn" title="Quick View" onclick="quickView(${product.id})">
            <i class="far fa-eye"></i>
          </button>
        </div>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category === 'frame' ? 'Frame' : 'Sunglasses'} - ${product.gender}</span>
        <h4>${product.name}</h4>
        <div class="product-price">
          <span class="price-current">Rp ${product.price.toLocaleString('id-ID')}</span>
          ${product.originalPrice ? `<span class="price-original">Rp ${product.originalPrice.toLocaleString('id-ID')}</span>` : ''}
        </div>
        <div class="product-rating">
          <span class="stars">${renderStars(product.rating)}</span>
          <span class="rating-count">(${product.reviews})</span>
        </div>
      </div>
    </div>
  `).join('');

    // Re-initialize scroll animations for new products
    setTimeout(initScrollAnimations, 100);
}

// Render star rating
function renderStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i - 0.5 <= rating) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Testimonials slider
function initTestimonialsSlider() {
    const track = document.querySelector('.testimonials-track');
    if (!track) return;

    // Render testimonials
    track.innerHTML = testimonials.map(t => `
    <div class="testimonial-card">
      <div class="testimonial-stars">
        ${renderStars(t.rating)}
      </div>
      <div class="testimonial-content">
        <p>"${t.text}"</p>
      </div>
      <div class="testimonial-author">
        <div class="author-avatar">
          <img src="${t.avatar}" alt="${t.name}">
        </div>
        <div class="author-info">
          <h5>${t.name}</h5>
          <span>${t.role}</span>
        </div>
      </div>
    </div>
  `).join('');

    // Auto slide
    let currentSlide = 0;
    const cards = track.querySelectorAll('.testimonial-card');
    const totalSlides = cards.length;

    if (window.innerWidth > 992) {
        setInterval(() => {
            currentSlide = (currentSlide + 1) % totalSlides;
            const slideWidth = cards[0].offsetWidth + 32; // card width + gap
            track.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
        }, 5000);
    }
}

// Utility functions
function addToWishlist(productId) {
    showToast('success', 'Produk ditambahkan ke wishlist!');
}

function quickView(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        alert(`${product.name}\n\n${product.description}\n\nHarga: Rp ${product.price.toLocaleString('id-ID')}`);
    }
}

function showToast(type, message) {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    // Create new toast
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
    <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
    <span>${message}</span>
  `;

    document.body.appendChild(toast);

    // Show toast
    setTimeout(() => toast.classList.add('show'), 100);

    // Hide and remove toast
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Form validation
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;

    const inputs = form.querySelectorAll('[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
        } else {
            input.classList.remove('error');
        }
    });

    return isValid;
}

// Booking form handler
function handleBooking(event) {
    event.preventDefault();

    const form = event.target;
    const formData = new FormData(form);

    // Simulate form submission
    showToast('success', 'Booking berhasil! Kami akan menghubungi Anda segera.');
    form.reset();
}

// Contact form handler
function handleContact(event) {
    event.preventDefault();

    const form = event.target;
    const formData = new FormData(form);

    // Simulate form submission
    showToast('success', 'Pesan berhasil dikirim! Kami akan merespons segera.');
    form.reset();
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Counter animation
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString('id-ID');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString('id-ID');
        }
    }, 30);
}

// Initialize counters when in view
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = parseInt(entry.target.dataset.target);
            animateCounter(entry.target, target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(counter => {
    counterObserver.observe(counter);
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { products, blogPosts, services, teamMembers, testimonials };
}