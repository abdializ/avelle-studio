/* ==========================================================================
   AVELLE — Fashion & Design Studio Storefront + Admin Studio CMS
   ========================================================================== */

const DEFAULT_STUDIO_CONTENT = {
  site: {
    brandName: 'AVELLE',
    currency: '$',
    navAtelier: 'Atelier',
    navEdit: 'The Edit',
    navClothing: 'Clothing',
    navEndorsed: 'Endorsed',
    navLookbook: 'Lookbook',
    navJournal: 'Journal & Film',
    navStudio: 'Design Studio',
    ribbonText: 'AVELLE DESIGN STUDIO — AUTUMN / WINTER PETITE COLLECTION & BESPOKE ATELIER',
    editEyebrow: 'THE AVELLE EDIT',
    editHeadline: 'Polished\npetite style',
    editLead:
      'Architectural tailoring and tactile natural fibres, sculpted from our design studio for frames 5\u20324\u2033 and under.',
    editCtaPrimary: 'Shop the Collection',
    editCtaSecondary: 'View Lookbook',
    wardrobeEyebrow: 'CURATED CAPSULE',
    wardrobeHeadline: 'The Petite\nWardrobe',
    wardrobeSubtitle: 'Considered pieces, perfectly proportioned.',
    filterAll: 'All Pieces',
    filterTailoring: 'Tailoring',
    filterKnitwear: 'Refined Knits',
    filterEssentials: 'Dresses & Essentials',
    endorsedFilterAll: 'All Suggestions',
    endorsedFilterWatches: 'Watches & Timepieces',
    endorsedFilterClothing: 'Companion Clothing',
    lookbookEyebrow: 'THE SEASONAL',
    lookbookHeadline: 'Lookbook',
    lookbookLead:
      'From sunlit boulevards to candlelit salons \u2014 silhouettes balanced for effortless movement and quiet presence.',
    lookbookCta: 'Inspect Editorial Notes',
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
    videoEyebrow: 'STUDIO MOTION',
    videoTitle: 'Runway & Atelier Films',
    studioBadgeEyebrow: 'ATELIER EDITION',
    studioBadgeTitle: '5\u20320\u2033 \u2013 5\u20324\u2033 CALIBRATION',
    studioEyebrow: 'FASHION & DESIGN STUDIO',
    studioHeadline: 'Proportion as\nan exact art.',
    studioProse:
      'At AVELLE, petite design is never a shortened standard pattern. Our studio drafts every lapel break, shoulder pitch, rise, and trouser drape from scratch \u2014 honouring natural proportion so nothing requires compromise.',
    prop1Title: 'Elevated Waist & Rise Geometry',
    prop1Body:
      'Tailored trousers engineered with a calibrated 10.5\u2033 front rise and clean leg line to elongate without hemming distortion.',
    prop2Title: 'Sculpted Shoulder & Sleeve Pitch',
    prop2Body:
      'Blazers cut with refined armhole depth and balanced lapel stance so ivory wool and silk drape cleanly over the frame.',
    prop3Title: 'Private Studio Fittings',
    prop3Body:
      'Complimentary in-atelier and virtual proportion consultations with our head patternmaker for every wardrobe piece.',
    studioCtaPrimary: 'Request Studio Fitting',
    studioCtaSecondary: 'Browse Petite Fit Pieces \u2192',
    inviteEyebrow: 'THE PRIVATE LIST',
    inviteHeadline: 'Receive seasonal lookbooks\n& atelier previews.',
    inviteButton: 'Join the Studio',
    footerCol1Title: 'Collections',
    footerCol2Title: 'Design Studio',
    footerCol3Title: 'Atelier Studio',
    footerTagline: 'Fashion & Design Studio \u2014 Considered Pieces, Perfectly Proportioned.',
    footerAddress: 'AVELLE Design Studio\nPrivate Fittings By Appointment\nOnline Worldwide',
    footerNote: 'Crafted with quiet precision.',
    hiddenSections: [],
    theme: {
      oxblood: '#4D1119',
      oxbloodDeep: '#380A10',
      alabaster: '#F7F3EE',
      stone: '#EFEAE3',
      espresso: '#231A17',
      mutedInk: '#6A5D58'
    },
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
      body:
        '## Beyond Hemming\n\nTrue petite tailoring is an architectural exercise rather than an alteration afterthought. When a standard-sized blazer is simply hemmed at the cuff and bottom edge, the pocket placement drops below the hip bone and the button stance pulls low against the torso.\n\n> True elegance lies in proportion\u2014when a garment honours the natural shoulder and waist line, nothing requires compromise.\n\n## Three Rules of the AVELLE Block\n\nIn the AVELLE studio, every pattern begins from scratch:\n\n- **Elevated armhole pitch** so double-faced wool skims cleanly without excess underarm fabric.\n- **Balanced lapel break** calibrated to frame petite collarbones and elongate the neckline.\n- **10.5-inch high-rise trouser geometry** designed to lengthen the leg line naturally.'
    },
    {
      id: 'autumn-palette-oxblood',
      title: 'Notes on Colour: Pairing Deep Oxblood with Warm Alabaster',
      category: 'Seasonal Edit',
      date: 'December 2026',
      coverImage: './assets/images/hero-lookbook.jpg',
      excerpt:
        'Exploring tonal restraint across satin bias-cut evening dresses, ribbed Mongolian cashmere, and daylight gabardine.',
      body:
        '## Tonal Restraint\n\nRather than stark optical white against flat black, our Autumn / Winter studio palette pairs *mineral alabaster* and *oatmeal stone* with deep wine-toned **oxblood**.\n\n---\n\nUnder natural afternoon light, matte ribbed Mongolian cashmere softens structured tailoring; by evening, mulberry silk satin catches warm candlelight with quiet depth. Every piece in the collection is dyed to sit effortlessly beside the others.'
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
      price: '$480',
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
      price: '$620',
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
      price: '$165',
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
      price: '$290',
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

const SITE_SECTIONS = [
  { id: 'ribbon', name: 'Top Announcement Ribbon', desc: 'Narrow studio banner at the very top of the page', hrefs: [] },
  { id: 'hero', name: 'The Avelle Edit Hero', desc: 'Main opening editorial banner & CTA buttons', hrefs: ['#the-edit'] },
  { id: 'pillars', name: 'Three Editorial Pillars', desc: 'Refined Knits, Modern Essentials & Petite Tailoring cards', hrefs: [] },
  { id: 'wardrobeBanner', name: 'The Petite Wardrobe Banner', desc: 'Full-width capsule showcase banner', hrefs: [] },
  { id: 'collection', name: 'Clothing Collection Grid', desc: 'Filterable wardrobe pieces & Add to Bag cards', hrefs: ['#wardrobe'] },
  { id: 'endorsed', name: 'Endorsed & Suggested by AVELLE', desc: 'Curated watches & companion clothing recommendations', hrefs: ['#endorsed'] },
  { id: 'lookbook', name: 'The Seasonal Lookbook', desc: 'Architectural hero + Day & Evening Looks cards', hrefs: ['#lookbook'] },
  { id: 'studio', name: 'Design Studio & Petite Fit', desc: 'Atelier photo, calibration badge & proportion notes', hrefs: ['#studio', '#petite-fit'] },
  { id: 'journal', name: 'Journal & Studio Films', desc: 'Written editorial essays & runway/studio videos', hrefs: ['#journal'] },
  { id: 'invitation', name: 'Private List Newsletter', desc: 'Email signup invitation block above the footer', hrefs: [] }
];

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

function sanitizeUrl(url, allowDataImage = false) {
  const trimmed = String(url || '').trim();
  if (!trimmed) return '#';
  if (/^(https?:|mailto:|\/|\.\/|\.\.\/)/i.test(trimmed)) return trimmed;
  if (allowDataImage && /^(data:image\/|blob:)/i.test(trimmed)) return trimmed;
  return '#';
}

function formatInlineMarkdown(raw) {
  let text = escapeHtml(raw);
  const codeTokens = [];

  // Preserve inline code spans first
  text = text.replace(/`([^`]+)`/g, (_, code) => {
    const idx = codeTokens.push(`<code>${code}</code>`) - 1;
    return `@@CODE_${idx}@@`;
  });

  // Inline images ![alt](url)
  text = text.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, url) => {
    const safeSrc = escapeHtml(sanitizeUrl(url, true));
    return `<img src="${safeSrc}" alt="${alt}" style="max-width:100%;" />`;
  });

  // Links [label](url)
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
    const safeHref = escapeHtml(sanitizeUrl(url, false));
    const isExternal = /^https?:/i.test(safeHref);
    const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${safeHref}"${attrs}>${label}</a>`;
  });

  // Bold + Italic, Bold, Italic, Strikethrough
  text = text.replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
  text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  text = text.replace(/__([^_]+)__/g, '<strong>$1</strong>');
  text = text.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  text = text.replace(/\b_([^_]+)_\b/g, '<em>$1</em>');
  text = text.replace(/~~([^~]+)~~/g, '<del>$1</del>');

  // Restore inline code
  text = text.replace(/@@CODE_(\d+)@@/g, (_, i) => codeTokens[Number(i)] || '');
  return text;
}

