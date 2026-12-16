/* ==========================================================================
   AVELLE — Fashion & Design Studio Storefront + Admin Studio CMS
   ========================================================================== */

const DEFAULT_STUDIO_CONTENT = {
  site: {
    ribbonText: 'AVELLE DESIGN STUDIO — AUTUMN / WINTER PETITE COLLECTION & BESPOKE ATELIER',
    editEyebrow: 'THE AVELLE EDIT',
    editHeadline: 'Polished\npetite style',
    editLead:
      'Architectural tailoring and tactile natural fibres, sculpted from our design studio for frames 5\u20324\u2033 and under.',
    wardrobeEyebrow: 'CURATED CAPSULE',
    wardrobeHeadline: 'The Petite\nWardrobe',
    wardrobeSubtitle: 'Considered pieces, perfectly proportioned.',
    lookbookEyebrow: 'THE SEASONAL',
    lookbookHeadline: 'Lookbook',
    lookbookLead:
      'From sunlit boulevards to candlelit salons \u2014 silhouettes balanced for effortless movement and quiet presence.',
    pillarKnitsLabel: 'Refined Knits',
    pillarEssentialsLabel: 'Modern Essentials',
    pillarTailoringLabel: 'Petite Tailoring',
    endorsedEyebrow: 'CURATED COMPANIONS',
    endorsedTitle: 'Endorsed & Suggested\nby AVELLE',
    endorsedNote:
      'Watches, fine timepieces, and companion clothing from independent houses our studio recommends to pair with your wardrobe.',
    dayLookMeta: 'CHAPTER I \u2022 09:00 \u2013 17:00',
    dayLookTitle: 'Day Looks',
    eveningLookMeta: 'CHAPTER II \u2022 19:00 \u2013 LATE',
    eveningLookTitle: 'Evening Looks',
    journalEyebrow: 'ATELIER DISPATCH',
    journalTitle: 'Journal & Studio Films',
    journalNote: 'Essays on proportion, fabric provenance, and seasonal runway motion.',
    studioEyebrow: 'FASHION & DESIGN STUDIO',
    studioHeadline: 'Proportion as\nan exact art.',
    studioProse:
      'At AVELLE, petite design is never a shortened standard pattern. Our studio drafts every lapel break, shoulder pitch, rise, and trouser drape from scratch \u2014 honouring natural proportion so nothing requires compromise.',
    footerTagline: 'Fashion & Design Studio \u2014 Considered Pieces, Perfectly Proportioned.',
    footerAddress:
      '18 Rue Saint-Roch, Studio III\nParis \u2022 London \u2022 By Appointment\ninfo@avellestyle.com',
    images: {
      heroEdit: './assets/images/hero-edit.jpg',
      pillarKnits: './assets/images/cat-knits.jpg',
      pillarEssentials: './assets/images/cat-essentials.jpg',
      pillarTailoring: './assets/images/cat-tailoring.jpg',
      wardrobeBanner: './assets/images/hero-wardrobe.jpg',
      lookbookHero: './assets/images/hero-lookbook.jpg',
      dayLook: './assets/images/look-day.jpg',
      eveningLook: './assets/images/look-evening.jpg',
      studioAtelier: './assets/images/atelier-studio.jpg'
    }
  },
  products: [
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
  ],
  posts: [
    {
      id: 'drafting-petite-lapel',
      title: 'Why Petite Tailoring Begins at the Shoulder Slope',
      category: 'Atelier Notes',
      date: 'December 2026',
      coverImage: './assets/images/atelier-studio.jpg',
      excerpt:
        'Shortening a sleeve never fixes proportion. Inside how our studio recalibrates lapel break, armhole height, and waist stance from the first paper pattern.',
      body: 'True petite tailoring is an architectural exercise rather than an alteration afterthought. When a standard-sized blazer is simply hemmed at the cuff and bottom edge, the pocket placement drops below the hip bone and the button stance pulls low against the torso.\n\nIn the AVELLE studio, every block begins with a higher armhole pitch, narrower shoulder extension, and a lifted waist apex. This allows double-faced ivory wool and fluid Italian crepe to skim naturally, lengthening the vertical line without stiffness.'
    },
    {
      id: 'autumn-palette-oxblood',
      title: 'Notes on Colour: Pairing Deep Oxblood with Warm Alabaster',
      category: 'Seasonal Edit',
      date: 'December 2026',
      coverImage: './assets/images/hero-lookbook.jpg',
      excerpt:
        'Exploring tonal restraint across satin bias-cut evening dresses, ribbed Mongolian cashmere, and daylight gabardine.',
      body: 'Rather than stark optical white against flat black, our Autumn / Winter studio palette pairs mineral alabaster and oatmeal stone with deep wine-toned oxblood.\n\nUnder natural afternoon light, matte ribbed cashmere softens structured tailoring; by evening, mulberry silk satin catches warm candlelight with quiet depth. Every piece in the collection is dyed to sit effortlessly beside the others.'
    }
  ],
  videos: [],
  endorsed: [
    {
      id: 'maison-vermeil-tank',
      name: 'Vermeil Rectangular Dress Watch',
      maker: 'Maison L\u00e9pine Horlogerie',
      type: 'watches',
      typeLabel: 'Suggested Watch',
      price: '\u00a3480',
      image: './assets/images/endorsed-watch-gold.svg',
      note: 'Warm 18k champagne vermeil case with an oxblood leather strap\u2014proportioned at 22mm to sit effortlessly beneath tailored blazer cuffs.',
      link: ''
    },
    {
      id: 'atelier-28mm-bracelet-watch',
      name: '28mm Steel & Rose Link Watch',
      maker: 'Calibre Geneve',
      type: 'watches',
      typeLabel: 'Suggested Watch',
      price: '\u00a3620',
      image: './assets/images/endorsed-watch-steel.jpg',
      note: 'Mother-of-pearl dial in a petite 28mm case balanced for slender wrists, pairing cleanly with ivory wool and silk shirting.',
      link: ''
    },
    {
      id: 'scottish-merino-cardigan',
      name: 'Fine-Gauge Merino Layering Cardigan',
      maker: 'Hawick Knitwear Collective',
      type: 'clothing',
      typeLabel: 'Endorsed Clothing',
      price: '\u00a3165',
      image: './assets/images/cat-knits.jpg',
      note: 'Deep espresso extra-fine merino spun light enough to drape over our Petite Midi Dress without bulk.',
      link: ''
    },
    {
      id: 'camel-wool-silk-cape',
      name: 'Double-Faced Camel Silk-Wool Cape',
      maker: 'Atelier Nord',
      type: 'clothing',
      typeLabel: 'Endorsed Clothing',
      price: '\u00a3290',
      image: './assets/images/look-day.jpg',
      note: 'An unstructured daytime layer in warm stone-camel that frames petite shoulders and transitions seamlessly over wide-leg trousers.',
      link: ''
    }
  ]
};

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

const CATEGORY_LABELS = {
  tailoring: 'Petite Tailoring',
  knitwear: 'Refined Knits',
  essentials: 'Modern Essentials'
};

const ENDORSED_LABELS = {
  watches: 'Suggested Watch',
  clothing: 'Endorsed Clothing'
};

// Runtime State
let studioContent = structuredClone(DEFAULT_STUDIO_CONTENT);
let activeCategory = 'all';
let activeEndorsedType = 'all';
let bag = loadBag();
let currentProduct = null;
let selectedSize = 'S P';

// Admin Session & Staged Media State
let adminSession = {
  verified: false,
  repo: 'abdializ/avelle-studio',
  token: '',
  login: ''
};
let pendingUploads = []; // { repoPath, base64, previewUrl }
let hasUnpublishedDraft = false;
let visualEditEnabled = true;

