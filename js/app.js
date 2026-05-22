/* ============================================
   CRIMSON BOWL — Main Application Script
   CB-2026 | Taste Beyond Limits
   ============================================ */

// ===========================
// MENU DATA
// ===========================
const menuItems = [
  {
    id: 1,
    name: "Dragon Fire Wings",
    category: "starters",
    price: 299,
    emoji: "🍗",
    image: "assets/wings.png",
    description: "Crispy wings tossed in our signature crimson dragon sauce with a fiery kick",
    rating: 4.8,
    badge: "popular",
    gradient: "food-gradient-1"
  },
  {
    id: 2,
    name: "Spicy Loaded Nachos",
    category: "starters",
    price: 249,
    emoji: "🫓",
    image: "assets/nachos.png",
    description: "Crunchy tortilla chips loaded with melted cheese, jalapeños, and salsa",
    rating: 4.6,
    badge: "new",
    gradient: "food-gradient-2"
  },
  {
    id: 3,
    name: "Flame-Grilled Seekh Kebab",
    category: "starters",
    price: 349,
    emoji: "🥙",
    image: "assets/kebab.png",
    description: "Tender minced meat kebabs with aromatic spices, grilled to smoky perfection",
    rating: 4.9,
    badge: "spicy",
    gradient: "food-gradient-3"
  },
  {
    id: 4,
    name: "Crimson Butter Chicken",
    category: "mains",
    price: 449,
    emoji: "🍛",
    image: "assets/butter_chicken.png",
    description: "Rich, creamy tomato curry with tender chicken pieces in our signature crimson gravy",
    rating: 4.9,
    badge: "popular",
    gradient: "food-gradient-1"
  },
  {
    id: 5,
    name: "Midnight Biryani",
    category: "mains",
    price: 399,
    emoji: "🍚",
    image: "assets/midnight biriyanui.jpg",
    description: "Aromatic basmati rice layered with spiced meat, saffron, and caramelized onions",
    rating: 4.8,
    badge: "popular",
    gradient: "food-gradient-5"
  },
  {
    id: 6,
    name: "Inferno Paneer Tikka",
    category: "mains",
    price: 379,
    emoji: "🧀",
    image: "assets/infernopanner tikka.jpg",
    description: "Charred cottage cheese cubes with fiery tandoori marinade and bell peppers",
    rating: 4.7,
    badge: "spicy",
    gradient: "food-gradient-4"
  },
  {
    id: 7,
    name: "Royal Lamb Rogan Josh",
    category: "mains",
    price: 549,
    emoji: "🥘",
    image: "assets/royallamb rohan josh.jpg",
    description: "Slow-cooked tender lamb in an aromatic Kashmiri spice blend with rich gravy",
    rating: 4.9,
    badge: "popular",
    gradient: "food-gradient-3"
  },
  {
    id: 8,
    name: "Molten Lava Cake",
    category: "desserts",
    price: 299,
    emoji: "🍫",
    image: "assets/molten lava cake.jpg",
    description: "Warm dark chocolate cake with a molten gooey center, served with vanilla gelato",
    rating: 4.9,
    badge: "popular",
    gradient: "food-gradient-6"
  },
  {
    id: 9,
    name: "Red Velvet Dream",
    category: "desserts",
    price: 249,
    emoji: "🎂",
    image: "assets/red velvet dream cake.jpg",
    description: "Classic red velvet cake layers with cream cheese frosting and ruby crumbles",
    rating: 4.7,
    badge: "new",
    gradient: "food-gradient-1"
  },
  {
    id: 10,
    name: "Caramel Blaze Sundae",
    category: "desserts",
    price: 229,
    emoji: "🍨",
    image: "assets/Caramel Blaze Sundae.jpg",
    description: "Artisan vanilla ice cream drizzled with burnt caramel, crushed pralines, and berries",
    rating: 4.6,
    badge: null,
    gradient: "food-gradient-2"
  },
  {
    id: 11,
    name: "Crimson Mojito",
    category: "drinks",
    price: 199,
    emoji: "🍹",
    image: "assets/Crimson Mojito.jpeg",
    description: "Fresh mint leaves muddled with berry crush, lime, and sparkling soda",
    rating: 4.5,
    badge: "new",
    gradient: "food-gradient-3"
  },
  {
    id: 12,
    name: "Midnight Espresso",
    category: "drinks",
    price: 149,
    emoji: "☕",
    image: "assets/Midnight Espresso.jpg",
    description: "Double shot dark roast espresso — bold, smooth, and intensely aromatic",
    rating: 4.8,
    badge: null,
    gradient: "food-gradient-5"
  }
];