function renderMarkdown(markdown) {
  const lines = String(markdown || '').replace(/\r/g, '').split('\n');
  const html = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Fenced code block
    if (/^```/.test(trimmed)) {
      const codeLines = [];
      i += 1;
      while (i < lines.length && !/^```/.test(lines[i].trim())) {
        codeLines.push(escapeHtml(lines[i]));
        i += 1;
      }
      i += 1;
      html.push(`<pre><code>${codeLines.join('\n')}</code></pre>`);
      continue;
    }

    // Horizontal rule
    if (/^(?:---|\*\*\*|___)\s*$/.test(trimmed)) {
      html.push('<hr />');
      i += 1;
      continue;
    }

    // Headings # .. ####
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      html.push(`<h${level}>${formatInlineMarkdown(headingMatch[2])}</h${level}>`);
      i += 1;
      continue;
    }

    // Standalone image block ![caption](url)
    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      const safeSrc = escapeHtml(sanitizeUrl(imgMatch[2], true));
      const alt = escapeHtml(imgMatch[1]);
      html.push(
        `<figure><img src="${safeSrc}" alt="${alt}" />${
          alt ? `<figcaption>${alt}</figcaption>` : ''
        }</figure>`
      );
      i += 1;
      continue;
    }

    // Blockquote (> ...)
    if (/^>\s?/.test(trimmed)) {
      const quoteLines = [];
      while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
        quoteLines.push(formatInlineMarkdown(lines[i].trim().replace(/^>\s?/, '')));
        i += 1;
      }
      html.push(`<blockquote><p>${quoteLines.join('<br />')}</p></blockquote>`);
      continue;
    }

    // Unordered list (- or *)
    if (/^[-*+]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(`<li>${formatInlineMarkdown(lines[i].trim().replace(/^[-*+]\s+/, ''))}</li>`);
        i += 1;
      }
      html.push(`<ul>${items.join('')}</ul>`);
      continue;
    }

    // Ordered list (1. 2. ...)
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(`<li>${formatInlineMarkdown(lines[i].trim().replace(/^\d+\.\s+/, ''))}</li>`);
        i += 1;
      }
      html.push(`<ol>${items.join('')}</ol>`);
      continue;
    }

    // Paragraph (collect consecutive text lines until blank or block token)
    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,4}\s|>\s?|[-*+]\s|\d+\.\s|```|---$|\*\*\*$)/.test(lines[i].trim()) &&
      !/^!\[[^\]]*\]\([^)]+\)$/.test(lines[i].trim())
    ) {
      paraLines.push(formatInlineMarkdown(lines[i].trim()));
      i += 1;
    }
    if (paraLines.length) {
      html.push(`<p>${paraLines.join('<br />')}</p>`);
    }
  }

  return html.join('');
}

function estimateWordStats(text) {
  const words = String(text || '')
    .replace(/[#>*_`~[\]()!-]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return { words, mins, label: `${mins} min read` };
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

function getCurrency() {
  return (studioContent.site && studioContent.site.currency) || '$';
}

function formatMoney(amount) {
  return `${getCurrency()}${Number(amount || 0).toLocaleString()}`;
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
          },
          theme: {
            ...DEFAULT_STUDIO_CONTENT.site.theme,
            ...((json.site && json.site.theme) || {})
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

function hexToRgb(hex) {
  const clean = String(hex || '').replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return { r: 77, g: 17, b: 25 };
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16)
  };
}