// Helpers
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function slugify(text) {
  return (
    String(text || 'piece')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || `item-${Date.now()}`
  );
}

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
    // Ignore restricted storage
  }
}

function getProducts() {
  return studioContent.products || [];
}

function getPosts() {
  return studioContent.posts || [];
}

function getVideos() {
  return studioContent.videos || [];
}

function getEndorsed() {
  return studioContent.endorsed || [];
}

// ==========================================================================
// CONTENT LOADING & RENDERING
// ==========================================================================

async function loadStudioContent() {
  try {
    const res = await fetch(`./data/studio-content.json?v=${Date.now()}`, { cache: 'no-store' });
    if (res.ok) {
      const json = await res.json();
      studioContent = {
        site: {
          ...DEFAULT_STUDIO_CONTENT.site,
          ...(json.site || {}),
          images: {
            ...DEFAULT_STUDIO_CONTENT.site.images,
            ...((json.site && json.site.images) || {})
          }
        },
        products: Array.isArray(json.products) ? json.products : DEFAULT_STUDIO_CONTENT.products,
        posts: Array.isArray(json.posts) ? json.posts : DEFAULT_STUDIO_CONTENT.posts,
        videos: Array.isArray(json.videos) ? json.videos : [],
        endorsed: Array.isArray(json.endorsed) ? json.endorsed : DEFAULT_STUDIO_CONTENT.endorsed
      };
    }
  } catch {
    // Keep DEFAULT_STUDIO_CONTENT fallback
  }

  // Restore verified admin session if present (and apply any local draft only when verified)
  await restoreAdminSession();
  renderAllStudioSections();
}

function renderSiteCopy() {
  const site = studioContent.site || DEFAULT_STUDIO_CONTENT.site;

  document.querySelectorAll('[data-site]').forEach((el) => {
    const key = el.dataset.site;
    if (site[key] !== undefined) {
      el.textContent = site[key];
    }
  });

  document.querySelectorAll('[data-site-multiline]').forEach((el) => {
    const key = el.dataset.siteMultiline;
    if (site[key] !== undefined) {
      el.innerHTML = escapeHtml(site[key]).replace(/\n/g, '<br />');
    }
  });

  const images = site.images || DEFAULT_STUDIO_CONTENT.site.images;
  document.querySelectorAll('[data-site-image]').forEach((img) => {
    const key = img.dataset.siteImage;
    if (images[key]) {
      img.src = images[key];
    }
  });

  syncVisualEditableState();
}

const productGrid = document.getElementById('productGrid');
const collectionCount = document.getElementById('collectionCount');
const filterTabs = document.querySelectorAll('.filter-tab');

function renderProducts(category = activeCategory) {
  activeCategory = category;
  const products = getProducts();
  const filtered =
    category === 'all' ? products : products.filter((p) => p.category === category);

  collectionCount.textContent = `${filtered.length} Signature ${
    filtered.length === 1 ? 'Piece' : 'Pieces'
  }`;

  productGrid.innerHTML = filtered
    .map(
      (item) => {
        const realIdx = products.indexOf(item);
        return `
      <article class="product-card" data-product-id="${escapeHtml(item.id)}">
        <div class="product-media">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" data-swap-item="product:${realIdx}" loading="lazy" />
          ${
            adminSession.verified
              ? `<button type="button" class="admin-photo-badge" data-swap-item="product:${realIdx}">Change Photo</button>
                 <div class="admin-inline-card-bar">
                  <button type="button" class="admin-inline-pill" data-inline-edit-prod="${realIdx}">Edit</button>
                  <button type="button" class="admin-inline-pill" data-del-prod="${realIdx}">Remove</button>
                </div>`
              : ''
          }
          <div class="product-quick-bar">
            <button type="button" class="quick-btn" data-quick-view="${escapeHtml(item.id)}">Quick View</button>
            <button type="button" class="quick-btn" data-quick-add="${escapeHtml(item.id)}">Add to Bag</button>
          </div>
        </div>
        <div class="product-info">
          <h3 class="product-name" data-quick-view="${escapeHtml(item.id)}">${escapeHtml(item.name)}</h3>
          <p class="product-price">&pound;${Number(item.price) || 0}</p>
        </div>
        <p class="product-sub">${escapeHtml(item.subtitle)}</p>
      </article>
    `;
      }
    )
    .join('');

  filterTabs.forEach((tab) => {
    const isActive = tab.dataset.category === category;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });
}

function renderPosts() {
  const journalGrid = document.getElementById('journalGrid');
  const posts = getPosts();

  if (posts.length === 0) {
    journalGrid.innerHTML =
      '<p style="color: var(--muted-ink);">New atelier dispatches arriving soon.</p>';
    return;
  }

  journalGrid.innerHTML = posts
    .map(
      (post, idx) => `
      <article class="journal-card" data-post-id="${escapeHtml(post.id)}">
        ${
          post.coverImage
            ? `<div class="journal-card-media" style="position:relative;">
                <img src="${escapeHtml(post.coverImage)}" alt="${escapeHtml(post.title)}" data-swap-item="post:${idx}" loading="lazy" />
                ${
                  adminSession.verified
                    ? `<button type="button" class="admin-photo-badge" data-swap-item="post:${idx}">Change Photo</button>
                       <div class="admin-inline-card-bar">
                         <button type="button" class="admin-inline-pill" data-inline-edit-post="${idx}">Edit</button>
                         <button type="button" class="admin-inline-pill" data-del-post="${idx}">Remove</button>
                       </div>`
                    : ''
                }
              </div>`
            : ''
        }
        <div class="journal-card-body">
          <span class="journal-meta">${escapeHtml(post.category || 'Atelier Notes')} &bull; ${escapeHtml(post.date || '')}</span>
          <h3 class="journal-title">${escapeHtml(post.title)}</h3>
          <p class="journal-excerpt">${escapeHtml(post.excerpt)}</p>
          <span class="journal-read-link">Read Essay &rarr;</span>
        </div>
      </article>
    `
    )
    .join('');
}

function parseVideoMarkup(video) {
  const url = String(video.videoUrl || '').trim();
  if (!url) return '';

  // YouTube (watch, youtu.be, shorts)
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch) {
    return `<iframe src="https://www.youtube.com/embed/${escapeHtml(ytMatch[1])}" title="${escapeHtml(
      video.title
    )}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
  }

  // Vimeo
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return `<iframe src="https://player.vimeo.com/video/${escapeHtml(
      vimeoMatch[1]
    )}" title="${escapeHtml(video.title)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
  }

  // Direct MP4 / WebM / local upload URL
  return `<video controls playsinline preload="metadata" src="${escapeHtml(url)}"></video>`;
}

function renderVideos() {
  const wrap = document.getElementById('videoShowcaseWrap');
  const grid = document.getElementById('videoGrid');
  const videos = getVideos();

  if (videos.length === 0) {
    wrap.hidden = true;
    grid.innerHTML = '';
    return;
  }

  wrap.hidden = false;
  grid.innerHTML = videos
    .map(
      (vid) => `
      <article class="video-card">
        <div class="video-frame-wrap">
          ${parseVideoMarkup(vid)}
        </div>
        <div class="video-card-info">
          <span class="journal-meta">${escapeHtml(vid.category || 'Runway Film')} &bull; ${escapeHtml(vid.date || '')}</span>
          <h4>${escapeHtml(vid.title)}</h4>
          <p>${escapeHtml(vid.caption || '')}</p>
        </div>
      </article>
    `
    )
    .join('');
}