// ===========================
// STATE
// ===========================
let cart = [];
let activeCategory = 'all';

// ===========================
// DOM ELEMENTS
// ===========================
const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');
const menuToggle = document.getElementById('menuToggle');
const menuGrid = document.getElementById('menuGrid');
const menuTabs = document.getElementById('menuTabs');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartItemsEl = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartFooter = document.getElementById('cartFooter');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartDelivery = document.getElementById('cartDelivery');
const cartTax = document.getElementById('cartTax');
const cartTotal = document.getElementById('cartTotal');
const cartBrowseBtn = document.getElementById('cartBrowseBtn');
const toastContainer = document.getElementById('toastContainer');
const floatingFoods = document.getElementById('floatingFoods');
const checkoutBtn = document.getElementById('checkoutBtn');

// ===========================
// NAVBAR
// ===========================
function handleNavScroll() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active nav link based on scroll position
  const sections = document.querySelectorAll('section[id]');
  let currentSection = '';
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) {
      currentSection = section.getAttribute('id');
    }
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', handleNavScroll);

// Mobile menu toggle
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  menuToggle.classList.toggle('active');
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.classList.remove('active');
  });
});

// ===========================
// MENU RENDERING
// ===========================
function createFoodCard(item) {
  const card = document.createElement('div');
  card.className = `food-card`;
  card.setAttribute('data-category', item.category);
  card.innerHTML = `
    <div class="food-card-image">
      ${item.image ? `<img src="${item.image}" alt="${item.name}" class="food-img">` : `<div class="food-visual ${item.gradient}">${item.emoji}</div>`}
      ${item.badge ? `<span class="food-badge ${item.badge}">${item.badge === 'popular' ? '🔥 Popular' : item.badge === 'new' ? '✨ New' : '🌶️ Spicy'}</span>` : ''}
      <span class="food-rating">⭐ ${item.rating}</span>
    </div>
    <div class="food-card-body">
      <h3>${item.name}</h3>
      <p class="food-desc">${item.description}</p>
      <div class="food-card-footer">
        <span class="food-price"><span class="currency">₹</span>${item.price}</span>
        <button class="add-to-cart-btn" data-id="${item.id}" onclick="addToCart(${item.id})">
          <span>+</span> Add to Cart
        </button>
      </div>
    </div>
  `;
  return card;
}

function renderMenu(category = 'all') {
  menuGrid.innerHTML = '';
  const filtered = category === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === category);

  filtered.forEach((item, index) => {
    const card = createFoodCard(item);
    menuGrid.appendChild(card);

    // Stagger animation
    setTimeout(() => {
      card.classList.add('visible');
    }, index * 80);
  });
}

// Tab click handler
menuTabs.addEventListener('click', (e) => {
  if (e.target.classList.contains('menu-tab')) {
    document.querySelectorAll('.menu-tab').forEach(tab => tab.classList.remove('active'));
    e.target.classList.add('active');
    activeCategory = e.target.dataset.category;
    renderMenu(activeCategory);
  }
});

