/* ==========================================================================
   AVELLE — Fashion & Design Studio Interactive Logic
   ========================================================================== */

const PRODUCTS = [
  {
    id: 'petite-trousers',
    name: 'Petite Tailored Trousers',
    price: 125,
    category: 'tailoring',
    categoryLabel: 'Petite Tailoring',
    image: './assets/images/prod-trousers.jpg',
    subtitle: 'High-waisted obsidian wool crepe',
    fabric: '100% Virgin Italian Wool Crepe',
    fit: '27" inseam & calibrated 10.5" high rise',
    description:
      'Cut specifically for frames 5\u20324\u2033 and under with an elongated front pleat, concealed hook closure, and fluid wide leg that skims the shoe without dragging.',
    sizes: ['XXS P', 'XS P', 'S P', 'M P', 'L P']
  },
  {
    id: 'petite-blazer',
    name: 'Petite Blazer',
    price: 179,
    category: 'tailoring',
    categoryLabel: 'Petite Tailoring',
    image: './assets/images/prod-blazer.jpg',
    subtitle: 'Warm ivory single-breasted wool',
    fabric: 'Double-faced Merino & Silk Lining',
    fit: '22" sleeve pitch & sculpted waist',
    description:
      'Our signature ivory tailored jacket drafted with raised armholes and a refined lapel break so the silhouette frames petite shoulders effortlessly.',
    sizes: ['XXS P', 'XS P', 'S P', 'M P', 'L P']
  },
  {
    id: 'petite-midi-dress',
    name: 'Petite Midi Dress',
    price: 145,
    category: 'essentials',
    categoryLabel: 'Modern Essentials',
    image: './assets/images/prod-dress.jpg',
    subtitle: 'Deep oxblood architectural A-line',
    fabric: 'Heavyweight Mulberry Silk-Viscose',
    fit: 'Mid-calf 42" length for petite poise',
    description:
      'A square-neckline bodice flowing into a softly pleated A-line skirt in signature oxblood. Balanced bodice straps eliminate shoulder gaping.',
    sizes: ['XXS P', 'XS P', 'S P', 'M P', 'L P']
  },
  {
    id: 'oatmeal-cashmere-knit',
    name: 'Refined Cashmere Knit',
    price: 135,
    category: 'knitwear',
    categoryLabel: 'Refined Knits',
    image: './assets/images/cat-knits.jpg',
    subtitle: 'Oatmeal ribbed Mongolian cashmere',
    fabric: '100% Grade-A Inner Mongolian Cashmere',
    fit: 'Cropped torso for clean high-rise tucking',
    description:
      'Spun in a plush 7-gauge fisherman rib with softly tapered cuffs. Designed to sit cleanly at the waist without excess fabric.',
    sizes: ['XXS P', 'XS P', 'S P', 'M P', 'L P']
  },
  {
    id: 'oxblood-silk-shirt',
    name: 'Atelier Silk-Cotton Shirt',
    price: 118,
    category: 'essentials',
    categoryLabel: 'Modern Essentials',
    image: './assets/images/cat-essentials.jpg',
    subtitle: 'Burgundy habotai silk blend',
    fabric: '70% Mulberry Silk, 30% Organic Cotton',
    fit: 'Proportioned cuff & tailored bust dart',
    description:
      'Lustrous oxblood shirting with mother-of-pearl buttons and a relaxed open collar designed to layer seamlessly beneath our Petite Blazer.',
    sizes: ['XXS P', 'XS P', 'S P', 'M P', 'L P']
  },
  {
    id: 'sculpted-trench',
    name: 'Sculpted Studio Trench',
    price: 245,
    category: 'tailoring',
    categoryLabel: 'Petite Tailoring',
    image: './assets/images/look-day.jpg',
    subtitle: 'Warm sand storm-flap gabardine',
    fabric: 'Water-Repellent Italian Cotton Gabardine',
    fit: 'Raised belt loops & knee-skimming hem',
    description:
      'An enduring outerwear silhouette with belted waist geometry placed specifically for petite proportions, finished with horn buckles.',
    sizes: ['XXS P', 'XS P', 'S P', 'M P', 'L P']
  }
];