function renderEndorsed(type = activeEndorsedType) {
  activeEndorsedType = type;
  const grid = document.getElementById('endorsedGrid');
  const countEl = document.getElementById('endorsedCount');
  const items = getEndorsed();
  const filtered = type === 'all' ? items : items.filter((item) => item.type === type);

  countEl.textContent = `${filtered.length} Studio ${filtered.length === 1 ? 'Pick' : 'Picks'}`;

  grid.innerHTML = filtered
    .map((item) => {
      const realIdx = items.indexOf(item);
      return `
      <article class="endorsed-card">
        <div class="endorsed-media">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" data-swap-item="endorsed:${realIdx}" loading="lazy" />
          <span class="endorsed-badge">${escapeHtml(
            item.typeLabel || ENDORSED_LABELS[item.type] || 'Studio Pick'
          )}</span>
          ${
            adminSession.verified
              ? `<button type="button" class="admin-photo-badge" style="top: auto; bottom: 0.75rem;" data-swap-item="endorsed:${realIdx}">Change Photo</button>
                 <div class="admin-inline-card-bar">
                  <button type="button" class="admin-inline-pill" data-inline-edit-end="${realIdx}">Edit</button>
                  <button type="button" class="admin-inline-pill" data-del-end="${realIdx}">Remove</button>
                </div>`
              : ''
          }
        </div>
        <div class="endorsed-body">
          <p class="endorsed-maker">${escapeHtml(item.maker || 'Partner House')}</p>
          <div class="endorsed-title-row">
            <h3>${escapeHtml(item.name)}</h3>
            ${item.price ? `<span class="endorsed-price">${escapeHtml(item.price)}</span>` : ''}
          </div>
          <p class="endorsed-note">${escapeHtml(item.note || '')}</p>
          ${
            item.link
              ? `<a href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer" class="endorsed-link">Visit House &rarr;</a>`
              : `<button type="button" class="endorsed-link" style="background:none;border:none;padding:0;" data-endorsed-inquire="${escapeHtml(
                  item.name
                )}">Inquire via Studio &rarr;</button>`
          }
        </div>
      </article>
    `;
    })
    .join('');

  document.querySelectorAll('.endorsed-tab').forEach((tab) => {
    const isActive = tab.dataset.endorsedType === type;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });
}

function renderAllStudioSections() {
  renderSiteCopy();
  renderProducts(activeCategory);
  renderEndorsed(activeEndorsedType);
  renderPosts();
  renderVideos();
  if (adminSession.verified) {
    populateAdminForms();
  }
}

// ==========================================================================
// SHOPPING BAG, MODALS, SEARCH & LOOKBOOK
// ==========================================================================

const bagCountEl = document.getElementById('bagCount');
const bagItemsEl = document.getElementById('bagItems');
const bagSubtotalEl = document.getElementById('bagSubtotal');
const bagFooterEl = document.getElementById('bagFooter');
const checkoutFeedback = document.getElementById('checkoutFeedback');

function addToBag(productId, size = 'S P') {
  const product = getProducts().find((p) => p.id === productId);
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
  if (bag[index].qty <= 0) bag.splice(index, 1);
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
      const product = getProducts().find((p) => p.id === entry.id);
      if (!product) return '';
      subtotal += Number(product.price) * entry.qty;
      return `
        <div class="bag-item">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" />
          <div>
            <h4 class="bag-item-title">${escapeHtml(product.name)}</h4>
            <p class="bag-item-meta">Size: ${escapeHtml(entry.size)} &bull; &pound;${product.price}</p>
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

const productModal = document.getElementById('productModal');

function openProductModal(productId) {
  const product = getProducts().find((p) => p.id === productId);
  if (!product) return;

  currentProduct = product;
  const sizes = Array.isArray(product.sizes) && product.sizes.length ? product.sizes : ['S P'];
  selectedSize = sizes.includes('S P') ? 'S P' : sizes[0];

  document.getElementById('pmImage').src = product.image;
  document.getElementById('pmImage').alt = product.name;
  document.getElementById('pmCategory').textContent =
    product.categoryLabel || CATEGORY_LABELS[product.category] || 'Studio Edit';
  document.getElementById('pmTitle').textContent = product.name;
  document.getElementById('pmPrice').innerHTML = `&pound;${product.price}`;
  document.getElementById('pmDesc').textContent = product.description || product.subtitle;
  document.getElementById('pmFabric').textContent = product.fabric || 'Atelier Natural Fibre';
  document.getElementById('pmFit').textContent = product.fit || 'Calibrated Petite Proportion';

  document.getElementById('pmSizes').innerHTML = sizes
    .map(
      (sz) =>
        `<button type="button" class="size-pill ${
          sz === selectedSize ? 'is-selected' : ''
        }" data-size="${escapeHtml(sz)}">${escapeHtml(sz)}</button>`
    )
    .join('');

  openModal(productModal);
}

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
    .map((id) => getProducts().find((p) => p.id === id))
    .filter(Boolean)
    .map(
      (item) => `
      <div class="lb-piece-row">
        <div>
          <span>${escapeHtml(item.name)}</span>
          <small style="display:block; color: var(--muted-ink);">&pound;${item.price}</small>
        </div>
        <button type="button" class="btn btn-ghost btn-sm" data-lb-add="${escapeHtml(item.id)}">Add Piece</button>
      </div>
    `
    )
    .join('');

  openModal(lookbookModal);
}

const journalModal = document.getElementById('journalModal');

function openJournalModal(postId) {
  const post = getPosts().find((p) => p.id === postId);
  if (!post) return;

  const coverWrap = document.getElementById('jmCoverWrap');
  const coverImg = document.getElementById('jmCover');
  if (post.coverImage) {
    coverWrap.hidden = false;
    coverImg.src = post.coverImage;
    coverImg.alt = post.title;
  } else {
    coverWrap.hidden = true;
  }

  document.getElementById('jmMeta').textContent = `${post.category || 'Atelier Notes'} \u2022 ${
    post.date || ''
  }`;
  document.getElementById('jmTitle').textContent = post.title;
  document.getElementById('jmContent').innerHTML = String(post.body || post.excerpt || '')
    .split(/\n{2,}/)
    .map((para) => `<p>${escapeHtml(para).replace(/\n/g, '<br />')}</p>`)
    .join('');

  openModal(journalModal);
}

const searchModal = document.getElementById('searchModal');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

function renderSearchResults(query = '') {
  const q = query.trim().toLowerCase();
  const products = getProducts();
  const matches = q
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.subtitle || '').toLowerCase().includes(q) ||
          (p.categoryLabel || '').toLowerCase().includes(q) ||
          (p.fabric || '').toLowerCase().includes(q)
      )
    : products.slice(0, 4);

  if (matches.length === 0) {
    searchResults.innerHTML = `<p style="grid-column: 1 / -1; color: var(--muted-ink);">No studio pieces matched &ldquo;${escapeHtml(
      query
    )}&rdquo;.</p>`;
    return;
  }

  searchResults.innerHTML = matches
    .map(
      (item) => `
      <button type="button" class="search-item" data-search-pick="${escapeHtml(item.id)}">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" />
        <div>
          <strong>${escapeHtml(item.name)}</strong>
          <span>&pound;${item.price} &bull; ${escapeHtml(item.categoryLabel || '')}</span>
        </div>
      </button>
    `
    )
    .join('');
}

// ==========================================================================
// ADMIN STUDIO AUTHENTICATION & GITHUB CMS
// ==========================================================================

const adminLoginModal = document.getElementById('adminLoginModal');
const adminLoginForm = document.getElementById('adminLoginForm');
const adminLoginFeedback = document.getElementById('adminLoginFeedback');
const adminBar = document.getElementById('adminBar');
const adminPanel = document.getElementById('adminPanel');
const adminPanelBackdrop = document.getElementById('adminPanelBackdrop');
const adminPendingPill = document.getElementById('adminPendingPill');
const adminPublishFeedback = document.getElementById('adminPublishFeedback');