// ===========================
// CART FUNCTIONALITY
// ===========================
function addToCart(itemId) {
  const item = menuItems.find(i => i.id === itemId);
  if (!item) return;

  const existing = cart.find(ci => ci.id === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  updateCartUI();
  showToast(`${item.emoji} ${item.name} added to cart!`);
  bumpCartCount();

  // Button feedback
  const btn = document.querySelector(`.add-to-cart-btn[data-id="${itemId}"]`);
  if (btn) {
    btn.classList.add('added');
    btn.innerHTML = '<span>✓</span> Added!';
    setTimeout(() => {
      btn.classList.remove('added');
      btn.innerHTML = '<span>+</span> Add to Cart';
    }, 1500);
  }
}

function removeFromCart(itemId) {
  cart = cart.filter(ci => ci.id !== itemId);
  updateCartUI();
}

function changeQty(itemId, delta) {
  const item = cart.find(ci => ci.id === itemId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(itemId);
    return;
  }
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, ci) => sum + ci.qty, 0);
  cartCount.textContent = totalItems;

  if (cart.length === 0) {
    cartEmpty.style.display = 'flex';
    cartFooter.style.display = 'none';
    // Clear existing cart items (but keep the empty message)
    const existingItems = cartItemsEl.querySelectorAll('.cart-item');
    existingItems.forEach(el => el.remove());
    return;
  }

  cartEmpty.style.display = 'none';
  cartFooter.style.display = 'block';

  // Render cart items
  const existingItems = cartItemsEl.querySelectorAll('.cart-item');
  existingItems.forEach(el => el.remove());

  cart.forEach(ci => {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
      <div class="cart-item-emoji">${ci.emoji}</div>
      <div class="cart-item-details">
        <h4>${ci.name}</h4>
        <span class="cart-item-price">₹${ci.price * ci.qty}</span>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${ci.id}, -1)">−</button>
          <span>${ci.qty}</span>
          <button class="qty-btn" onclick="changeQty(${ci.id}, 1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${ci.id})" aria-label="Remove item">🗑️</button>
    `;
    cartItemsEl.insertBefore(cartItem, cartEmpty);
  });

  // Calculate totals
  const subtotal = cart.reduce((sum, ci) => sum + ci.price * ci.qty, 0);
  const delivery = subtotal > 0 ? 49 : 0;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + delivery + tax;

  cartSubtotal.textContent = `₹${subtotal}`;
  cartDelivery.textContent = `₹${delivery}`;
  cartTax.textContent = `₹${tax}`;
  cartTotal.textContent = `₹${total}`;
}

function bumpCartCount() {
  cartCount.classList.add('bump');
  setTimeout(() => cartCount.classList.remove('bump'), 400);
}

// Cart toggle
function openCart() {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

cartBrowseBtn.addEventListener('click', (e) => {
  e.preventDefault();
  closeCart();
  document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
});

checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) return;
  const total = cart.reduce((sum, ci) => sum + ci.price * ci.qty, 0) + 49 + Math.round(cart.reduce((sum, ci) => sum + ci.price * ci.qty, 0) * 0.05);
  showToast(`🎉 Order placed! Total: ₹${total}. Thank you!`);
  cart = [];
  updateCartUI();
  closeCart();
});

// ===========================
// TOAST NOTIFICATIONS
// ===========================
function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span class="toast-icon">🔥</span><span>${message}</span>`;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3200);
}

// ===========================
// FLOATING FOOD ICONS
// ===========================
const foodEmojis = ['🍔', '🍕', '🌮', '🍣', '🍛', '🍜', '🥗', '🍗', '🌶️', '🍰', '🍩', '🥘', '☕', '🍹', '🧁', '🥙', '🍚'];
const foodImages = [
  'assets/wings.png',
  'assets/nachos.png',
  'assets/kebab.png',
  'assets/butter_chicken.png',
  'assets/infernopanner tikka.jpg',

  'https://image.pollinations.ai/prompt/strawberry%20crimson%20mojito%20cocktail'
];