const LOOKBOOK_CHAPTERS = {
  day: {
    chapter: 'THE SEASONAL LOOKBOOK \u2022 CHAPTER I',
    title: 'Day Looks',
    image: './assets/images/look-day.jpg',
    prose:
      'Crisp morning tailoring built around warm stone, oatmeal cashmere, and camel gabardine. Proportioned to move gracefully from studio meetings to afternoon gallery walks.',
    items: ['sculpted-trench', 'oatmeal-cashmere-knit', 'petite-trousers']
  },
  evening: {
    chapter: 'THE SEASONAL LOOKBOOK \u2022 CHAPTER II',
    title: 'Evening Looks',
    image: './assets/images/look-evening.jpg',
    prose:
      'Fluid bias-cut oxblood satin and architectural silhouettes crafted for candlelit salons. Rich tonal depth paired with understated gold accents.',
    items: ['petite-midi-dress', 'oxblood-silk-shirt', 'petite-blazer']
  }
};

// State
let activeCategory = 'all';
let bag = loadBag();
let currentProduct = null;
let selectedSize = 'S P';

function loadBag() {
  try {
    const saved = localStorage.getItem('avelle_studio_bag');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveBag() {
  try {
    localStorage.setItem('avelle_studio_bag', JSON.stringify(bag));
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

// DOM References
const productGrid = document.getElementById('productGrid');
const collectionCount = document.getElementById('collectionCount');
const filterTabs = document.querySelectorAll('.filter-tab');
const bagCountEl = document.getElementById('bagCount');
const bagItemsEl = document.getElementById('bagItems');
const bagSubtotalEl = document.getElementById('bagSubtotal');
const bagFooterEl = document.getElementById('bagFooter');
const checkoutFeedback = document.getElementById('checkoutFeedback');

// Render Product Grid
function renderProducts(category = 'all') {
  activeCategory = category;
  const filtered =
    category === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);

  collectionCount.textContent = `${filtered.length} Signature ${
    filtered.length === 1 ? 'Piece' : 'Pieces'
  }`;

  productGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="product-card" data-product-id="${item.id}">
        <div class="product-media">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          <div class="product-quick-bar">
            <button type="button" class="quick-btn" data-quick-view="${item.id}">Quick View</button>
            <button type="button" class="quick-btn" data-quick-add="${item.id}">Add to Bag</button>
          </div>
        </div>
        <div class="product-info">
          <h3 class="product-name" data-quick-view="${item.id}">${item.name}</h3>
          <p class="product-price">&pound;${item.price}</p>
        </div>
        <p class="product-sub">${item.subtitle}</p>
      </article>
    `
    )
    .join('');

  filterTabs.forEach((tab) => {
    const isActive = tab.dataset.category === category;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });
}

// Bag Logic
function addToBag(productId, size = 'S P') {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = bag.find((entry) => entry.id === productId && entry.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    bag.push({ id: product.id, size, qty: 1 });
  }
  saveBag();
  renderBag();
  openBagDrawer();
}

function updateBagQty(index, delta) {
  if (!bag[index]) return;
  bag[index].qty += delta;
  if (bag[index].qty <= 0) {
    bag.splice(index, 1);
  }
  saveBag();
  renderBag();
}

function removeBagItem(index) {
  bag.splice(index, 1);
  saveBag();
  renderBag();
}

function renderBag() {
  const totalCount = bag.reduce((sum, entry) => sum + entry.qty, 0);
  bagCountEl.textContent = String(totalCount);

  if (bag.length === 0) {
    bagItemsEl.innerHTML = `
      <div class="bag-empty">
        <p>Your studio selection is currently empty.</p>
        <p>Explore The Petite Wardrobe to add tailored pieces.</p>
      </div>
    `;
    bagSubtotalEl.innerHTML = '&pound;0';
    bagFooterEl.style.opacity = '0.65';
    return;
  }

  bagFooterEl.style.opacity = '1';
  let subtotal = 0;

  bagItemsEl.innerHTML = bag
    .map((entry, idx) => {
      const product = PRODUCTS.find((p) => p.id === entry.id);
      if (!product) return '';
      subtotal += product.price * entry.qty;
      return `
        <div class="bag-item">
          <img src="${product.image}" alt="${product.name}" />
          <div>
            <h4 class="bag-item-title">${product.name}</h4>
            <p class="bag-item-meta">Size: ${entry.size} &bull; &pound;${product.price}</p>
            <div class="bag-item-controls">
              <div class="qty-box">
                <button type="button" data-qty-minus="${idx}" aria-label="Decrease quantity">&minus;</button>
                <span>${entry.qty}</span>
                <button type="button" data-qty-plus="${idx}" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="remove-btn" data-remove-idx="${idx}">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  bagSubtotalEl.innerHTML = `&pound;${subtotal.toLocaleString()}`;
}

// Modal & Drawer Helpers
function openModal(modalEl) {
  modalEl.classList.add('is-open');
  modalEl.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal(modalEl) {
  modalEl.classList.remove('is-open');
  modalEl.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

const bagBackdrop = document.getElementById('bagBackdrop');
const bagDrawer = document.getElementById('bagDrawer');

function openBagDrawer() {
  checkoutFeedback.textContent = '';
  bagBackdrop.classList.add('is-open');
  bagDrawer.classList.add('is-open');
  bagDrawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeBagDrawer() {
  bagBackdrop.classList.remove('is-open');
  bagDrawer.classList.remove('is-open');
  bagDrawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

const mobileMenuBackdrop = document.getElementById('mobileMenuBackdrop');
const mobileMenuDrawer = document.getElementById('mobileMenuDrawer');

function openMobileMenu() {
  mobileMenuBackdrop.classList.add('is-open');
  mobileMenuDrawer.classList.add('is-open');
  mobileMenuDrawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  mobileMenuBackdrop.classList.remove('is-open');
  mobileMenuDrawer.classList.remove('is-open');
  mobileMenuDrawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// Product Quick View
const productModal = document.getElementById('productModal');

function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  currentProduct = product;
  selectedSize = 'S P';

  document.getElementById('pmImage').src = product.image;
  document.getElementById('pmImage').alt = product.name;
  document.getElementById('pmCategory').textContent = product.categoryLabel;
  document.getElementById('pmTitle').textContent = product.name;
  document.getElementById('pmPrice').innerHTML = `&pound;${product.price}`;
  document.getElementById('pmDesc').textContent = product.description;
  document.getElementById('pmFabric').textContent = product.fabric;
  document.getElementById('pmFit').textContent = product.fit;

  const sizesWrap = document.getElementById('pmSizes');
  sizesWrap.innerHTML = product.sizes
    .map(
      (sz) =>
        `<button type="button" class="size-pill ${
          sz === selectedSize ? 'is-selected' : ''
        }" data-size="${sz}">${sz}</button>`
    )
    .join('');

  openModal(productModal);
}

// Lookbook Chapter Lightbox
const lookbookModal = document.getElementById('lookbookModal');

function openLookbookModal(chapterKey = 'day') {
  const chapter = LOOKBOOK_CHAPTERS[chapterKey] || LOOKBOOK_CHAPTERS.day;
  document.getElementById('lbImage').src = chapter.image;
  document.getElementById('lbImage').alt = chapter.title;
  document.getElementById('lbChapter').textContent = chapter.chapter;
  document.getElementById('lbTitle').textContent = chapter.title;
  document.getElementById('lbProse').textContent = chapter.prose;

  const pieceList = document.getElementById('lbPieceList');
  pieceList.innerHTML = chapter.items
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean)
    .map(
      (item) => `
      <div class="lb-piece-row">
        <div>
          <span>${item.name}</span>
          <small style="display:block; color: var(--muted-ink);">&pound;${item.price}</small>
        </div>
        <button type="button" class="btn btn-ghost btn-sm" data-lb-add="${item.id}">Add Piece</button>
      </div>
    `
    )
    .join('');

  openModal(lookbookModal);
}

// Search Overlay
const searchModal = document.getElementById('searchModal');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

function renderSearchResults(query = '') {
  const q = query.trim().toLowerCase();
  const matches = q
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q)
      )
    : PRODUCTS.slice(0, 4);

  if (matches.length === 0) {
    searchResults.innerHTML = `<p style="grid-column: 1 / -1; color: var(--muted-ink);">No studio pieces matched &ldquo;${query}&rdquo;.</p>`;
    return;
  }

  searchResults.innerHTML = matches
    .map(
      (item) => `
      <button type="button" class="search-item" data-search-pick="${item.id}">
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <strong>${item.name}</strong>
          <span>&pound;${item.price} &bull; ${item.categoryLabel}</span>
        </div>
      </button>
    `
    )
    .join('');
}

// Event Delegation & Listeners
document.addEventListener('click', (e) => {
  const target = e.target;

  const filterTrigger = target.closest('[data-filter-trigger], .pillar-card');
  if (filterTrigger && !target.closest('.product-card')) {
    const filter = filterTrigger.dataset.filterTrigger || filterTrigger.dataset.filter;
    if (filter) {
      renderProducts(filter);
      document.getElementById('wardrobe').scrollIntoView({ behavior: 'smooth' });
    }
  }

  const tab = target.closest('.filter-tab');
  if (tab) {
    renderProducts(tab.dataset.category);
  }

  const quickView = target.closest('[data-quick-view]');
  if (quickView) {
    openProductModal(quickView.dataset.quickView);
  }

  const quickAdd = target.closest('[data-quick-add]');
  if (quickAdd) {
    addToBag(quickAdd.dataset.quickAdd, 'S P');
  }

  const sizeBtn = target.closest('.size-pill');
  if (sizeBtn) {
    selectedSize = sizeBtn.dataset.size;
    document.querySelectorAll('.size-pill').forEach((btn) => {
      btn.classList.toggle('is-selected', btn === sizeBtn);
    });
  }

  const qtyMinus = target.closest('[data-qty-minus]');
  if (qtyMinus) updateBagQty(Number(qtyMinus.dataset.qtyMinus), -1);

  const qtyPlus = target.closest('[data-qty-plus]');
  if (qtyPlus) updateBagQty(Number(qtyPlus.dataset.qtyPlus), 1);

  const removeBtn = target.closest('[data-remove-idx]');
  if (removeBtn) removeBagItem(Number(removeBtn.dataset.removeIdx));

  const lookCard = target.closest('[data-look]');
  if (lookCard) {
    openLookbookModal(lookCard.dataset.look);
  }

  const lbAdd = target.closest('[data-lb-add]');
  if (lbAdd) {
    closeModal(lookbookModal);
    addToBag(lbAdd.dataset.lbAdd, 'S P');
  }

  const searchPick = target.closest('[data-search-pick]');
  if (searchPick) {
    closeModal(searchModal);
    openProductModal(searchPick.dataset.searchPick);
  }
});

document.getElementById('pmAddToBagBtn').addEventListener('click', () => {
  if (!currentProduct) return;
  closeModal(productModal);
  addToBag(currentProduct.id, selectedSize);
});

// Header / Modal / Drawer triggers
document.getElementById('openBagBtn').addEventListener('click', openBagDrawer);
document.getElementById('closeBagBtn').addEventListener('click', closeBagDrawer);
bagBackdrop.addEventListener('click', closeBagDrawer);

document.getElementById('openMobileMenuBtn').addEventListener('click', openMobileMenu);
document.getElementById('closeMobileMenuBtn').addEventListener('click', closeMobileMenu);
mobileMenuBackdrop.addEventListener('click', closeMobileMenu);
document.querySelectorAll('.mobile-nav-link').forEach((link) => {
  link.addEventListener('click', closeMobileMenu);
});

document.getElementById('openSearchBtn').addEventListener('click', () => {
  renderSearchResults('');
  openModal(searchModal);
  setTimeout(() => searchInput.focus(), 60);
});
document.getElementById('closeSearchBtn').addEventListener('click', () => closeModal(searchModal));
searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));

document.getElementById('closeProductModal').addEventListener('click', () => closeModal(productModal));
document.getElementById('closeLookbookModal').addEventListener('click', () => closeModal(lookbookModal));
document.getElementById('openFullLookbookBtn').addEventListener('click', () => openLookbookModal('day'));
document.getElementById('lbSwitchDay').addEventListener('click', () => openLookbookModal('day'));
document.getElementById('lbSwitchEvening').addEventListener('click', () => openLookbookModal('evening'));

const atelierModal = document.getElementById('atelierModal');
const atelierButtons = ['openAtelierBtn', 'studioBookBtn', 'footerAtelierBtn', 'mobileAtelierBtn'];
atelierButtons.forEach((id) => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener('click', () => {
      closeMobileMenu();
      document.getElementById('atelierFeedback').textContent = '';
      openModal(atelierModal);
    });
  }
});
document.getElementById('closeAtelierModal').addEventListener('click', () => closeModal(atelierModal));

// Close modals on backdrop click or Escape
[searchModal, productModal, lookbookModal, atelierModal].forEach((modal) => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(modal);
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    [searchModal, productModal, lookbookModal, atelierModal].forEach(closeModal);
    closeBagDrawer();
    closeMobileMenu();
  }
});

// Forms
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('newsletterEmail').value.trim();
  const feedback = document.getElementById('newsletterFeedback');
  feedback.textContent = `Thank you \u2014 ${email} has been added to The AVELLE Private List.`;
  e.target.reset();
});

document.getElementById('atelierForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('atelierFeedback').textContent =
    'Your private studio fitting request has been received. Our concierge will reply within 24 hours.';
  e.target.reset();
});

document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (bag.length === 0) return;
  checkoutFeedback.textContent =
    'Studio reservation confirmed \u2014 bespoke garment preparation details sent to your concierge.';
  bag = [];
  saveBag();
  setTimeout(() => {
    renderBag();
  }, 400);
});

// Header Scroll Elevation & Reveal Observer
const header = document.querySelector('.site-header');
window.addEventListener(
  'scroll',
  () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  },
  { passive: true }
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Initialize
document.getElementById('yearSpan').textContent = String(new Date().getFullYear());
renderProducts('all');
renderBag();