async function verifyGitHubAdmin(repo, token) {
  const cleanRepo = repo.trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$/i, '');
  if (!/^[^/]+\/[^/]+$/.test(cleanRepo)) {
    throw new Error('Enter repository in owner/repo format (e.g. abdializ/avelle-studio).');
  }

  const headers = {
    Authorization: `Bearer ${token.trim()}`,
    Accept: 'application/vnd.github+json'
  };

  const [repoRes, userRes] = await Promise.all([
    fetch(`https://api.github.com/repos/${cleanRepo}`, { headers }),
    fetch('https://api.github.com/user', { headers })
  ]);

  if (!repoRes.ok || !userRes.ok) {
    throw new Error('Authentication failed. Verify your GitHub token has access to this repository.');
  }

  const repoData = await repoRes.json();
  const userData = await userRes.json();

  if (!repoData.permissions || repoData.permissions.push !== true) {
    throw new Error(
      `Signed in as @${userData.login}, but this token lacks write ("push") permission on ${cleanRepo}.`
    );
  }

  return {
    verified: true,
    repo: cleanRepo,
    token: token.trim(),
    login: userData.login
  };
}

function persistAdminSession(remember) {
  const payload = JSON.stringify({
    repo: adminSession.repo,
    token: adminSession.token
  });
  try {
    sessionStorage.setItem('avelle_admin_session', payload);
    if (remember) {
      localStorage.setItem('avelle_admin_session', payload);
    } else {
      localStorage.removeItem('avelle_admin_session');
    }
  } catch {
    // Ignore storage issues
  }
}

async function restoreAdminSession() {
  let raw = null;
  try {
    raw = sessionStorage.getItem('avelle_admin_session') || localStorage.getItem('avelle_admin_session');
  } catch {
    raw = null;
  }
  if (!raw) return;

  try {
    const parsed = JSON.parse(raw);
    if (!parsed?.repo || !parsed?.token) return;
    adminSession = await verifyGitHubAdmin(parsed.repo, parsed.token);

    // Load any unsaved draft only after token verification succeeds
    const draftRaw = localStorage.getItem('avelle_admin_draft');
    if (draftRaw) {
      const draft = JSON.parse(draftRaw);
      if (draft?.site && draft?.products) {
        studioContent = draft;
        hasUnpublishedDraft = true;
      }
    }
    activateAdminUI();
  } catch {
    clearAdminSession();
  }
}

function clearAdminSession() {
  adminSession = { verified: false, repo: 'abdializ/avelle-studio', token: '', login: '' };
  pendingUploads = [];
  hasUnpublishedDraft = false;
  try {
    sessionStorage.removeItem('avelle_admin_session');
    localStorage.removeItem('avelle_admin_session');
    localStorage.removeItem('avelle_admin_draft');
  } catch {
    // Ignore
  }
  document.body.classList.remove('is-visual-editing');
  adminBar.hidden = true;
  closeAdminPanel();
  renderAllStudioSections();
}

function activateAdminUI() {
  if (!adminSession.verified) return;
  adminBar.hidden = false;
  visualEditEnabled = true;
  updateVisualEditButton();
  syncVisualEditableState();
  updatePendingStatus();
  renderAllStudioSections();
}

function updateVisualEditButton() {
  const btn = document.getElementById('toggleInlineEditBtn');
  if (!btn) return;
  btn.classList.toggle('is-active', visualEditEnabled);
  btn.textContent = visualEditEnabled ? 'Editing: On' : 'Preview Site';
}

let toastTimer = null;
function showStudioToast(msg) {
  const toast = document.getElementById('studioToast');
  if (!toast) return;
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3400);
}

function syncVisualEditableState() {
  const active = Boolean(adminSession.verified && visualEditEnabled);
  document.body.classList.toggle('is-visual-editing', active);

  document.querySelectorAll('[data-site], [data-site-multiline]').forEach((el) => {
    if (active) {
      el.setAttribute('contenteditable', 'true');
      el.setAttribute('spellcheck', 'true');
    } else {
      el.removeAttribute('contenteditable');
      el.removeAttribute('spellcheck');
    }
  });
}

function openAdminTab(tabKey) {
  openAdminPanel();
  const targetTab = document.querySelector(`.admin-tab[data-admin-tab="${tabKey}"]`);
  if (targetTab) targetTab.click();
}

function updatePendingStatus() {
  if (!hasUnpublishedDraft && pendingUploads.length === 0) {
    adminPendingPill.textContent = 'All Changes Live';
  } else {
    const mediaCount = pendingUploads.length;
    adminPendingPill.textContent =
      mediaCount > 0 ? `Unsaved (${mediaCount} new files)` : 'Unsaved Changes';
  }
}

function markDraftDirty() {
  if (!adminSession.verified) return;
  hasUnpublishedDraft = true;
  try {
    localStorage.setItem('avelle_admin_draft', JSON.stringify(studioContent));
  } catch {
    // Draft may exceed quota if huge local media; pendingUploads still holds binary payload in memory
  }
  updatePendingStatus();
  renderAllStudioSections();
}

function openAdminPanel() {
  if (!adminSession.verified) {
    openModal(adminLoginModal);
    return;
  }
  adminPublishFeedback.textContent = '';
  populateAdminForms();
  adminPanelBackdrop.classList.add('is-open');
  adminPanel.classList.add('is-open');
  adminPanel.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeAdminPanel() {
  adminPanelBackdrop.classList.remove('is-open');
  adminPanel.classList.remove('is-open');
  adminPanel.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function populateAdminForms() {
  if (!adminSession.verified) return;
  const copyForm = document.getElementById('adminCopyForm');
  const site = studioContent.site || {};
  Array.from(copyForm.elements).forEach((el) => {
    if (el.name && site[el.name] !== undefined) {
      el.value = site[el.name];
    }
  });

  // Render Clothing List
  const prodList = document.getElementById('adminProductList');
  prodList.innerHTML = getProducts()
    .map(
      (item, idx) => `
      <div class="admin-list-row">
        <div>
          <strong>${escapeHtml(item.name)}</strong>
          <small>&pound;${item.price} &bull; ${escapeHtml(item.categoryLabel || item.category)}</small>
        </div>
        <div class="admin-row-actions">
          <button type="button" class="admin-mini-btn" data-edit-prod="${idx}">Edit</button>
          <button type="button" class="admin-mini-btn is-danger" data-del-prod="${idx}">Delete</button>
        </div>
      </div>
    `
    )
    .join('');

  // Render Posts List
  const postList = document.getElementById('adminPostList');
  postList.innerHTML = getPosts()
    .map(
      (post, idx) => `
      <div class="admin-list-row">
        <div>
          <strong>${escapeHtml(post.title)}</strong>
          <small>${escapeHtml(post.category)} &bull; ${escapeHtml(post.date)}</small>
        </div>
        <div class="admin-row-actions">
          <button type="button" class="admin-mini-btn" data-edit-post="${idx}">Edit</button>
          <button type="button" class="admin-mini-btn is-danger" data-del-post="${idx}">Delete</button>
        </div>
      </div>
    `
    )
    .join('');

  // Render Videos List
  const videoList = document.getElementById('adminVideoList');
  const videos = getVideos();
  videoList.innerHTML = videos.length
    ? videos
        .map(
          (vid, idx) => `
          <div class="admin-list-row">
            <div>
              <strong>${escapeHtml(vid.title)}</strong>
              <small>${escapeHtml(vid.category)} &bull; ${escapeHtml(vid.date)}</small>
            </div>
            <div class="admin-row-actions">
              <button type="button" class="admin-mini-btn is-danger" data-del-vid="${idx}">Delete</button>
            </div>
          </div>
        `
        )
        .join('')
    : '<p style="color: var(--muted-ink); font-size: 0.85rem;">No studio videos posted yet.</p>';

  // Render Endorsed List
  const endorsedList = document.getElementById('adminEndorsedList');
  const endorsed = getEndorsed();
  endorsedList.innerHTML = endorsed.length
    ? endorsed
        .map(
          (item, idx) => `
          <div class="admin-list-row">
            <div>
              <strong>${escapeHtml(item.name)}</strong>
              <small>${escapeHtml(item.maker)} &bull; ${escapeHtml(
                item.typeLabel || ENDORSED_LABELS[item.type] || ''
              )}</small>
            </div>
            <div class="admin-row-actions">
              <button type="button" class="admin-mini-btn" data-edit-end="${idx}">Edit</button>
              <button type="button" class="admin-mini-btn is-danger" data-del-end="${idx}">Delete</button>
            </div>
          </div>
        `
        )
        .join('')
    : '<p style="color: var(--muted-ink); font-size: 0.85rem;">No endorsed items yet.</p>';
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve({ base64, dataUrl: result });
    };
    reader.onerror = () => reject(new Error('Could not read selected file.'));
    reader.readAsDataURL(file);
  });
}