function createFloatingFood() {
  const isImage = Math.random() > 0.5;
  const food = document.createElement(isImage ? 'img' : 'div');
  food.className = 'floating-food';
  if (isImage) {
    food.src = foodImages[Math.floor(Math.random() * foodImages.length)];
    food.style.width = (40 + Math.random() * 40) + 'px';
    food.style.height = food.style.width;
    food.style.objectFit = 'contain';
    food.style.filter = 'drop-shadow(0 0 10px rgba(230, 57, 70, 0.2))';
  } else {
    food.textContent = foodEmojis[Math.floor(Math.random() * foodEmojis.length)];
    food.style.fontSize = (1 + Math.random() * 1.5) + 'rem';
  }
  food.style.left = Math.random() * 100 + 'vw';
  food.style.animationDuration = (15 + Math.random() * 25) + 's';
  food.style.animationDelay = Math.random() * 5 + 's';
  floatingFoods.appendChild(food);

  // Remove after animation
  setTimeout(() => food.remove(), 45000);
}

// Create initial batch
for (let i = 0; i < 12; i++) {
  setTimeout(() => createFloatingFood(), i * 1500);
}

// Continuously add new ones
setInterval(createFloatingFood, 4000);

// ===========================
// SCROLL REVEAL ANIMATIONS
// ===========================
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
  });
}

// ===========================
// FOOD CARDS INTERSECTION OBSERVER
// ===========================
function observeFoodCards() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px'
  });

  document.querySelectorAll('.food-card').forEach(card => {
    observer.observe(card);
  });
}

// ===========================
// KEYBOARD NAVIGATION
// ===========================
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCart();
    navLinks.classList.remove('open');
    menuToggle.classList.remove('active');
  }
});

// ===========================
// CHEF MASCOT INTERACTION
// ===========================
function initChefInteraction() {
  const chefWrapper = document.querySelector('.chef-mascot-wrapper');
  if (!chefWrapper) return;

  chefWrapper.addEventListener('mouseenter', () => {
    const img = chefWrapper.querySelector('.chef-mascot-img') || chefWrapper.querySelector('.chef-mascot-fallback');
    if (img) {
      img.style.animation = 'none';
      img.offsetHeight; // Reflow
      img.style.animation = '';
      img.style.animationDuration = '1s';
    }
  });

  chefWrapper.addEventListener('mouseleave', () => {
    const img = chefWrapper.querySelector('.chef-mascot-img') || chefWrapper.querySelector('.chef-mascot-fallback');
    if (img) {
      img.style.animationDuration = '';
    }
  });

  // Click interaction
  chefWrapper.addEventListener('click', () => {
    const messages = [
      "👨‍🍳 Chef Arjun says: Try the Midnight Biryani!",
      "🔥 Chef's pick: Crimson Butter Chicken is a must!",
      "🍫 Sweet tooth? Go for the Molten Lava Cake!",
      "🌶️ Feeling brave? Dragon Fire Wings await!",
      "💯 Chef Arjun recommends the Royal Lamb Rogan Josh!"
    ];
    showToast(messages[Math.floor(Math.random() * messages.length)]);
  });
}

// ===========================
// PARALLAX EFFECTS (Subtle)
// ===========================
function initParallax() {
  const heroPlate = document.querySelector('.hero-plate');
  if (!heroPlate) return;

  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX - window.innerWidth / 2) / 50;
    const y = (e.clientY - window.innerHeight / 2) / 50;
    heroPlate.style.transform = `translate(${x}px, ${y}px)`;
  });
}

// ===========================
// SMOOTH ANCHOR SCROLLING
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ===========================
// INITIALIZATION
// ===========================
document.addEventListener('DOMContentLoaded', () => {
  renderMenu('all');
  initScrollReveal();
  initChefInteraction();
  initParallax();

  // Observe food cards once rendered
  setTimeout(() => {
    observeFoodCards();
  }, 100);
});