function rgbaOf(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function isLightHex(hex) {
  const { r, g, b } = hexToRgb(hex);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.55;
}

function darkenHex(hex, factor = 0.72) {
  const { r, g, b } = hexToRgb(hex);
  return `#${[r, g, b]
    .map((c) => Math.max(0, Math.round(c * factor)).toString(16).padStart(2, '0'))
    .join('')}`;
}

function applyThemeColors(themeOverride) {
  const t = {
    ...DEFAULT_STUDIO_CONTENT.site.theme,
    ...((studioContent.site && studioContent.site.theme) || {}),
    ...(themeOverride || {})
  };
  const root = document.documentElement.style;
  const accentDark = t.oxbloodDeep || darkenHex(t.oxblood, 0.72);
  const onAccent = isLightHex(t.oxblood) ? '#1C1917' : '#F7F3EE';

  root.setProperty('--oxblood', t.oxblood);
  root.setProperty('--oxblood-deep', accentDark);
  root.setProperty('--oxblood-soft', darkenHex(t.oxblood, 1.15));
  root.setProperty('--alabaster', t.alabaster);
  root.setProperty('--stone', t.stone);
  root.setProperty('--stone-card', t.stone);
  root.setProperty('--sand', darkenHex(t.stone, 0.93));
  root.setProperty('--espresso', t.espresso);
  root.setProperty('--muted-ink', t.mutedInk);

  root.setProperty('--on-accent', onAccent);
  root.setProperty('--on-accent-muted', rgbaOf(onAccent, 0.78));
  root.setProperty('--on-accent-rule', rgbaOf(onAccent, 0.28));
  root.setProperty('--accent-soft', rgbaOf(t.oxblood, 0.06));
  root.setProperty('--accent-border', rgbaOf(t.oxblood, 0.35));
  root.setProperty('--header-bg', rgbaOf(t.alabaster, 0.94));
  root.setProperty('--alabaster-glass', rgbaOf(t.alabaster, 0.94));
  root.setProperty('--stone-96', rgbaOf(t.stone, 0.96));
  root.setProperty('--stone-86', rgbaOf(t.stone, 0.86));
  root.setProperty('--stone-20', rgbaOf(t.stone, 0.2));
  root.setProperty('--stone-0', rgbaOf(t.stone, 0));
  root.setProperty('--ink-border', rgbaOf(t.espresso, 0.14));
  root.setProperty('--ink-border-soft', rgbaOf(t.espresso, 0.07));

  const metaTheme = document.getElementById('metaThemeColor');
  if (metaTheme) metaTheme.setAttribute('content', t.oxblood);
}

function applySectionVisibility() {
  const hidden = Array.isArray(studioContent.site && studioContent.site.hiddenSections)
    ? studioContent.site.hiddenSections
    : [];
  const hiddenSet = new Set(hidden);

  document.querySelectorAll('[data-section-id]').forEach((sec) => {
    const id = sec.dataset.sectionId;
    sec.hidden = hiddenSet.has(id);
  });

  // Hide nav & footer links targeting removed sections
  SITE_SECTIONS.forEach((sec) => {
    if (!sec.hrefs.length) return;
    const isHidden =
      sec.id === 'collection'
        ? hiddenSet.has('collection') && hiddenSet.has('wardrobeBanner')
        : hiddenSet.has(sec.id);
    sec.hrefs.forEach((href) => {
      document.querySelectorAll(`nav a[href="${href}"], .mobile-nav-list a[href="${href}"], .footer-col a[href="${href}"]`).forEach((link) => {
        const li = link.closest('li');
        if (li) {
          li.hidden = isHidden;
        } else {
          link.hidden = isHidden;
        }
      });
    });
  });

  // Keep wardrobe link alive if collection is visible even when banner is hidden
  if (hiddenSet.has('wardrobeBanner') && !hiddenSet.has('collection')) {
    const colEl = document.querySelector('.collection-section');
    if (colEl && !colEl.id) colEl.id = 'wardrobe-grid';
  }
}

function renderSiteCopy() {
  const site = studioContent.site || DEFAULT_STUDIO_CONTENT.site;
  applyThemeColors(site.theme);
  applySectionVisibility();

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

  document.querySelectorAll('.currency-label').forEach((el) => {
    el.textContent = getCurrency();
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

  productGrid.innerHTML =
    filtered
      .map((item) => {
        const realIdx = products.indexOf(item);
        return `
      <article class="product-card" data-product-id="${escapeHtml(item.id)}">
        <div class="product-media">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" data-swap-item="product:${realIdx}" loading="lazy" />
          ${
            adminSession.verified && visualEditEnabled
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
          <p class="product-price">${escapeHtml(formatMoney(item.price))}</p>
        </div>
        <p class="product-sub">${escapeHtml(item.subtitle)}</p>
      </article>
    `;
      })
      .join('') +
    (adminSession.verified && visualEditEnabled
      ? `<button type="button" class="admin-add-card" data-open-composer="product">
           <span class="admin-add-plus">+</span>
           <strong>Add Clothing Piece</strong>
           <span>Place a new garment directly into The Petite Wardrobe</span>
         </button>`
      : '');

  filterTabs.forEach((tab) => {
    const isActive = tab.dataset.category === category;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });
}

function renderPosts() {
  const journalGrid = document.getElementById('journalGrid');
  const posts = getPosts();

  if (posts.length === 0 && !(adminSession.verified && visualEditEnabled)) {
    journalGrid.innerHTML =
      '<p style="color: var(--muted-ink);">New atelier dispatches arriving soon.</p>';
    return;
  }

  journalGrid.innerHTML =
    posts
      .map(
        (post, idx) => `
      <article class="journal-card" data-post-id="${escapeHtml(post.id)}">
        ${
          post.coverImage
            ? `<div class="journal-card-media" style="position:relative;">
                <img src="${escapeHtml(post.coverImage)}" alt="${escapeHtml(post.title)}" data-swap-item="post:${idx}" loading="lazy" />
                ${
                  adminSession.verified && visualEditEnabled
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
      .join('') +
    (adminSession.verified && visualEditEnabled
      ? `<button type="button" class="admin-add-card" data-open-composer="post">
           <span class="admin-add-plus">+</span>
           <strong>Write New Essay</strong>
           <span>Publish a story, lookbook note, or studio dispatch</span>
         </button>`
      : '');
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

  if (videos.length === 0 && !(adminSession.verified && visualEditEnabled)) {
    wrap.hidden = true;
    grid.innerHTML = '';
    return;
  }

  wrap.hidden = false;
  grid.innerHTML =
    videos
      .map(
        (vid, idx) => `
      <article class="video-card" style="position:relative;">
        ${
          adminSession.verified && visualEditEnabled
            ? `<div class="admin-inline-card-bar">
                <button type="button" class="admin-inline-pill" data-del-vid="${idx}">Remove</button>
              </div>`
            : ''
        }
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
      .join('') +
    (adminSession.verified && visualEditEnabled
      ? `<button type="button" class="admin-add-card" style="min-height: 280px;" data-open-composer="video">
           <span class="admin-add-plus">+</span>
           <strong>Post Runway or Atelier Film</strong>
           <span>Upload an MP4/WebM clip or paste a YouTube / Vimeo link</span>
         </button>`
      : '');
}

function renderEndorsed(type = activeEndorsedType) {
  activeEndorsedType = type;
  const grid = document.getElementById('endorsedGrid');
  const countEl = document.getElementById('endorsedCount');
  const items = getEndorsed();
  const filtered = type === 'all' ? items : items.filter((item) => item.type === type);

  countEl.textContent = `${filtered.length} Studio ${filtered.length === 1 ? 'Pick' : 'Picks'}`;

  grid.innerHTML =
    filtered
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
            adminSession.verified && visualEditEnabled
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
      .join('') +
    (adminSession.verified && visualEditEnabled
      ? `<button type="button" class="admin-add-card" data-open-composer="endorsed">
           <span class="admin-add-plus">+</span>
           <strong>Add Watch or Companion</strong>
           <span>Endorse another timepiece or clothing piece for clients</span>
         </button>`
      : '');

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
  const checkoutForm = document.getElementById('bagCheckoutForm');

  if (bag.length === 0) {
    bagItemsEl.innerHTML = `
      <div class="bag-empty">
        <p>Your studio selection is currently empty.</p>
        <p>Explore The Petite Wardrobe to add tailored pieces.</p>
      </div>
    `;
    bagSubtotalEl.textContent = formatMoney(0);
    if (checkoutForm) checkoutForm.hidden = true;
    bagFooterEl.style.opacity = '0.65';
    return;
  }

  if (checkoutForm) checkoutForm.hidden = false;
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
            <p class="bag-item-meta">Size: ${escapeHtml(entry.size)} &bull; ${escapeHtml(formatMoney(product.price))}</p>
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

  bagSubtotalEl.textContent = formatMoney(subtotal);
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
  document.getElementById('pmPrice').textContent = formatMoney(product.price);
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
          <small style="display:block; color: var(--muted-ink);">${escapeHtml(formatMoney(item.price))}</small>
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
  document.getElementById('jmReadTime').textContent = estimateWordStats(
    post.body || post.excerpt || ''
  ).label;
  document.getElementById('jmTitle').textContent = post.title;
  const excerptEl = document.getElementById('jmExcerpt');
  excerptEl.textContent = post.excerpt || '';
  excerptEl.hidden = !post.excerpt;
  document.getElementById('jmContent').innerHTML = renderMarkdown(post.body || post.excerpt || '');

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
          <span>${escapeHtml(formatMoney(item.price))} &bull; ${escapeHtml(item.categoryLabel || '')}</span>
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

  // Inject or remove inline "Remove Section" buttons in Visual Edit mode
  document.querySelectorAll('.admin-remove-section-btn').forEach((btn) => btn.remove());
  if (active) {
    document.querySelectorAll('[data-section-id]').forEach((sec) => {
      if (sec.hidden) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'admin-remove-section-btn';
      btn.dataset.removeSection = sec.dataset.sectionId;
      btn.textContent = 'Remove Section';
      sec.appendChild(btn);
    });
  }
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
          <small>${escapeHtml(formatMoney(item.price))} &bull; ${escapeHtml(item.categoryLabel || item.category)}</small>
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
        if (post.body && post.body.includes(upload.previewUrl)) {
          post.body = post.body.split(upload.previewUrl).join(upload.publicPath);
        }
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

  // Remove Section directly on the page in Visual Edit mode
  const removeSecBtn = target.closest('[data-remove-section]');
  if (removeSecBtn && adminSession.verified && visualEditEnabled) {
    e.preventDefault();
    e.stopPropagation();
    const secId = removeSecBtn.dataset.removeSection;
    if (!Array.isArray(studioContent.site.hiddenSections)) {
      studioContent.site.hiddenSections = [];
    }
    if (!studioContent.site.hiddenSections.includes(secId)) {
      studioContent.site.hiddenSections.push(secId);
    }
    markDraftDirty();
    showStudioToast('Section removed! Restore anytime from "Sections" in the Studio bar.');
    return;
  }

  // Let staff edit header nav links, brand wordmark, filter tabs, and buttons directly without triggering navigation
  if (
    adminSession.verified &&
    visualEditEnabled &&
    (target.closest('[data-site]') || target.closest('[data-site-multiline]'))
  ) {
    if (target.closest('a[href], button[data-site]')) {
      e.preventDefault();
    }
    return;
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

  // Open Split-Preview Visual Composer or Full-Screen Essay Studio
  const openCompBtn = target.closest('[data-open-composer]');
  if (openCompBtn && adminSession.verified) {
    const kind = openCompBtn.dataset.openComposer;
    if (kind === 'post') {
      openEssayStudio(-1);
    } else {
      openVisualComposer(kind, -1);
    }
    return;
  }

  const inlineEditPost = target.closest('[data-inline-edit-post]');
  if (inlineEditPost && adminSession.verified) {
    e.preventDefault();
    e.stopPropagation();
    openEssayStudio(Number(inlineEditPost.dataset.inlineEditPost));
    return;
  }

  // Inline Edit pills on Product and Endorsed cards open Split-Preview Composer
  const inlineEditProd = target.closest('[data-inline-edit-prod]');
  if (inlineEditProd && adminSession.verified) {
    openVisualComposer('product', Number(inlineEditProd.dataset.inlineEditProd));
    return;
  }

  const inlineEditEnd = target.closest('[data-inline-edit-end]');
  if (inlineEditEnd && adminSession.verified) {
    openVisualComposer('endorsed', Number(inlineEditEnd.dataset.inlineEditEnd));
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
        if (key === 'brandName') {
          document.querySelectorAll('[data-site="brandName"]').forEach((node) => {
            if (node !== el) node.textContent = val;
          });
        }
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
  renderAllStudioSections();
});
document.getElementById('quickAddClothingBtn').addEventListener('click', () => {
  openVisualComposer('product', -1);
});
document.getElementById('quickAddEndorsedBtn').addEventListener('click', () => {
  openVisualComposer('endorsed', -1);
});
document.getElementById('quickAddPostBtn').addEventListener('click', () => {
  openEssayStudio(-1);
});
document.getElementById('quickAddVideoBtn').addEventListener('click', () => {
  openVisualComposer('video', -1);
});

// ==========================================================================
// WEBSITE COLORS & PALETTE STUDIO
// ==========================================================================

const THEME_PRESETS = {
  avelle: {
    oxblood: '#4D1119',
    oxbloodDeep: '#380A10',
    alabaster: '#F7F3EE',
    stone: '#EFEAE3',
    espresso: '#231A17',
    mutedInk: '#6A5D58'
  },
  espresso: {
    oxblood: '#1C1917',
    oxbloodDeep: '#0C0A09',
    alabaster: '#FAF7F2',
    stone: '#EFECE6',
    espresso: '#1C1917',
    mutedInk: '#57534E'
  },
  champagne: {
    oxblood: '#6E4E37',
    oxbloodDeep: '#4E3524',
    alabaster: '#F9F5EF',
    stone: '#F0E9DF',
    espresso: '#2D221B',
    mutedInk: '#78665A'
  },
  emerald: {
    oxblood: '#16382E',
    oxbloodDeep: '#0E241E',
    alabaster: '#F6F4EF',
    stone: '#EAE7DF',
    espresso: '#1A2420',
    mutedInk: '#5A6962'
  },
  slate: {
    oxblood: '#1E293B',
    oxbloodDeep: '#0F172A',
    alabaster: '#F5F4F1',
    stone: '#EAE8E3',
    espresso: '#0F172A',
    mutedInk: '#5B6472'
  }
};

const themeModal = document.getElementById('themeModal');
let tempThemeDraft = null;

function syncColorModalInputs(theme) {
  const t = { ...DEFAULT_STUDIO_CONTENT.site.theme, ...(theme || {}) };
  document.getElementById('colorOxblood').value = t.oxblood;
  document.getElementById('hexOxblood').textContent = t.oxblood.toUpperCase();
  document.getElementById('colorAlabaster').value = t.alabaster;
  document.getElementById('hexAlabaster').textContent = t.alabaster.toUpperCase();
  document.getElementById('colorStone').value = t.stone;
  document.getElementById('hexStone').textContent = t.stone.toUpperCase();
  document.getElementById('colorEspresso').value = t.espresso;
  document.getElementById('hexEspresso').textContent = t.espresso.toUpperCase();
  document.getElementById('colorMutedInk').value = t.mutedInk;
  document.getElementById('hexMutedInk').textContent = t.mutedInk.toUpperCase();
}

document.getElementById('openThemeModalBtn').addEventListener('click', () => {
  if (!adminSession.verified) return;
  tempThemeDraft = {
    ...DEFAULT_STUDIO_CONTENT.site.theme,
    ...((studioContent.site && studioContent.site.theme) || {})
  };
  syncColorModalInputs(tempThemeDraft);
  openModal(themeModal);
});

document.getElementById('closeThemeModal').addEventListener('click', () => {
  applyThemeColors();
  closeModal(themeModal);
});

document.querySelectorAll('.theme-preset-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const preset = THEME_PRESETS[btn.dataset.preset];
    if (!preset) return;
    tempThemeDraft = { ...preset };
    syncColorModalInputs(tempThemeDraft);
    applyThemeColors(tempThemeDraft);
    document.querySelectorAll('.theme-preset-btn').forEach((b) => {
      b.classList.toggle('is-active', b === btn);
    });
  });
});

[
  ['colorOxblood', 'oxblood', 'hexOxblood'],
  ['colorAlabaster', 'alabaster', 'hexAlabaster'],
  ['colorStone', 'stone', 'hexStone'],
  ['colorEspresso', 'espresso', 'hexEspresso'],
  ['colorMutedInk', 'mutedInk', 'hexMutedInk']
].forEach(([inputId, key, hexId]) => {
  document.getElementById(inputId).addEventListener('input', (e) => {
    if (!tempThemeDraft) tempThemeDraft = { ...DEFAULT_STUDIO_CONTENT.site.theme };
    const val = e.target.value;
    tempThemeDraft[key] = val;
    if (key === 'oxblood') tempThemeDraft.oxbloodDeep = darkenHex(val);
    document.getElementById(hexId).textContent = val.toUpperCase();
    applyThemeColors(tempThemeDraft);
  });
});

document.getElementById('resetThemeBtn').addEventListener('click', () => {
  tempThemeDraft = { ...THEME_PRESETS.avelle };
  syncColorModalInputs(tempThemeDraft);
  applyThemeColors(tempThemeDraft);
});

document.getElementById('themeColorForm').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!adminSession.verified || !tempThemeDraft) return;
  studioContent.site.theme = { ...tempThemeDraft };
  closeModal(themeModal);
  markDraftDirty();
  showStudioToast('Website colors updated! Click "Save & Publish Live" when ready.');
});

// ==========================================================================
// MANAGE SECTIONS (REMOVE OR RESTORE ANY SECTION)
// ==========================================================================

const sectionsModal = document.getElementById('sectionsModal');
const sectionsToggleList = document.getElementById('sectionsToggleList');

function renderSectionsModalList() {
  const hidden = new Set(
    Array.isArray(studioContent.site && studioContent.site.hiddenSections)
      ? studioContent.site.hiddenSections
      : []
  );
  sectionsToggleList.innerHTML = SITE_SECTIONS.map(
    (sec) => `
    <div class="section-toggle-row">
      <div>
        <strong>${escapeHtml(sec.name)}</strong>
        <small>${escapeHtml(sec.desc)}</small>
      </div>
      <label class="avelle-switch" aria-label="Toggle ${escapeHtml(sec.name)}">
        <input type="checkbox" data-toggle-section="${escapeHtml(sec.id)}" ${
      hidden.has(sec.id) ? '' : 'checked'
    } />
        <span class="avelle-switch-slider"></span>
      </label>
    </div>
  `
  ).join('');
}

sectionsToggleList.addEventListener('change', (e) => {
  if (!adminSession.verified) return;
  const input = e.target.closest('[data-toggle-section]');
  if (!input) return;
  const secId = input.dataset.toggleSection;
  if (!Array.isArray(studioContent.site.hiddenSections)) {
    studioContent.site.hiddenSections = [];
  }
  if (input.checked) {
    studioContent.site.hiddenSections = studioContent.site.hiddenSections.filter((id) => id !== secId);
  } else if (!studioContent.site.hiddenSections.includes(secId)) {
    studioContent.site.hiddenSections.push(secId);
  }
  markDraftDirty();
  showStudioToast(
    input.checked
      ? 'Section restored! Click "Save & Publish Live" when ready.'
      : 'Section hidden! Click "Save & Publish Live" when ready.'
  );
});

document.getElementById('openSectionsModalBtn').addEventListener('click', () => {
  if (!adminSession.verified) return;
  renderSectionsModalList();
  openModal(sectionsModal);
});
document.getElementById('closeSectionsModal').addEventListener('click', () => closeModal(sectionsModal));
document.getElementById('sectionsDoneBtn').addEventListener('click', () => closeModal(sectionsModal));
document.getElementById('restoreAllSectionsBtn').addEventListener('click', () => {
  if (!adminSession.verified) return;
  studioContent.site.hiddenSections = [];
  renderSectionsModalList();
  markDraftDirty();
  showStudioToast('All sections restored! Click "Save & Publish Live" when ready.');
});

// ==========================================================================
// FULL-SCREEN AVELLE ESSAY STUDIO (MARKDOWN + LIVE MAGAZINE PREVIEW)
// ==========================================================================

const essayEditorModal = document.getElementById('essayEditorModal');
const essayWorkspace = document.getElementById('essayWorkspace');
const essayCoverFile = document.getElementById('essayCoverFile');
const essayCoverDrop = document.getElementById('essayCoverDrop');
const essayCoverThumb = document.getElementById('essayCoverThumb');
const essayCoverUrlInput = document.getElementById('essayCoverUrlInput');
const essayTitleInput = document.getElementById('essayTitleInput');
const essayCategoryInput = document.getElementById('essayCategoryInput');
const essayDateInput = document.getElementById('essayDateInput');
const essayExcerptInput = document.getElementById('essayExcerptInput');
const essayBodyInput = document.getElementById('essayBodyInput');
const essayInlineImgFile = document.getElementById('essayInlineImgFile');

let essayStagedCoverFile = null;
let essayCurrentCoverUrl = './assets/images/atelier-studio.jpg';

function openEssayStudio(editIdx = -1) {
  if (!adminSession.verified) return;
  essayStagedCoverFile = null;
  document.getElementById('essayEditIndex').value = String(editIdx);
  document.getElementById('essayEditorTitleLabel').textContent =
    editIdx >= 0 ? 'Editing Journal Essay' : 'New Atelier Essay';

  const post = editIdx >= 0 ? studioContent.posts[editIdx] : null;
  essayCurrentCoverUrl = post ? post.coverImage || '' : './assets/images/atelier-studio.jpg';
  essayCoverThumb.src = essayCurrentCoverUrl || './assets/images/atelier-studio.jpg';
  essayCoverUrlInput.value = essayCurrentCoverUrl;
  essayTitleInput.value = post ? post.title : '';
  essayCategoryInput.value = post ? post.category || 'Atelier Notes' : 'Atelier Notes';
  essayDateInput.value = post ? post.date || 'December 2026' : 'December 2026';
  essayExcerptInput.value = post ? post.excerpt || '' : '';
  essayBodyInput.value = post ? post.body || '' : '';
  essayCoverFile.value = '';

  setEssayViewMode(window.innerWidth <= 960 ? 'write' : 'split');
  syncEssayPreview();
  openModal(essayEditorModal);
  setTimeout(() => essayTitleInput.focus(), 60);
}

function setEssayViewMode(mode) {
  essayWorkspace.classList.remove('is-write', 'is-split', 'is-preview');
  essayWorkspace.classList.add(`is-${mode}`);
  document.querySelectorAll('.essay-view-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.essayView === mode);
  });
}

function syncEssayPreview() {
  const title = essayTitleInput.value.trim() || 'Untitled Essay';
  const cat = essayCategoryInput.value.trim() || 'Atelier Notes';
  const date = essayDateInput.value.trim() || 'December 2026';
  const excerpt = essayExcerptInput.value.trim();
  const body = essayBodyInput.value;

  const stats = estimateWordStats(body);
  document.getElementById('essayWordStats').textContent = `${stats.words} words \u2022 ${stats.label}`;
  document.getElementById('essayPreviewReadTime').textContent = stats.label;
  document.getElementById('essayPreviewMeta').textContent = `${cat.toUpperCase()} \u2022 ${date.toUpperCase()}`;
  document.getElementById('essayPreviewTitle').textContent = title;

  const previewExcerpt = document.getElementById('essayPreviewExcerpt');
  previewExcerpt.textContent = excerpt;
  previewExcerpt.hidden = !excerpt;

  const coverWrap = document.getElementById('essayPreviewCoverWrap');
  const coverImg = document.getElementById('essayPreviewCover');
  if (essayCurrentCoverUrl) {
    coverWrap.hidden = false;
    coverImg.src = essayCurrentCoverUrl;
  } else {
    coverWrap.hidden = true;
  }

  document.getElementById('essayPreviewBody').innerHTML = renderMarkdown(
    body || '*Start writing on the left to preview your formatted essay here...*'
  );
}

function applyMarkdownAction(action) {
  const ta = essayBodyInput;
  const start = ta.selectionStart;
  const end = ta.selectionEnd;
  const value = ta.value;
  const selected = value.slice(start, end);

  const wrapInline = (prefix, suffix, placeholder) => {
    const inner = selected || placeholder;
    const replacement = `${prefix}${inner}${suffix}`;
    ta.setRangeText(replacement, start, end, 'select');
    if (!selected) {
      ta.setSelectionRange(start + prefix.length, start + prefix.length + placeholder.length);
    }
  };

  const prefixLines = (linePrefix, placeholder) => {
    const lineStart = value.lastIndexOf('\n', start - 1) + 1;
    const lineEndIdx = value.indexOf('\n', end);
    const lineEnd = lineEndIdx === -1 ? value.length : lineEndIdx;
    const block = value.slice(lineStart, lineEnd) || placeholder;
    const updated = block
      .split('\n')
      .map((l, idx) =>
        linePrefix === '1. ' ? `${idx + 1}. ${l.replace(/^\d+\.\s+/, '')}` : `${linePrefix}${l}`
      )
      .join('\n');
    ta.setRangeText(updated, lineStart, lineEnd, 'end');
  };

  switch (action) {
    case 'h1':
      prefixLines('# ', 'Major Heading');
      break;
    case 'h2':
      prefixLines('## ', 'Section Heading');
      break;
    case 'h3':
      prefixLines('### ', 'Subheading');
      break;
    case 'bold':
      wrapInline('**', '**', 'emphasized text');
      break;
    case 'italic':
      wrapInline('*', '*', 'italicized text');
      break;
    case 'strike':
      wrapInline('~~', '~~', 'crossed text');
      break;
    case 'code':
      wrapInline('`', '`', 'atelier note');
      break;
    case 'quote':
      prefixLines('> ', 'True elegance lies in proportion.');
      break;
    case 'ul':
      prefixLines('- ', 'First atelier note');
      break;
    case 'ol':
      prefixLines('1. ', 'First step');
      break;
    case 'hr': {
      const insert = '\n\n---\n\n';
      ta.setRangeText(insert, start, end, 'end');
      break;
    }
    case 'link': {
      const url = window.prompt('Enter the link URL (https://...):', 'https://');
      if (url) {
        const label = selected || 'link text';
        ta.setRangeText(`[${label}](${url.trim()})`, start, end, 'end');
      }
      break;
    }
    default:
      break;
  }

  ta.focus();
  syncEssayPreview();
}

document.querySelectorAll('.essay-view-btn').forEach((btn) => {
  btn.addEventListener('click', () => setEssayViewMode(btn.dataset.essayView));
});

document.querySelectorAll('.md-tool-btn[data-md]').forEach((btn) => {
  btn.addEventListener('click', () => applyMarkdownAction(btn.dataset.md));
});

essayBodyInput.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && !e.shiftKey) {
    const k = e.key.toLowerCase();
    if (k === 'b') {
      e.preventDefault();
      applyMarkdownAction('bold');
    } else if (k === 'i') {
      e.preventDefault();
      applyMarkdownAction('italic');
    } else if (k === 'k') {
      e.preventDefault();
      applyMarkdownAction('link');
    }
  }
});

[essayTitleInput, essayCategoryInput, essayDateInput, essayExcerptInput, essayBodyInput].forEach(
  (el) => el.addEventListener('input', syncEssayPreview)
);

essayCoverUrlInput.addEventListener('input', (e) => {
  const val = e.target.value.trim();
  if (val) {
    essayStagedCoverFile = null;
    essayCurrentCoverUrl = val;
    essayCoverThumb.src = val;
    syncEssayPreview();
  }
});

function previewEssayCoverFile(file) {
  if (!file || !file.type.startsWith('image/')) return;
  essayStagedCoverFile = file;
  const reader = new FileReader();
  reader.onload = () => {
    essayCurrentCoverUrl = String(reader.result || '');
    essayCoverThumb.src = essayCurrentCoverUrl;
    syncEssayPreview();
  };
  reader.readAsDataURL(file);
}

essayCoverFile.addEventListener('change', (e) => {
  if (e.target.files && e.target.files[0]) previewEssayCoverFile(e.target.files[0]);
});
['dragenter', 'dragover'].forEach((evt) => {
  essayCoverDrop.addEventListener(evt, (e) => e.preventDefault());
});
essayCoverDrop.addEventListener('drop', (e) => {
  e.preventDefault();
  const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
  if (file) previewEssayCoverFile(file);
});

essayInlineImgFile.addEventListener('change', async (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const staged = await stageMediaUpload(file, 'posts');
  const caption = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
  const snippet = `\n\n![${caption}](${staged.previewUrl})\n\n`;
  const ta = essayBodyInput;
  ta.setRangeText(snippet, ta.selectionStart, ta.selectionEnd, 'end');
  ta.focus();
  essayInlineImgFile.value = '';
  syncEssayPreview();
});

document.getElementById('closeEssayEditorBtn').addEventListener('click', () => {
  closeModal(essayEditorModal);
});
document.getElementById('essayBackBtn').addEventListener('click', () => {
  closeModal(essayEditorModal);
});

document.getElementById('essaySaveBtn').addEventListener('click', async () => {
  if (!adminSession.verified) return;
  const title = essayTitleInput.value.trim();
  if (!title) {
    showStudioToast('Please enter an essay headline before saving.');
    essayTitleInput.focus();
    return;
  }

  let coverImage = essayCurrentCoverUrl || './assets/images/atelier-studio.jpg';
  if (essayStagedCoverFile) {
    const staged = await stageMediaUpload(essayStagedCoverFile, 'posts');
    coverImage = staged.previewUrl;
  }

  const editIdx = Number(document.getElementById('essayEditIndex').value);
  const postObj = {
    id:
      editIdx >= 0 && studioContent.posts[editIdx]
        ? studioContent.posts[editIdx].id
        : `${slugify(title)}-${Date.now().toString(36)}`,
    title,
    category: essayCategoryInput.value.trim() || 'Atelier Notes',
    date: essayDateInput.value.trim() || 'December 2026',
    coverImage,
    excerpt: essayExcerptInput.value.trim(),
    body: essayBodyInput.value.trim()
  };

  if (editIdx >= 0 && studioContent.posts[editIdx]) {
    studioContent.posts[editIdx] = postObj;
  } else {
    studioContent.posts.unshift(postObj);
  }

  closeModal(essayEditorModal);
  markDraftDirty();
  showStudioToast('Essay saved! Click "Save & Publish Live" when ready.');
});

// ==========================================================================
// SPLIT-PREVIEW VISUAL COMPOSER LOGIC
// ==========================================================================

const composerModal = document.getElementById('composerModal');
const composerMediaDrop = document.getElementById('composerMediaDrop');
const composerMediaFile = document.getElementById('composerMediaFile');
const composerLiveCard = document.getElementById('composerLiveCard');
const composerDropHint = document.getElementById('composerDropHint');
const composerPhotoLinkWrap = document.getElementById('compPhotoLinkWrap');
let compStagedFile = null;
let compPreviewMediaUrl = '';
let compProdCategory = 'tailoring';
let compEndType = 'watches';

function openVisualComposer(kind = 'product', editIdx = -1) {
  if (!adminSession.verified) return;
  compStagedFile = null;
  document.getElementById('composerForm').reset();
  document.getElementById('compKind').value = kind;
  document.getElementById('compEditIndex').value = String(editIdx);

  document.getElementById('compFieldsProduct').hidden = kind !== 'product';
  document.getElementById('compFieldsEndorsed').hidden = kind !== 'endorsed';
  document.getElementById('compFieldsPost').hidden = kind !== 'post';
  document.getElementById('compFieldsVideo').hidden = kind !== 'video';

  composerMediaFile.accept =
    kind === 'video' ? 'video/mp4,video/webm,video/quicktime' : 'image/*';
  composerPhotoLinkWrap.hidden = kind === 'video';
  composerDropHint.innerHTML =
    kind === 'video'
      ? '<span>Click or drop an MP4 / WebM video here</span>'
      : '<span>Click or drop a photo right onto this card</span>';

  const titles = {
    product: ['THE PETITE WARDROBE', editIdx >= 0 ? 'Edit Clothing Piece' : 'Add Clothing Piece'],
    endorsed: ['ENDORSED BY AVELLE', editIdx >= 0 ? 'Edit Endorsed Item' : 'Add Watch or Companion'],
    post: ['ATELIER JOURNAL', editIdx >= 0 ? 'Edit Essay' : 'Write New Essay'],
    video: ['STUDIO FILMS', 'Post Runway or Atelier Film']
  };
  document.getElementById('composerEyebrow').textContent = titles[kind][0];
  document.getElementById('composerTitle').textContent = titles[kind][1];
  document.getElementById('composerSubmitBtn').textContent =
    editIdx >= 0 ? 'Save Changes' : 'Add to Page';

  if (kind === 'product') {
    const item = editIdx >= 0 ? studioContent.products[editIdx] : null;
    compProdCategory = item ? item.category : 'tailoring';
    compPreviewMediaUrl = item ? item.image : './assets/images/prod-blazer.jpg';
    document.getElementById('compProdName').value = item ? item.name : '';
    document.getElementById('compProdPrice').value = item ? item.price : '';
    document.getElementById('compProdSubtitle').value = item ? item.subtitle : '';
    document.getElementById('compProdFabric').value = item ? item.fabric : '';
    document.getElementById('compProdFit').value = item ? item.fit : '';
    document.getElementById('compProdDesc').value = item ? item.description : '';
    document.getElementById('compPhotoUrl').value = item ? item.image : '';

    document.querySelectorAll('#compProdCatPills .comp-pill').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.val === compProdCategory);
    });
    const activeSizes = item && item.sizes ? item.sizes : ['XXS P', 'XS P', 'S P', 'M P', 'L P'];
    document.querySelectorAll('#compProdSizePills .comp-pill').forEach((btn) => {
      btn.classList.toggle('is-active', activeSizes.includes(btn.dataset.sizeOpt));
    });
  } else if (kind === 'endorsed') {
    const item = editIdx >= 0 ? studioContent.endorsed[editIdx] : null;
    compEndType = item ? item.type : 'watches';
    compPreviewMediaUrl = item ? item.image : './assets/images/endorsed-watch-gold.svg';
    document.getElementById('compEndName').value = item ? item.name : '';
    document.getElementById('compEndPrice').value = item ? item.price : '';
    document.getElementById('compEndMaker').value = item ? item.maker : '';
    document.getElementById('compEndNote').value = item ? item.note : '';
    document.getElementById('compEndLink').value = item ? item.link : '';
    document.getElementById('compPhotoUrl').value = item ? item.image : '';

    document.querySelectorAll('#compEndTypePills .comp-pill').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.val === compEndType);
    });
  } else if (kind === 'post') {
    const post = editIdx >= 0 ? studioContent.posts[editIdx] : null;
    compPreviewMediaUrl = post ? post.coverImage : './assets/images/atelier-studio.jpg';
    document.getElementById('compPostTitle').value = post ? post.title : '';
    document.getElementById('compPostCat').value = post ? post.category : 'Atelier Notes';
    document.getElementById('compPostDate').value = post ? post.date : 'December 2026';
    document.getElementById('compPostExcerpt').value = post ? post.excerpt : '';
    document.getElementById('compPostBody').value = post ? post.body : '';
    document.getElementById('compPhotoUrl').value = post ? post.coverImage : '';
  } else if (kind === 'video') {
    compPreviewMediaUrl = '';
    document.getElementById('compVideoCat').value = 'Runway Film';
    document.getElementById('compVideoDate').value = 'December 2026';
  }

  renderComposerLivePreview();
  openModal(composerModal);
}

function renderComposerLivePreview() {
  const kind = document.getElementById('compKind').value;

  if (kind === 'product') {
    const name = document.getElementById('compProdName').value.trim() || 'New Clothing Piece';
    const price = document.getElementById('compProdPrice').value.trim() || '145';
    const sub =
      document.getElementById('compProdSubtitle').value.trim() || 'Considered petite silhouette';
    composerLiveCard.innerHTML = `
      <div class="composer-live-media">
        <img src="${escapeHtml(compPreviewMediaUrl || './assets/images/prod-blazer.jpg')}" alt="${escapeHtml(name)}" />
      </div>
      <div class="composer-live-body">
        <div class="product-info" style="padding-top:0;">
          <h3 class="product-name">${escapeHtml(name)}</h3>
          <p class="product-price">${escapeHtml(formatMoney(price))}</p>
        </div>
        <p class="product-sub">${escapeHtml(sub)}</p>
      </div>
    `;
  } else if (kind === 'endorsed') {
    const name = document.getElementById('compEndName').value.trim() || 'Curated Companion Piece';
    const maker = document.getElementById('compEndMaker').value.trim() || 'Partner House';
    const price = document.getElementById('compEndPrice').value.trim() || '£480';
    const note =
      document.getElementById('compEndNote').value.trim() ||
      'Recommended by AVELLE to complement your tailored wardrobe.';
    const badge = ENDORSED_LABELS[compEndType] || 'Studio Pick';
    composerLiveCard.innerHTML = `
      <div class="composer-live-media">
        <img src="${escapeHtml(compPreviewMediaUrl || './assets/images/endorsed-watch-gold.svg')}" alt="${escapeHtml(name)}" />
        <span class="endorsed-badge">${escapeHtml(badge)}</span>
      </div>
      <div class="composer-live-body">
        <p class="endorsed-maker">${escapeHtml(maker)}</p>
        <div class="endorsed-title-row">
          <h3>${escapeHtml(name)}</h3>
          <span class="endorsed-price">${escapeHtml(price)}</span>
        </div>
        <p class="endorsed-note" style="margin-bottom:0;">${escapeHtml(note)}</p>
      </div>
    `;
  } else if (kind === 'post') {
    const title = document.getElementById('compPostTitle').value.trim() || 'Your Essay Title';
    const cat = document.getElementById('compPostCat').value.trim() || 'Atelier Notes';
    const date = document.getElementById('compPostDate').value.trim() || 'December 2026';
    const excerpt =
      document.getElementById('compPostExcerpt').value.trim() ||
      'Your editorial introduction will appear here...';
    composerLiveCard.innerHTML = `
      <div class="composer-live-media is-landscape">
        <img src="${escapeHtml(compPreviewMediaUrl || './assets/images/atelier-studio.jpg')}" alt="${escapeHtml(title)}" />
      </div>
      <div class="composer-live-body">
        <span class="journal-meta">${escapeHtml(cat)} &bull; ${escapeHtml(date)}</span>
        <h3 class="journal-title" style="font-size:1.4rem;">${escapeHtml(title)}</h3>
        <p class="journal-excerpt" style="margin-bottom:0;">${escapeHtml(excerpt)}</p>
      </div>
    `;
  } else if (kind === 'video') {
    const title = document.getElementById('compVideoTitle').value.trim() || 'Atelier Motion Film';
    const cat = document.getElementById('compVideoCat').value.trim() || 'Runway Film';
    const date = document.getElementById('compVideoDate').value.trim() || 'December 2026';
    const caption =
      document.getElementById('compVideoCaption').value.trim() ||
      'Behind the scenes in the AVELLE design studio.';
    const url = compPreviewMediaUrl || document.getElementById('compVideoUrl').value.trim();
    const mediaHtml = url
      ? parseVideoMarkup({ title, videoUrl: url })
      : '<div style="height:100%;display:flex;align-items:center;justify-content:center;color:rgba(247,243,238,0.65);font-size:0.85rem;padding:1rem;text-align:center;">Drop a video file or paste a YouTube / Vimeo link</div>';
    composerLiveCard.innerHTML = `
      <div class="composer-live-video">${mediaHtml}</div>
      <div class="composer-live-body">
        <span class="journal-meta">${escapeHtml(cat)} &bull; ${escapeHtml(date)}</span>
        <h3 class="journal-title" style="font-size:1.35rem;">${escapeHtml(title)}</h3>
        <p class="journal-excerpt" style="margin-bottom:0;">${escapeHtml(caption)}</p>
      </div>
    `;
  }
}

document.querySelectorAll('#compProdCatPills .comp-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    compProdCategory = btn.dataset.val;
    document.querySelectorAll('#compProdCatPills .comp-pill').forEach((b) => {
      b.classList.toggle('is-active', b === btn);
    });
  });
});

document.querySelectorAll('#compProdSizePills .comp-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('is-active');
  });
});

document.querySelectorAll('#compEndTypePills .comp-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    compEndType = btn.dataset.val;
    document.querySelectorAll('#compEndTypePills .comp-pill').forEach((b) => {
      b.classList.toggle('is-active', b === btn);
    });
    if (!compStagedFile && Number(document.getElementById('compEditIndex').value) < 0) {
      compPreviewMediaUrl =
        compEndType === 'watches'
          ? './assets/images/endorsed-watch-gold.svg'
          : './assets/images/cat-knits.jpg';
    }
    renderComposerLivePreview();
  });
});

document.getElementById('composerForm').addEventListener('input', (e) => {
  if (e.target.id === 'compPhotoUrl') {
    const val = e.target.value.trim();
    if (val) {
      compStagedFile = null;
      compPreviewMediaUrl = val;
    }
  }
  renderComposerLivePreview();
});

function handleComposerMediaFile(file) {
  if (!file) return;
  const kind = document.getElementById('compKind').value;
  if (kind === 'video' && file.size > 20 * 1024 * 1024) {
    showStudioToast('Video is over 20MB — please paste a YouTube or Vimeo link instead.');
    return;
  }
  compStagedFile = file;
  if (kind === 'video') {
    compPreviewMediaUrl = URL.createObjectURL(file);
    renderComposerLivePreview();
  } else {
    const reader = new FileReader();
    reader.onload = () => {
      compPreviewMediaUrl = String(reader.result || '');
      renderComposerLivePreview();
    };
    reader.readAsDataURL(file);
  }
  composerDropHint.innerHTML = `<span>Selected: ${escapeHtml(file.name)}</span>`;
}

composerMediaFile.addEventListener('change', (e) => {
  if (e.target.files && e.target.files[0]) handleComposerMediaFile(e.target.files[0]);
});

['dragenter', 'dragover'].forEach((evt) => {
  composerMediaDrop.addEventListener(evt, (e) => {
    e.preventDefault();
    composerMediaDrop.classList.add('is-dragover');
  });
});
['dragleave', 'drop'].forEach((evt) => {
  composerMediaDrop.addEventListener(evt, (e) => {
    e.preventDefault();
    composerMediaDrop.classList.remove('is-dragover');
  });
});
composerMediaDrop.addEventListener('drop', (e) => {
  const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
  if (file) handleComposerMediaFile(file);
});

document.getElementById('closeComposerModal').addEventListener('click', () => closeModal(composerModal));
document.getElementById('composerCancelBtn').addEventListener('click', () => closeModal(composerModal));

document.getElementById('composerForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!adminSession.verified) return;

  const kind = document.getElementById('compKind').value;
  const editIdx = Number(document.getElementById('compEditIndex').value);

  if (kind === 'product') {
    const name = document.getElementById('compProdName').value.trim();
    if (!name) {
      showStudioToast('Please enter a piece name.');
      return;
    }
    let image = compPreviewMediaUrl || './assets/images/prod-blazer.jpg';
    if (compStagedFile) {
      const staged = await stageMediaUpload(compStagedFile, 'products');
      image = staged.previewUrl;
    }
    const sizes = Array.from(document.querySelectorAll('#compProdSizePills .comp-pill.is-active')).map(
      (b) => b.dataset.sizeOpt
    );
    const obj = {
      id: editIdx >= 0 ? studioContent.products[editIdx].id : `${slugify(name)}-${Date.now().toString(36)}`,
      name,
      price: Number(document.getElementById('compProdPrice').value) || 125,
      category: compProdCategory,
      categoryLabel: CATEGORY_LABELS[compProdCategory] || 'Studio Edit',
      image,
      subtitle: document.getElementById('compProdSubtitle').value.trim() || 'Considered petite piece',
      fabric: document.getElementById('compProdFabric').value.trim() || 'Atelier Natural Fibre',
      fit: document.getElementById('compProdFit').value.trim() || 'Calibrated Petite Proportion',
      description: document.getElementById('compProdDesc').value.trim(),
      sizes: sizes.length ? sizes : ['S P']
    };
    if (editIdx >= 0 && studioContent.products[editIdx]) {
      studioContent.products[editIdx] = obj;
    } else {
      studioContent.products.unshift(obj);
    }
    closeModal(composerModal);
    markDraftDirty();
    showStudioToast('Clothing piece added! Click "Save & Publish Live" when ready.');
  } else if (kind === 'endorsed') {
    const name = document.getElementById('compEndName').value.trim();
    if (!name) {
      showStudioToast('Please enter an item or watch name.');
      return;
    }
    let image = compPreviewMediaUrl || './assets/images/endorsed-watch-gold.svg';
    if (compStagedFile) {
      const staged = await stageMediaUpload(compStagedFile, 'endorsed');
      image = staged.previewUrl;
    }
    if (!Array.isArray(studioContent.endorsed)) studioContent.endorsed = [];
    const obj = {
      id: editIdx >= 0 ? studioContent.endorsed[editIdx].id : `${slugify(name)}-${Date.now().toString(36)}`,
      name,
      maker: document.getElementById('compEndMaker').value.trim() || 'Partner House',
      type: compEndType,
      typeLabel: ENDORSED_LABELS[compEndType] || 'Studio Pick',
      price: document.getElementById('compEndPrice').value.trim(),
      image,
      note: document.getElementById('compEndNote').value.trim(),
      link: document.getElementById('compEndLink').value.trim()
    };
    if (editIdx >= 0 && studioContent.endorsed[editIdx]) {
      studioContent.endorsed[editIdx] = obj;
    } else {
      studioContent.endorsed.unshift(obj);
    }
    closeModal(composerModal);
    markDraftDirty();
    showStudioToast('Endorsed pick added! Click "Save & Publish Live" when ready.');
  } else if (kind === 'post') {
    const title = document.getElementById('compPostTitle').value.trim();
    if (!title) {
      showStudioToast('Please enter an essay headline.');
      return;
    }
    let coverImage = compPreviewMediaUrl || './assets/images/atelier-studio.jpg';
    if (compStagedFile) {
      const staged = await stageMediaUpload(compStagedFile, 'posts');
      coverImage = staged.previewUrl;
    }
    const obj = {
      id: editIdx >= 0 ? studioContent.posts[editIdx].id : `${slugify(title)}-${Date.now().toString(36)}`,
      title,
      category: document.getElementById('compPostCat').value.trim() || 'Atelier Notes',
      date: document.getElementById('compPostDate').value.trim() || 'December 2026',
      coverImage,
      excerpt: document.getElementById('compPostExcerpt').value.trim(),
      body: document.getElementById('compPostBody').value.trim()
    };
    if (editIdx >= 0 && studioContent.posts[editIdx]) {
      studioContent.posts[editIdx] = obj;
    } else {
      studioContent.posts.unshift(obj);
    }
    closeModal(composerModal);
    markDraftDirty();
    showStudioToast('Essay saved! Click "Save & Publish Live" when ready.');
  } else if (kind === 'video') {
    const title = document.getElementById('compVideoTitle').value.trim();
    let videoUrl = document.getElementById('compVideoUrl').value.trim();
    if (compStagedFile) {
      const staged = await stageMediaUpload(compStagedFile, 'videos');
      videoUrl = staged.previewUrl;
    }
    if (!title || !videoUrl) {
      showStudioToast('Please enter a film title and select or paste a video.');
      return;
    }
    studioContent.videos.unshift({
      id: `${slugify(title)}-${Date.now().toString(36)}`,
      title,
      category: document.getElementById('compVideoCat').value.trim() || 'Runway Film',
      date: document.getElementById('compVideoDate').value.trim() || 'December 2026',
      videoUrl,
      caption: document.getElementById('compVideoCaption').value.trim()
    });
    closeModal(composerModal);
    markDraftDirty();
    showStudioToast('Video added! Click "Save & Publish Live" when ready.');
  }
});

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
  imageSwapModal,
  composerModal,
  essayEditorModal,
  themeModal,
  sectionsModal
].forEach((modal) => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      if (modal === themeModal) applyThemeColors();
      closeModal(modal);
    }
  });
});

document.addEventListener('keydown', (e) => {
  if (e.altKey && e.shiftKey && e.key.toLowerCase() === 'a') {
    e.preventDefault();
    triggerAdminAccess();
    return;
  }
  if (e.key === 'Escape') {
    applyThemeColors();
    [
      searchModal,
      productModal,
      lookbookModal,
      journalModal,
      atelierModal,
      adminLoginModal,
      imageSwapModal,
      composerModal,
      essayEditorModal,
      themeModal,
      sectionsModal
    ].forEach(closeModal);
    closeBagDrawer();
    closeMobileMenu();
    closeAdminPanel();
  }
});

// Real Email Delivery to info@avellestyle.com via FormSubmit (with graceful mailto fallback)
async function submitToStudioEmail(subject, fields) {
  try {
    const res = await fetch('https://formsubmit.co/ajax/info@avellestyle.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        _subject: subject,
        _template: 'table',
        ...fields
      })
    });
    if (!res.ok) throw new Error('Network error');
    const json = await res.json();
    return json && (json.success === 'true' || json.success === true);
  } catch {
    return false;
  }
}

// Forms
document.getElementById('newsletterForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('newsletterEmail').value.trim();
  const feedback = document.getElementById('newsletterFeedback');
  feedback.textContent = 'Adding you to The Private List...';

  const sent = await submitToStudioEmail('AVELLE Private List Signup', { email });
  feedback.textContent = sent
    ? `Welcome \u2014 ${email} has been added to The AVELLE Private List.`
    : `Recorded for ${email} \u2014 you can also reach us anytime at info@avellestyle.com.`;
  e.target.reset();
});

document.getElementById('atelierForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const feedback = document.getElementById('atelierFeedback');
  const payload = {
    name: document.getElementById('atelierNameInput').value.trim(),
    email: document.getElementById('atelierEmailInput').value.trim(),
    appointmentType: document.getElementById('atelierTypeSelect').value,
    focus: document.getElementById('atelierFocusSelect').value,
    notes: document.getElementById('atelierNotesInput').value.trim()
  };
  feedback.textContent = 'Sending fitting request to info@avellestyle.com...';

  const sent = await submitToStudioEmail(`AVELLE Fitting Request: ${payload.name}`, payload);
  if (sent) {
    feedback.textContent =
      'Your private fitting request has been sent to info@avellestyle.com. We will reply within 24 hours.';
    e.target.reset();
  } else {
    feedback.innerHTML =
      'Unable to reach email relay right now. <a href="mailto:info@avellestyle.com?subject=AVELLE%20Atelier%20Fitting%20Request" style="color:var(--oxblood);text-decoration:underline;">Tap here to email info@avellestyle.com directly</a>.';
  }
});

document.getElementById('bagCheckoutForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (bag.length === 0) return;

  const customerName = document.getElementById('checkoutName').value.trim();
  const customerEmail = document.getElementById('checkoutEmail').value.trim();
  const shippingNote = document.getElementById('checkoutNote').value.trim();

  let subtotal = 0;
  const lines = bag
    .map((entry) => {
      const product = getProducts().find((p) => p.id === entry.id);
      if (!product) return null;
      subtotal += Number(product.price) * entry.qty;
      return `${product.name} (Size ${entry.size}) x${entry.qty} — ${formatMoney(
        Number(product.price) * entry.qty
      )}`;
    })
    .filter(Boolean);

  checkoutFeedback.textContent = 'Submitting studio order request to info@avellestyle.com...';
  const sent = await submitToStudioEmail(`AVELLE Order Request: ${customerName}`, {
    customerName,
    customerEmail,
    shippingNote: shippingNote || 'None',
    items: lines.join(' | '),
    subtotal: formatMoney(subtotal)
  });

  if (sent) {
    checkoutFeedback.textContent = `Order request sent to info@avellestyle.com for ${customerName}. Our studio will send payment & sizing confirmation shortly.`;
    bag = [];
    saveBag();
    e.target.reset();
    setTimeout(renderBag, 500);
  } else {
    const mailBody = encodeURIComponent(
      `Name: ${customerName}\nEmail: ${customerEmail}\nNote: ${shippingNote}\n\nItems:\n${lines.join(
        '\n'
      )}\nSubtotal: ${formatMoney(subtotal)}`
    );
    checkoutFeedback.innerHTML = `<a href="mailto:info@avellestyle.com?subject=AVELLE%20Studio%20Order&body=${mailBody}" style="color:var(--oxblood);text-decoration:underline;">Tap here to send your bag (${formatMoney(
      subtotal
    )}) to info@avellestyle.com</a>.`;
  }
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

// Discreet 5-tap gesture on footer copyright for mobile/PWA standalone staff access
let footerTapCount = 0;
let footerTapTimer = null;
const footerBottomEl = document.querySelector('.footer-bottom');
if (footerBottomEl) {
  footerBottomEl.addEventListener('click', () => {
    footerTapCount += 1;
    clearTimeout(footerTapTimer);
    if (footerTapCount >= 5) {
      footerTapCount = 0;
      triggerAdminAccess();
    } else {
      footerTapTimer = setTimeout(() => {
        footerTapCount = 0;
      }, 1500);
    }
  });
}

// Register PWA Service Worker for iPhone, Android, and iPad app installability
if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Ignore registration failure in restricted sandboxes
    });
  });
}

window.addEventListener('hashchange', () => {
  if (window.location.hash === '#admin') {
    triggerAdminAccess();
  }
});