function stageMediaUpload(file, folder) {
  return fileToBase64(file).then(({ base64, dataUrl }) => {
    const ext = (file.name.split('.').pop() || 'bin').toLowerCase().replace(/[^a-z0-9]/g, '');
    const safeName = `${slugify(file.name.replace(/\.[^.]+$/, ''))}-${Date.now()}.${ext}`;
    const repoPath = `assets/uploads/${folder}/${safeName}`;
    const publicPath = `./${repoPath}`;
    const previewUrl = folder === 'videos' ? URL.createObjectURL(file) : dataUrl;

    pendingUploads.push({ repoPath, publicPath, base64, previewUrl });
    return { publicPath, previewUrl };
  });
}

function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary);
}

async function githubPutFile(repoPath, base64Content, message) {
  const headers = {
    Authorization: `Bearer ${adminSession.token}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json'
  };

  let existingSha = null;
  const getRes = await fetch(
    `https://api.github.com/repos/${adminSession.repo}/contents/${repoPath}`,
    { headers }
  );
  if (getRes.ok) {
    const existing = await getRes.json();
    existingSha = existing.sha;
  }

  const body = { message, content: base64Content, branch: 'main' };
  if (existingSha) body.sha = existingSha;

  const putRes = await fetch(
    `https://api.github.com/repos/${adminSession.repo}/contents/${repoPath}`,
    { method: 'PUT', headers, body: JSON.stringify(body) }
  );

  if (!putRes.ok) {
    const err = await putRes.json().catch(() => ({}));
    throw new Error(err.message || `Failed to publish ${repoPath}`);
  }
  return putRes.json();
}

async function publishToGitHub() {
  if (!adminSession.verified) {
    openModal(adminLoginModal);
    return;
  }

  adminPublishFeedback.textContent = 'Publishing changes to GitHub Pages...';

  try {
    // 1. Upload any staged images/videos first
    for (const upload of pendingUploads) {
      await githubPutFile(
        upload.repoPath,
        upload.base64,
        `Admin Studio: upload ${upload.repoPath}`
      );

      // Replace local preview URLs in content with committed relative repo path
      studioContent.products.forEach((p) => {
        if (p.image === upload.previewUrl) p.image = upload.publicPath;
      });
      studioContent.posts.forEach((post) => {
        if (post.coverImage === upload.previewUrl) post.coverImage = upload.publicPath;
      });
      studioContent.videos.forEach((vid) => {
        if (vid.videoUrl === upload.previewUrl) vid.videoUrl = upload.publicPath;
      });
      (studioContent.endorsed || []).forEach((end) => {
        if (end.image === upload.previewUrl) end.image = upload.publicPath;
      });
      if (studioContent.site && studioContent.site.images) {
        Object.keys(studioContent.site.images).forEach((k) => {
          if (studioContent.site.images[k] === upload.previewUrl) {
            studioContent.site.images[k] = upload.publicPath;
          }
        });
      }
    }

    // 2. Commit data/studio-content.json
    const jsonPayload = JSON.stringify(studioContent, null, 2) + '\n';
    await githubPutFile(
      'data/studio-content.json',
      utf8ToBase64(jsonPayload),
      'Admin Studio: publish updated site copy, wardrobe, posts, and videos'
    );

    pendingUploads = [];
    hasUnpublishedDraft = false;
    try {
      localStorage.removeItem('avelle_admin_draft');
    } catch {
      // Ignore
    }
    updatePendingStatus();
    renderAllStudioSections();
    adminPublishFeedback.textContent =
      'Published to GitHub! GitHub Pages will reflect updates live within ~60 seconds.';
  } catch (err) {
    adminPublishFeedback.textContent = err.message || 'Publish failed.';
  }
}

// ==========================================================================
// EVENT LISTENERS
// ==========================================================================

document.addEventListener('click', (e) => {
  const target = e.target;

  const filterTrigger = target.closest('[data-filter-trigger], .pillar-card');
  if (
    filterTrigger &&
    !target.closest('.product-card') &&
    !(adminSession.verified && visualEditEnabled && target.closest('[data-site-image]'))
  ) {
    const filter = filterTrigger.dataset.filterTrigger || filterTrigger.dataset.filter;
    if (filter) {
      renderProducts(filter);
      document.getElementById('wardrobe').scrollIntoView({ behavior: 'smooth' });
    }
  }

  // Click any section photo or card photo in Editing mode to swap it without code
  const swapSiteBtn = target.closest('[data-swap-site-image]');
  const siteImgTarget = target.closest('[data-site-image]');
  if ((swapSiteBtn || siteImgTarget) && adminSession.verified && visualEditEnabled) {
    e.preventDefault();
    e.stopPropagation();
    const key = swapSiteBtn ? swapSiteBtn.dataset.swapSiteImage : siteImgTarget.dataset.siteImage;
    const currentSrc = (studioContent.site.images && studioContent.site.images[key]) || '';
    openPhotoSwapper('site', key, currentSrc, 'Change Section Photo');
    return;
  }

  const swapItemTarget = target.closest('[data-swap-item]');
  if (swapItemTarget && adminSession.verified && visualEditEnabled) {
    e.preventDefault();
    e.stopPropagation();
    const [itemType, idxStr] = swapItemTarget.dataset.swapItem.split(':');
    const idx = Number(idxStr);
    if (itemType === 'product' && studioContent.products[idx]) {
      openPhotoSwapper('product', idxStr, studioContent.products[idx].image, `Change Photo — ${studioContent.products[idx].name}`);
    } else if (itemType === 'endorsed' && studioContent.endorsed[idx]) {
      openPhotoSwapper('endorsed', idxStr, studioContent.endorsed[idx].image, `Change Photo — ${studioContent.endorsed[idx].name}`);
    } else if (itemType === 'post' && studioContent.posts[idx]) {
      openPhotoSwapper('post', idxStr, studioContent.posts[idx].coverImage, `Change Cover — ${studioContent.posts[idx].title}`);
    }
    return;
  }

  const inlineEditPost = target.closest('[data-inline-edit-post]');
  if (inlineEditPost && adminSession.verified) {
    e.preventDefault();
    e.stopPropagation();
    openAdminTab('posts');
    const idx = Number(inlineEditPost.dataset.inlineEditPost);
    const btn = document.querySelector(`[data-edit-post="${idx}"]`);
    if (btn) btn.click();
    return;
  }

  // Inline Edit pills on Product and Endorsed cards
  const inlineEditProd = target.closest('[data-inline-edit-prod]');
  if (inlineEditProd && adminSession.verified) {
    openAdminTab('products');
    const idx = Number(inlineEditProd.dataset.inlineEditProd);
    const btn = document.querySelector(`[data-edit-prod="${idx}"]`);
    if (btn) btn.click();
    return;
  }

  const inlineEditEnd = target.closest('[data-inline-edit-end]');
  if (inlineEditEnd && adminSession.verified) {
    openAdminTab('endorsed');
    const idx = Number(inlineEditEnd.dataset.inlineEditEnd);
    const btn = document.querySelector(`[data-edit-end="${idx}"]`);
    if (btn) btn.click();
    return;
  }

  const tab = target.closest('.filter-tab');
  if (tab) renderProducts(tab.dataset.category);

  const endorsedTab = target.closest('.endorsed-tab');
  if (endorsedTab) renderEndorsed(endorsedTab.dataset.endorsedType);

  const endorsedInquire = target.closest('[data-endorsed-inquire]');
  if (endorsedInquire) {
    document.getElementById('atelierFeedback').textContent = '';
    const notesField = document.querySelector('#atelierForm textarea');
    if (notesField) {
      notesField.value = `Styling inquiry regarding AVELLE endorsed piece: ${endorsedInquire.dataset.endorsedInquire}`;
    }
    openModal(atelierModal);
  }

  const quickView = target.closest('[data-quick-view]');
  if (quickView) openProductModal(quickView.dataset.quickView);

  const quickAdd = target.closest('[data-quick-add]');
  if (quickAdd) addToBag(quickAdd.dataset.quickAdd, 'S P');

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
  if (lookCard && !(adminSession.verified && visualEditEnabled)) {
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

  const postCard = target.closest('[data-post-id]');
  if (postCard && !target.closest('.admin-inline-card-bar') && !target.closest('[data-swap-item]')) {
    openJournalModal(postCard.dataset.postId);
  }

  // Admin Tabs
  const adminTab = target.closest('.admin-tab');
  if (adminTab && adminSession.verified) {
    const key = adminTab.dataset.adminTab;
    document.querySelectorAll('.admin-tab').forEach((t) => {
      t.classList.toggle('is-active', t === adminTab);
    });
    const map = {
      copy: 'adminTabCopy',
      products: 'adminTabProducts',
      endorsed: 'adminTabEndorsed',
      posts: 'adminTabPosts',
      videos: 'adminTabVideos'
    };
    document.querySelectorAll('.admin-tab-pane').forEach((p) => {
      p.classList.toggle('is-active', p.id === map[key]);
    });
  }

  // Admin Edit/Delete Product
  const editProd = target.closest('[data-edit-prod]');
  if (editProd && adminSession.verified) {
    const idx = Number(editProd.dataset.editProd);
    const item = studioContent.products[idx];
    if (item) {
      document.getElementById('prodEditIndex').value = String(idx);
      document.getElementById('prodFormHeading').textContent = `Editing: ${item.name}`;
      document.getElementById('prodNameInput').value = item.name;
      document.getElementById('prodPriceInput').value = item.price;
      document.getElementById('prodCategoryInput').value = item.category;
      document.getElementById('prodSizesInput').value = (item.sizes || []).join(', ');
      document.getElementById('prodSubtitleInput').value = item.subtitle || '';
      document.getElementById('prodFabricInput').value = item.fabric || '';
      document.getElementById('prodFitInput').value = item.fit || '';
      document.getElementById('prodDescInput').value = item.description || '';
      document.getElementById('prodImageUrl').value = item.image || '';
    }
  }

  const delProd = target.closest('[data-del-prod]');
  if (delProd && adminSession.verified) {
    studioContent.products.splice(Number(delProd.dataset.delProd), 1);
    markDraftDirty();
  }

  // Admin Edit/Delete Post
  const editPost = target.closest('[data-edit-post]');
  if (editPost && adminSession.verified) {
    const idx = Number(editPost.dataset.editPost);
    const post = studioContent.posts[idx];
    if (post) {
      document.getElementById('postEditIndex').value = String(idx);
      document.getElementById('postFormHeading').textContent = `Editing: ${post.title}`;
      document.getElementById('postTitleInput').value = post.title;
      document.getElementById('postCategoryInput').value = post.category || '';
      document.getElementById('postDateInput').value = post.date || '';
      document.getElementById('postImageUrl').value = post.coverImage || '';
      document.getElementById('postExcerptInput').value = post.excerpt || '';
      document.getElementById('postBodyInput').value = post.body || '';
    }
  }

  const delPost = target.closest('[data-del-post]');
  if (delPost && adminSession.verified) {
    studioContent.posts.splice(Number(delPost.dataset.delPost), 1);
    markDraftDirty();
  }

  // Admin Delete Video
  const delVid = target.closest('[data-del-vid]');
  if (delVid && adminSession.verified) {
    studioContent.videos.splice(Number(delVid.dataset.delVid), 1);
    markDraftDirty();
  }

  // Admin Edit/Delete Endorsed Item
  const editEnd = target.closest('[data-edit-end]');
  if (editEnd && adminSession.verified) {
    const idx = Number(editEnd.dataset.editEnd);
    const item = (studioContent.endorsed || [])[idx];
    if (item) {
      document.getElementById('endEditIndex').value = String(idx);
      document.getElementById('endFormHeading').textContent = `Editing: ${item.name}`;
      document.getElementById('endNameInput').value = item.name;
      document.getElementById('endTypeInput').value = item.type || 'watches';
      document.getElementById('endMakerInput').value = item.maker || '';
      document.getElementById('endPriceInput').value = item.price || '';
      document.getElementById('endNoteInput').value = item.note || '';
      document.getElementById('endLinkInput').value = item.link || '';
      document.getElementById('endImageUrl').value = item.image || '';
    }
  }

  const delEnd = target.closest('[data-del-end]');
  if (delEnd && adminSession.verified) {
    studioContent.endorsed.splice(Number(delEnd.dataset.delEnd), 1);
    markDraftDirty();
  }
});

// Admin Auth Form
adminLoginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const repo = document.getElementById('adminRepoInput').value;
  const token = document.getElementById('adminTokenInput').value;
  const remember = document.getElementById('adminRememberCheck').checked;
  const submitBtn = document.getElementById('adminLoginSubmitBtn');

  adminLoginFeedback.textContent = 'Verifying credentials with GitHub...';
  submitBtn.disabled = true;

  try {
    adminSession = await verifyGitHubAdmin(repo, token);
    persistAdminSession(remember);
    document.getElementById('adminTokenInput').value = '';
    adminLoginFeedback.textContent = '';
    closeModal(adminLoginModal);
    activateAdminUI();
    openAdminPanel();
  } catch (err) {
    adminLoginFeedback.textContent = err.message;
  } finally {
    submitBtn.disabled = false;
  }
});

// Admin CMS Forms (Guarded by adminSession.verified)
document.getElementById('adminCopyForm').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!adminSession.verified) return;
  const data = new FormData(e.target);
  data.forEach((value, key) => {
    studioContent.site[key] = String(value);
  });
  markDraftDirty();
  adminPublishFeedback.textContent = 'Site copy updated in draft preview. Publish to push live.';
});

document.getElementById('adminProductForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!adminSession.verified) return;

  const editIdx = Number(document.getElementById('prodEditIndex').value);
  const name = document.getElementById('prodNameInput').value.trim();
  const category = document.getElementById('prodCategoryInput').value;
  const fileInput = document.getElementById('prodImageFile');
  let image = document.getElementById('prodImageUrl').value.trim() || './assets/images/prod-dress.jpg';

  if (fileInput.files && fileInput.files[0]) {
    const staged = await stageMediaUpload(fileInput.files[0], 'products');
    image = staged.previewUrl;
  }

  const productObj = {
    id: editIdx >= 0 ? studioContent.products[editIdx].id : `${slugify(name)}-${Date.now().toString(36)}`,
    name,
    price: Number(document.getElementById('prodPriceInput').value) || 0,
    category,
    categoryLabel: CATEGORY_LABELS[category] || 'Studio Edit',
    image,
    subtitle: document.getElementById('prodSubtitleInput').value.trim(),
    fabric: document.getElementById('prodFabricInput').value.trim() || 'Atelier Natural Fibre',
    fit: document.getElementById('prodFitInput').value.trim() || 'Calibrated Petite Proportion',
    description: document.getElementById('prodDescInput').value.trim(),
    sizes: document
      .getElementById('prodSizesInput')
      .value.split(',')
      .map((s) => s.trim())
      .filter(Boolean)
  };

  if (editIdx >= 0 && studioContent.products[editIdx]) {
    studioContent.products[editIdx] = productObj;
  } else {
    studioContent.products.unshift(productObj);
  }

  resetProductForm();
  markDraftDirty();
  adminPublishFeedback.textContent = 'Clothing piece saved to draft. Publish to push live.';
});

function resetProductForm() {
  document.getElementById('adminProductForm').reset();
  document.getElementById('prodEditIndex').value = '-1';
  document.getElementById('prodFormHeading').textContent = 'Add New Clothing Piece';
  document.getElementById('prodSizesInput').value = 'XXS P, XS P, S P, M P, L P';
}
document.getElementById('prodResetBtn').addEventListener('click', resetProductForm);

document.getElementById('adminPostForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!adminSession.verified) return;

  const editIdx = Number(document.getElementById('postEditIndex').value);
  const title = document.getElementById('postTitleInput').value.trim();
  const fileInput = document.getElementById('postImageFile');
  let coverImage = document.getElementById('postImageUrl').value.trim();

  if (fileInput.files && fileInput.files[0]) {
    const staged = await stageMediaUpload(fileInput.files[0], 'posts');
    coverImage = staged.previewUrl;
  }

  const postObj = {
    id: editIdx >= 0 ? studioContent.posts[editIdx].id : `${slugify(title)}-${Date.now().toString(36)}`,
    title,
    category: document.getElementById('postCategoryInput').value.trim() || 'Atelier Notes',
    date: document.getElementById('postDateInput').value.trim() || 'December 2026',
    coverImage,
    excerpt: document.getElementById('postExcerptInput').value.trim(),
    body: document.getElementById('postBodyInput').value.trim()
  };

  if (editIdx >= 0 && studioContent.posts[editIdx]) {
    studioContent.posts[editIdx] = postObj;
  } else {
    studioContent.posts.unshift(postObj);
  }

  resetPostForm();
  markDraftDirty();
  adminPublishFeedback.textContent = 'Journal post saved to draft. Publish to push live.';
});

document.getElementById('adminEndorsedForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!adminSession.verified) return;

  if (!Array.isArray(studioContent.endorsed)) studioContent.endorsed = [];
  const editIdx = Number(document.getElementById('endEditIndex').value);
  const name = document.getElementById('endNameInput').value.trim();
  const type = document.getElementById('endTypeInput').value;
  const fileInput = document.getElementById('endImageFile');
  let image =
    document.getElementById('endImageUrl').value.trim() ||
    (type === 'watches'
      ? './assets/images/endorsed-watch-gold.svg'
      : './assets/images/cat-knits.jpg');

  if (fileInput.files && fileInput.files[0]) {
    const staged = await stageMediaUpload(fileInput.files[0], 'endorsed');
    image = staged.previewUrl;
  }

  const itemObj = {
    id: editIdx >= 0 ? studioContent.endorsed[editIdx].id : `${slugify(name)}-${Date.now().toString(36)}`,
    name,
    maker: document.getElementById('endMakerInput').value.trim() || 'Partner House',
    type,
    typeLabel: ENDORSED_LABELS[type] || 'Studio Pick',
    price: document.getElementById('endPriceInput').value.trim(),
    image,
    note: document.getElementById('endNoteInput').value.trim(),
    link: document.getElementById('endLinkInput').value.trim()
  };

  if (editIdx >= 0 && studioContent.endorsed[editIdx]) {
    studioContent.endorsed[editIdx] = itemObj;
  } else {
    studioContent.endorsed.unshift(itemObj);
  }

  resetEndorsedForm();
  markDraftDirty();
  adminPublishFeedback.textContent = 'Endorsed piece saved to draft. Publish to push live.';
});

function resetEndorsedForm() {
  document.getElementById('adminEndorsedForm').reset();
  document.getElementById('endEditIndex').value = '-1';
  document.getElementById('endFormHeading').textContent = 'Add Endorsed Watch or Clothing';
}
document.getElementById('endResetBtn').addEventListener('click', resetEndorsedForm);

function resetPostForm() {
  document.getElementById('adminPostForm').reset();
  document.getElementById('postEditIndex').value = '-1';
  document.getElementById('postFormHeading').textContent = 'Write New Journal Post';
}
document.getElementById('postResetBtn').addEventListener('click', resetPostForm);

document.getElementById('adminVideoForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!adminSession.verified) return;

  const title = document.getElementById('videoTitleInput').value.trim();
  const fileInput = document.getElementById('videoFileInput');
  let videoUrl = document.getElementById('videoUrlInput').value.trim();

  if (fileInput.files && fileInput.files[0]) {
    const file = fileInput.files[0];
    if (file.size > 20 * 1024 * 1024) {
      adminPublishFeedback.textContent =
        'Video file exceeds 20MB browser upload limit. For larger films, host on YouTube/Vimeo and paste the URL.';
      return;
    }
    const staged = await stageMediaUpload(file, 'videos');
    videoUrl = staged.previewUrl;
  }

  if (!videoUrl) {
    adminPublishFeedback.textContent = 'Please select a video file or paste a video URL.';
    return;
  }

  studioContent.videos.unshift({
    id: `${slugify(title)}-${Date.now().toString(36)}`,
    title,
    category: document.getElementById('videoCategoryInput').value.trim() || 'Runway Film',
    date: document.getElementById('videoDateInput').value.trim() || 'December 2026',
    videoUrl,
    caption: document.getElementById('videoCaptionInput').value.trim()
  });

  e.target.reset();
  markDraftDirty();
  adminPublishFeedback.textContent = 'Video added to draft. Publish to push live.';
});

// Inline Text Editing Save-on-Blur
document.addEventListener(
  'blur',
  (e) => {
    if (!adminSession.verified || !visualEditEnabled) return;
    const el = e.target;
    if (!el || !el.dataset) return;

    if (el.dataset.site) {
      const key = el.dataset.site;
      const val = el.textContent.trim();
      if (studioContent.site[key] !== val) {
        studioContent.site[key] = val;
        markDraftDirty();
        showStudioToast('Text updated — click "Save & Publish Live" when finished.');
      }
    } else if (el.dataset.siteMultiline) {
      const key = el.dataset.siteMultiline;
      const val = el.innerText.replace(/\r/g, '').trim();
      if (studioContent.site[key] !== val) {
        studioContent.site[key] = val;
        markDraftDirty();
        showStudioToast('Text updated — click "Save & Publish Live" when finished.');
      }
    }
  },
  true
);

// Visual Photo Swapper (Click ANY image -> live preview -> Use This Photo)
const imageSwapModal = document.getElementById('imageSwapModal');
const imgSwapFileInput = document.getElementById('imgSwapFile');
const imgSwapDropzone = document.getElementById('imgSwapDropzone');
const imgSwapPreview = document.getElementById('imgSwapPreview');
const imgSwapFilename = document.getElementById('imgSwapFilename');
let stagedSwapFile = null;

function openPhotoSwapper(targetType, keyOrIndex, currentSrc, title) {
  stagedSwapFile = null;
  document.getElementById('imgSwapTargetType').value = targetType;
  document.getElementById('imgSwapKey').value = String(keyOrIndex);
  document.getElementById('imgSwapTitle').textContent = title || 'Change This Photo';
  document.getElementById('imgSwapUrl').value = currentSrc || '';
  imgSwapPreview.src = currentSrc || './assets/images/hero-edit.jpg';
  imgSwapFileInput.value = '';
  imgSwapFilename.textContent = '';
  openModal(imageSwapModal);
}

function previewSelectedPhoto(file) {
  if (!file) return;
  stagedSwapFile = file;
  imgSwapFilename.textContent = file.name;
  const reader = new FileReader();
  reader.onload = () => {
    imgSwapPreview.src = String(reader.result || '');
  };
  reader.readAsDataURL(file);
}

imgSwapFileInput.addEventListener('change', (e) => {
  if (e.target.files && e.target.files[0]) {
    previewSelectedPhoto(e.target.files[0]);
  }
});

['dragenter', 'dragover'].forEach((evtName) => {
  imgSwapDropzone.addEventListener(evtName, (e) => {
    e.preventDefault();
    imgSwapDropzone.classList.add('is-dragover');
  });
});

['dragleave', 'drop'].forEach((evtName) => {
  imgSwapDropzone.addEventListener(evtName, (e) => {
    e.preventDefault();
    imgSwapDropzone.classList.remove('is-dragover');
  });
});

imgSwapDropzone.addEventListener('drop', (e) => {
  const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
  if (file && file.type.startsWith('image/')) {
    previewSelectedPhoto(file);
  }
});

document.getElementById('imgSwapUrl').addEventListener('input', (e) => {
  const val = e.target.value.trim();
  if (val) {
    stagedSwapFile = null;
    imgSwapPreview.src = val;
  }
});

document.getElementById('closeImageSwapModal').addEventListener('click', () => closeModal(imageSwapModal));
document.getElementById('imageSwapForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!adminSession.verified) return;

  const targetType = document.getElementById('imgSwapTargetType').value;
  const key = document.getElementById('imgSwapKey').value;
  let url = document.getElementById('imgSwapUrl').value.trim();

  if (stagedSwapFile) {
    const folder = targetType === 'site' ? 'site' : `${targetType}s`;
    const staged = await stageMediaUpload(stagedSwapFile, folder);
    url = staged.previewUrl;
  }
  if (!url) return;

  if (targetType === 'site') {
    if (!studioContent.site.images) studioContent.site.images = {};
    studioContent.site.images[key] = url;
  } else if (targetType === 'product') {
    const idx = Number(key);
    if (studioContent.products[idx]) studioContent.products[idx].image = url;
  } else if (targetType === 'endorsed') {
    const idx = Number(key);
    if (studioContent.endorsed[idx]) studioContent.endorsed[idx].image = url;
  } else if (targetType === 'post') {
    const idx = Number(key);
    if (studioContent.posts[idx]) studioContent.posts[idx].coverImage = url;
  }

  stagedSwapFile = null;
  closeModal(imageSwapModal);
  markDraftDirty();
  showStudioToast('Photo updated! Click "Save & Publish Live" when ready.');
});

// Admin Bar & Drawer Triggers (Hidden from public; opened via /#admin, ?admin, or Alt+Shift+A)
function triggerAdminAccess() {
  if (adminSession.verified) {
    openAdminPanel();
  } else {
    adminLoginFeedback.textContent = '';
    openModal(adminLoginModal);
  }
}

document.getElementById('toggleInlineEditBtn').addEventListener('click', () => {
  if (!adminSession.verified) return;
  visualEditEnabled = !visualEditEnabled;
  updateVisualEditButton();
  syncVisualEditableState();
});
document.getElementById('quickAddClothingBtn').addEventListener('click', () => {
  resetProductForm();
  openAdminTab('products');
});
document.getElementById('quickAddEndorsedBtn').addEventListener('click', () => {
  resetEndorsedForm();
  openAdminTab('endorsed');
});
document.getElementById('quickAddPostBtn').addEventListener('click', () => {
  resetPostForm();
  openAdminTab('posts');
});
document.getElementById('quickAddVideoBtn').addEventListener('click', () => openAdminTab('videos'));

document.getElementById('closeAdminLoginModal').addEventListener('click', () => closeModal(adminLoginModal));
document.getElementById('openAdminPanelBtn').addEventListener('click', openAdminPanel);
document.getElementById('closeAdminPanelBtn').addEventListener('click', closeAdminPanel);
adminPanelBackdrop.addEventListener('click', closeAdminPanel);
document.getElementById('publishLiveBtn').addEventListener('click', publishToGitHub);
document.getElementById('drawerPublishBtn').addEventListener('click', publishToGitHub);
document.getElementById('adminSignOutBtn').addEventListener('click', clearAdminSession);
document.getElementById('discardDraftBtn').addEventListener('click', async () => {
  pendingUploads = [];
  hasUnpublishedDraft = false;
  try {
    localStorage.removeItem('avelle_admin_draft');
  } catch {
    // Ignore
  }
  await loadStudioContent();
  updatePendingStatus();
  adminPublishFeedback.textContent = 'Unpublished draft discarded.';
});

// Storefront Triggers
document.getElementById('pmAddToBagBtn').addEventListener('click', () => {
  if (!currentProduct) return;
  closeModal(productModal);
  addToBag(currentProduct.id, selectedSize);
});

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
document.getElementById('closeJournalModal').addEventListener('click', () => closeModal(journalModal));
document.getElementById('openFullLookbookBtn').addEventListener('click', () => openLookbookModal('day'));
document.getElementById('lbSwitchDay').addEventListener('click', () => openLookbookModal('day'));
document.getElementById('lbSwitchEvening').addEventListener('click', () => openLookbookModal('evening'));

const atelierModal = document.getElementById('atelierModal');
['openAtelierBtn', 'studioBookBtn', 'footerAtelierBtn', 'mobileAtelierBtn'].forEach((id) => {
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

[
  searchModal,
  productModal,
  lookbookModal,
  journalModal,
  atelierModal,
  adminLoginModal,
  imageSwapModal
].forEach((modal) => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(modal);
  });
});

document.addEventListener('keydown', (e) => {
  if (e.altKey && e.shiftKey && e.key.toLowerCase() === 'a') {
    e.preventDefault();
    triggerAdminAccess();
    return;
  }
  if (e.key === 'Escape') {
    [
      searchModal,
      productModal,
      lookbookModal,
      journalModal,
      atelierModal,
      adminLoginModal,
      imageSwapModal
    ].forEach(closeModal);
    closeBagDrawer();
    closeMobileMenu();
    closeAdminPanel();
  }
});

// Forms
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('newsletterEmail').value.trim();
  document.getElementById('newsletterFeedback').textContent =
    `Thank you \u2014 ${email} has been added to The AVELLE Private List.`;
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
  setTimeout(renderBag, 400);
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
renderBag();
loadStudioContent().then(() => {
  if (window.location.hash === '#admin' || new URLSearchParams(window.location.search).has('admin')) {
    triggerAdminAccess();
  }
});

window.addEventListener('hashchange', () => {
  if (window.location.hash === '#admin') {
    triggerAdminAccess();
  }
});
