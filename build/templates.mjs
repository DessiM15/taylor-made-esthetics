import { SITE, BLVD, bookUrl, PROMO, GROUPS, CATEGORIES, GUIDES, SERVICES, ADDONS, QUICK_BOOK, EXPERIENCE, REVIEWS, REVIEW_EXCLUDE, MEMBERSHIP, GALLERY, FAQ, FRIENDSWOOD, POSTS } from './data.mjs';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const money = (n) => `$${Number(n).toFixed(n % 1 ? 2 : 0)}`;
const catById = (id) => CATEGORIES.find((c) => c.id === id);
const inCat = (id, { includeAlt = true } = {}) => SERVICES.filter((s) => s.cat === id || (includeAlt && (s.altCats || []).includes(id)));
const featuredFirst = (list) => [...list].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
// Six most recent Google reviews that read well in a card: 60 to 330 characters, not from the excluded list.
const shortName = (n) => { const p = n.trim().split(/\s+/); return p.length > 1 ? `${p[0]} ${p[p.length - 1][0]}.` : p[0]; };
const cleanReview = (t) => t.replace(/[\u2605\u2B50]+\s*/g, '').replace(/\s+/g, ' ').trim();
const FEATURED_REVIEWS = REVIEWS
  .filter((r) => r.rating === 5 && !REVIEW_EXCLUDE.includes(r.name) && r.name !== 'A Google User')
  .map((r) => ({ ...r, text: cleanReview(r.text) }))
  .filter((r) => r.text.length >= 60 && r.text.length <= 330)
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, 6);
const REVIEW_COUNT = REVIEWS.filter((r) => !REVIEW_EXCLUDE.includes(r.name)).length;
const fmtDate = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

// ---------- icons ----------
const ICONS = {
  suite: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M8 42V18L24 6l16 12v24"/><path d="M18 42V28h12v14"/><path d="M8 42h32"/></svg>',
  plan: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="8" y="8" width="32" height="32" rx="4"/><path d="M16 20h16M16 28h10"/><path d="M14 8V4M34 8V4"/></svg>',
  results: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="18"/><path d="M15 25l6 6 12-13"/></svg>',
  products: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M18 6h12v8H18z"/><path d="M14 14h20v26a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2V14Z"/><path d="M14 24h20"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="m12 2 2.9 6.6 7.1.7-5.4 4.8 1.6 7L12 17.3 5.8 21l1.6-7L2 9.3l7.1-.7L12 2z"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" focusable="false"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" focusable="false"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',
};
export const icon = (n) => ICONS[n] || '';
const stars = (label = 'Five star rating') => `<span class="stars" role="img" aria-label="${esc(label)}">${ICONS.star.repeat(5)}</span>`;

// ---------- booking link ----------
export const bookLink = (path, label, cls = 'btn btn-primary', extra = '') =>
  `<a href="${esc(bookUrl(path))}" class="${cls} js-book" data-book-path="${esc(path)}" target="_blank" rel="noopener" ${extra}>${label}<span class="sr-only"> (opens the online booking page in a new tab)</span></a>`;

// ---------- layout ----------
const navLinks = [
  ['/#about', 'About'],
  ['/services', 'Services'],
  ['/services#for-him', 'For Him'],
  ['/#membership', 'Membership'],
  ['/#reviews', 'Reviews'],
  ['/gallery', 'Gallery'],
  ['/friendswood', 'Friendswood'],
  ['/#contact', 'Contact'],
];

export function head({ title, description, canonical, image = '/assets/taylor-steam-facial.jpg', schema = [], noindex = false, preload = [], ogType = 'website' }) {
  const url = SITE.url + canonical;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow'}">
  <link rel="canonical" href="${esc(url)}">
  <meta name="theme-color" content="#f8dde6">
  <link rel="icon" href="/assets/tme-icon-180.png" type="image/png">
  <link rel="apple-touch-icon" href="/assets/tme-icon-180.png">
  <meta property="og:site_name" content="${esc(SITE.name)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:type" content="${ogType}">
  <meta property="og:url" content="${esc(url)}">
  <meta property="og:image" content="${esc(SITE.url + image)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(SITE.url + image)}">
  <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/italiana-400.woff2" crossorigin>
  <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/jost-variable.woff2" crossorigin>
${preload.map((p) => `  <link rel="preload" as="image" href="${p}" fetchpriority="high">\n`).join('')}  <link rel="preload" as="image" href="/assets/marble-pink-gold.webp">
  <link rel="stylesheet" href="/styles.css">
${schema.map((s) => `  <script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n')}
</head>`;
}

export function header(current = '') {
  const link = ([href, label]) => {
    const active = current && href === '/' + current ? ' aria-current="page"' : '';
    return `<li><a href="${href}"${active}>${label}</a></li>`;
  };
  return `<a class="skip-link" href="#main">Skip to main content</a>
<header class="site-header" id="site-header">
  <div class="nav-container">
    <a href="/" class="nav-logo" aria-label="${esc(SITE.name)} home">
      <img src="/assets/tme-logo-sm.webp" alt="" width="84" height="86">
    </a>
    <nav class="nav-primary" aria-label="Primary">
      <ul class="nav-links">${navLinks.map(link).join('')}</ul>
    </nav>
    <div class="nav-actions">
      <a href="${SITE.phoneHref}" class="nav-phone">${ICONS.phone}<span>${SITE.phone}</span></a>
      ${bookLink(BLVD.menu, 'Book Now', 'btn btn-primary btn-sm nav-book')}
      <button class="nav-hamburger" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu"><span></span><span></span><span></span></button>
    </div>
  </div>
  <div class="mobile-menu" id="mobile-menu" hidden>
    <nav aria-label="Mobile">
      <ul class="mobile-links">${navLinks.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join('')}</ul>
    </nav>
    <div class="mobile-menu-cta">
      ${bookLink(BLVD.menu, 'Book an Appointment', 'btn btn-primary')}
      <a href="${SITE.phoneHref}" class="btn btn-outline">Call ${SITE.phone}</a>
    </div>
  </div>
</header>`;
}

export function footer() {
  const a = SITE.address;
  return `<footer class="site-footer" id="footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <img src="/assets/tme-logo-sm.webp" alt="" width="88" height="90" class="footer-logo">
        <p class="footer-tag">Your glow. Your confidence. Your self care.</p>
        <p>Licensed esthetician in a private suite in Friendswood, TX. Facials, waxing, sugaring and corrective skincare for women and men.</p>
      </div>
      <nav class="footer-nav" aria-label="Footer">
        <h2 class="footer-heading">Explore</h2>
        <ul>
          <li><a href="/#about">About Taylor</a></li>
          <li><a href="/services">Full menu</a></li>
          <li><a href="/#membership">VIP Membership</a></li>
          <li><a href="/gallery">Gallery</a></li>
          <li><a href="/friendswood">Friendswood location</a></li>
          <li><a href="/pearland">Pearland location</a></li>
          <li><a href="/blog">News</a></li>
          <li><a href="/#faq">FAQ</a></li>
          <li><a href="/accessibility">Accessibility</a></li>
        </ul>
      </nav>
      <div class="footer-services">
        <h2 class="footer-heading">Popular</h2>
        <ul>
          <li><a href="/services/hydrafacial">HydraFacial</a></li>
          <li><a href="/services/brazilian-wax">Brazilian Wax</a></li>
          <li><a href="/services/luxury-facial">Luxury Facial</a></li>
          <li><a href="/services/sugar-brazilian">Sugar Brazilian</a></li>
          <li><a href="/services#for-him">Men's services</a></li>
        </ul>
      </div>
      <div class="footer-contact">
        <h2 class="footer-heading">Visit</h2>
        <address>
          ${esc(a.street)}<br>Inside ${esc(a.landmark)}<br>${esc(a.city)}, ${esc(a.region)} ${esc(a.zip)}<br>
          <a href="${SITE.phoneHref}">${SITE.phone}</a><br>
          <a href="mailto:${SITE.email}">${SITE.email}</a>
        </address>
        <ul class="social-links" aria-label="Social media">
          <li><a href="${SITE.social.instagram}" target="_blank" rel="noopener" aria-label="Instagram (opens in a new tab)">${ICONS.instagram}</a></li>
          <li><a href="${SITE.social.facebook}" target="_blank" rel="noopener" aria-label="Facebook (opens in a new tab)">${ICONS.facebook}</a></li>
          <li><a href="${SITE.social.tiktok}" target="_blank" rel="noopener" aria-label="TikTok (opens in a new tab)">${ICONS.tiktok}</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; ${new Date().getFullYear()} ${esc(SITE.name)}. All rights reserved.</p>
      <p class="footer-tagline">Self-care isn't selfish. It's necessary.</p>
    </div>
    <p class="footer-credit">This website was created and powered by <a href="https://smartscaleagent.com/contact" target="_blank" rel="noopener">Smart Scale LLC<span class="sr-only"> (opens in a new tab)</span></a></p>
  </div>
</footer>
<nav class="mobile-book-bar" aria-label="Quick booking">
  ${bookLink(BLVD.menu, 'Book Now', 'mobile-book-link')}
  <a href="${SITE.phoneHref}" class="mobile-call-link" aria-label="Call ${SITE.phone}">${ICONS.phone}</a>
</nav>
${bookingModal()}
${promoPopup()}
<script src="/main.js" defer></script>
</body>
</html>`;
}

function bookingModal() {
  return `<div class="bk-modal" id="booking-modal" hidden>
  <div class="bk-backdrop" data-bk-close></div>
  <div class="bk-dialog" role="dialog" aria-modal="true" aria-labelledby="booking-title">
    <div class="bk-bar">
      <h2 id="booking-title" class="bk-title">Book your appointment</h2>
      <a class="bk-newtab" id="booking-newtab" href="${esc(bookUrl())}" target="_blank" rel="noopener">Open in a new tab<span class="sr-only"> (opens the online booking page)</span></a>
      <button type="button" class="bk-close" data-bk-close aria-label="Close booking">${ICONS.close}</button>
    </div>
    <div class="bk-frame-wrap">
      <p class="bk-loading" id="booking-loading">Loading online booking&hellip;</p>
      <iframe id="booking-frame" title="Taylor Made Esthetics online booking" sandbox="allow-forms allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox" data-src=""></iframe>
    </div>
  </div>
</div>`;
}

function promoPopup() {
  if (!PROMO.enabled) return '';
  return `<div class="promo-modal" id="promo-modal" data-promo-id="${esc(PROMO.id)}" hidden>
  <div class="promo-backdrop" data-promo-close></div>
  <div class="promo-dialog gold-frame" role="dialog" aria-modal="true" aria-labelledby="promo-title" aria-describedby="promo-body">
    <button type="button" class="promo-close" data-promo-close aria-label="Close announcement">${ICONS.close}</button>
    <div class="promo-media"><img src="/${esc(PROMO.image)}" alt="${esc(PROMO.imageAlt)}" width="${PROMO.imageW || 675}" height="${PROMO.imageH || 1200}" loading="lazy"></div>
    <div class="promo-content">
      <img class="promo-logo" src="/assets/tme-logo-sm.webp" alt="" width="84" height="86" loading="lazy">
      <p class="eyebrow">${esc(PROMO.eyebrow)}</p>
      <h2 id="promo-title" class="promo-title">${esc(PROMO.title)}</h2>
      <p class="promo-highlight">${esc(PROMO.highlight)}</p>
      <p id="promo-body" class="promo-body">${esc(PROMO.body)}</p>
      ${PROMO.address ? `<p class="promo-address">${ICONS.pin}<span>${PROMO.address.map(esc).join('<br>')}</span></p>` : ''}
      ${bookLink(PROMO.cta.path, esc(PROMO.cta.label), 'btn btn-primary btn-block')}
      ${PROMO.secondary ? `<a class="btn btn-outline btn-block" href="${esc(PROMO.secondary.href)}">${esc(PROMO.secondary.label)}</a>` : ''}
      <button type="button" class="promo-dismiss" data-promo-close>${esc(PROMO.dismiss || 'No thanks')}</button>
      ${PROMO.fine ? `<p class="promo-fine">${esc(PROMO.fine)}</p>` : ''}
    </div>
  </div>
</div>`;
}

// ---------- shared blocks ----------
// A menu row: name, one line, price, Book. `h` is the heading level for the name.
export function menuRow(s, h = 'h3') {
  return `<li class="menu-row${s.featured ? ' featured' : ''}">
  <div class="menu-row-main">
    <${h} class="menu-row-name"><a href="/services/${s.slug}">${esc(s.name)}</a>${s.badge ? ` <span class="menu-badge">${esc(s.badge)}</span>` : ''}</${h}>
    <p class="menu-row-desc">${esc(s.short)}</p>
  </div>
  <div class="menu-row-side">
    <span class="menu-row-price">${s.from ? '<span class="service-from">from</span> ' : ''}${money(s.price)}</span>
    ${bookLink(s.blvd, 'Book', 'menu-row-book')}
  </div>
</li>`;
}

export function sectionHeader({ label, title, subtitle, as = 'h2', id }) {
  return `<div class="section-header">
  ${label ? `<p class="eyebrow">${label}</p>` : ''}
  <${as} class="section-title"${id ? ` id="${id}"` : ''}>${title}</${as}>
  ${subtitle ? `<p class="section-subtitle">${subtitle}</p>` : ''}
</div>`;
}

export function faqBlock(items, { title = 'Questions, answered', id = 'faq' } = {}) {
  return `<section class="section faq" id="${id}" aria-labelledby="${id}-title">
  <div class="container narrow">
    ${sectionHeader({ label: 'FAQ', title, id: `${id}-title` })}
    <div class="faq-list">
      ${items.map((f) => `<details class="faq-item"><summary>${esc(f.q)}</summary><div class="faq-answer"><p>${esc(f.a)}</p></div></details>`).join('\n')}
    </div>
  </div>
</section>`;
}

const marquee = () => `<div class="marquee" aria-hidden="true">
  <div class="marquee-track">
    ${Array(2).fill(['Facials', 'HydraFacial', 'Brazilian Wax', 'Sugaring', 'Brows & Lashes', "Men's Grooming", 'Friendswood, TX'].map((w) => `<span>${w}</span><span class="marquee-dot"></span>`).join('')).join('')}
  </div>
</div>`;

export const faqSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const businessSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  '@id': SITE.url + '/#business',
  name: SITE.name,
  image: SITE.url + '/assets/taylor-steam-facial.jpg',
  logo: SITE.url + '/assets/tme-logo.png',
  url: SITE.url + '/',
  telephone: '+1-346-219-3881',
  email: SITE.email,
  priceRange: '$$',
  address: { '@type': 'PostalAddress', streetAddress: SITE.address.street, addressLocality: SITE.address.city, addressRegion: SITE.address.region, postalCode: SITE.address.zip, addressCountry: 'US' },
  geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  areaServed: ['Friendswood TX', 'Pearland TX', 'League City TX', 'Alvin TX', 'Manvel TX'],
  hasMap: SITE.directions,
  openingHoursSpecification: SITE.hours.filter((h) => h.opens).map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.schemaDays, opens: h.opens, closes: h.closes })),
  sameAs: Object.values(SITE.social),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Skincare and waxing services',
    itemListElement: CATEGORIES.map((c) => ({ '@type': 'OfferCatalog', name: c.plural, url: `${SITE.url}/services#${c.id}` })),
  },
});

// The Pearland suite, marked up only on its own page. No hours: appointments there are limited.
export const pearlandSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  '@id': SITE.url + '/pearland#business',
  name: `${SITE.name} (Pearland)`,
  image: SITE.url + '/assets/taylor-steam-facial.jpg',
  url: SITE.url + '/pearland',
  telephone: '+1-346-219-3881',
  priceRange: '$$',
  address: { '@type': 'PostalAddress', streetAddress: SITE.pearland.street, addressLocality: SITE.pearland.city, addressRegion: SITE.pearland.region, postalCode: SITE.pearland.zip, addressCountry: 'US' },
  geo: { '@type': 'GeoCoordinates', latitude: SITE.pearland.geo.lat, longitude: SITE.pearland.geo.lng },
  parentOrganization: { '@id': SITE.url + '/#business' },
});

const crumbs = (...items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE.url + path })) });
const hoursTable = () => `<table class="hours"><tbody>${SITE.hours.map((h) => `<tr><th scope="row">${esc(h.days)}</th><td>${h.opens ? `${h.open} to ${h.close}` : 'Closed'}</td></tr>`).join('')}</tbody></table>`;
const landmarkLink = () => `<a href="${esc(SITE.address.landmarkUrl)}" target="_blank" rel="noopener">${esc(SITE.address.landmark)}<span class="sr-only"> (opens in a new tab)</span></a>`;

// ---------- HOME ----------
const HOME_TABS = [
  { id: 'her-facials', label: 'Facials' },
  { id: 'waxing', label: 'Waxing' },
  { id: 'sugar', label: 'Sugaring' },
  { id: 'packages', label: 'Spa Packages' },
  { id: 'brows-lashes', label: 'Brows & Lashes' },
  { id: 'men', label: "Men's", slugs: ['executive-facial', 'acne-defense-facial', 'mens-hydrafacial', 'beard-line-cleanup', 'manzilian', 'the-ceo-package'], href: '/services#for-him' },
];

export function homePage() {
  const a = SITE.address;
  const hoursRows = SITE.hours.map((h) => `<tr><th scope="row">${esc(h.days)}</th><td>${h.opens ? `${h.open} to ${h.close}` : 'Closed'}</td></tr>`).join('');
  const tabItems = (t) => t.slugs ? t.slugs.map((slug) => SERVICES.find((s) => s.slug === slug)) : featuredFirst(inCat(t.id)).slice(0, 6);
  const tabHref = (t) => t.href || `/services#${t.id}`;
  const tabCount = (t) => t.slugs ? SERVICES.filter((s) => s.cat.startsWith('him')).length : inCat(t.id).length;

  return `${head({
    title: 'Friendswood Skincare and Body Waxing | Taylor Made Esthetics',
    description: 'Taylor Made Esthetics is a licensed esthetician in Friendswood, TX offering facials, HydraFacial, Brazilian waxing, sugaring and men\'s grooming in a private suite. Now open at 119 W Parkwood Ave. Book online.',
    canonical: '/',
    schema: [businessSchema(), faqSchema(FAQ)],
    preload: ['/assets/hero-facial-poster.webp'],
  })}
<body class="home">
${header('')}
<main id="main" tabindex="-1">

  <section class="hero hero-bleed hero-full" aria-labelledby="hero-title">
    <div class="hero-bg" aria-hidden="true">
      <video class="hero-video" muted loop playsinline preload="metadata" poster="/assets/hero-facial-poster.webp" data-autoplay>
        <source src="/assets/hero-facial-v2.mp4" type="video/mp4">
      </video>
      <div class="hero-wash"></div>
    </div>
    <div class="container hero-inner">
      <div class="hero-content">
        <p class="kicker"><a class="kicker-link" href="/friendswood">Now open in Friendswood</a> &middot; Licensed esthetician</p>
        <h1 class="hero-title" id="hero-title">Friendswood Skincare and Body Waxing</h1>
        <p class="hero-location">${esc(a.street)}, ${esc(a.city)}, ${esc(a.region)}</p>
        <p class="hero-desc">Luxury facials, HydraFacial, Brazilian waxing and sugaring in a private suite, tailored to your skin. Where healthy skin meets confidence.</p>
        <div class="hero-ctas">
          ${bookLink(BLVD.menu, 'Book an Appointment', 'btn btn-primary btn-lg')}
          <a href="#quick-book" class="btn btn-outline btn-lg">Explore Services</a>
        </div>
        <ul class="hero-trust" aria-label="Highlights">
          <li>${stars('Rated five stars on Google')}<span>5.0 on Google, ${REVIEW_COUNT} reviews</span></li>
          <li><span class="trust-dot" aria-hidden="true"></span><span>Women and men welcome</span></li>
          <li><span class="trust-dot" aria-hidden="true"></span><span>Book online in seconds</span></li>
        </ul>
      </div>
    </div>
    <button type="button" class="video-toggle hero-toggle" data-video-toggle aria-label="Pause background video" aria-pressed="false">${ICONS.pause}${ICONS.play}</button>
  </section>

  ${marquee()}

  <section class="quick-book" id="quick-book" aria-labelledby="quick-book-title">
    <div class="container">
      <h2 class="quick-book-title" id="quick-book-title"><span class="script">Friendswood Skin and Waxing Services</span><span class="quick-book-sub-title">Choose where to start</span></h2>
    </div>
    <ul class="quick-book-grid">
      ${QUICK_BOOK.map((q) => `<li class="quick-book-item">
        <img src="/${q.img}" alt="${esc(q.alt)}" loading="lazy" style="object-position:${q.pos}">
        <div class="quick-book-content">
          <h3 class="quick-book-label"><a href="/${q.href}">${esc(q.label)}</a></h3>
          <p class="quick-book-sub">${esc(q.sub)}</p>
          ${bookLink(q.path, 'Book now', 'quick-book-link')}
        </div>
      </li>`).join('\n')}
    </ul>
  </section>

  <section class="section about" id="about" aria-labelledby="about-title">
    <div class="container about-grid">
      <div class="about-media">
        <div class="arch arch-photo gold-frame">
          <img src="/assets/taylor-arch.webp" alt="Taylor, a licensed esthetician with blonde curls and black scrubs, smiling on a pink velvet sofa in her treatment suite." width="515" height="575" loading="lazy">
        </div>
        <div class="about-thumbs">
          <img src="/assets/taylor-facial-massage.webp" alt="Taylor gently massaging a client's face during a facial, with a pink ring light beside the bed." width="802" height="900" loading="lazy">
          <img src="/assets/taylor-facial-treatment.webp" alt="Taylor applying product to a client's cheeks with both hands during a facial." width="842" height="900" loading="lazy">
        </div>
      </div>
      <div class="about-content panel">
        <p class="eyebrow">The esthetician</p>
        <h2 class="section-title" id="about-title">Meet <em>Taylor</em></h2>
        <p class="about-lead">Your skin's new best friend.</p>
        <p>Hi! I'm Taylor, owner and licensed esthetician at Taylor Made Esthetics. I specialize in corrective skincare, helping transform your complexion with treatments tailored just for you.</p>
        <h3 class="about-sub">What I do</h3>
        <p>My passion is healing your skin while empowering you with the knowledge to maintain results at home. I love making every session fun, relaxing and effective, so you leave feeling confident and cared for.</p>
        <h3 class="about-sub">Why I love this work</h3>
        <p>Building genuine connections with my guests is what makes my job so rewarding. Your skin's health and happiness is my top priority, and I can't wait to be part of your healthy skin journey.</p>
        <div class="about-ctas">
          ${bookLink(BLVD.menu, 'Book with Taylor')}
          <a href="/gallery" class="btn btn-outline">See the suite</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section services-home" id="services" aria-labelledby="services-title">
    <div class="container">
      ${sectionHeader({ label: 'The menu', title: 'Services <em>&amp; Pricing</em>', subtitle: 'Every service books directly online. Pick a category, tap Book, choose a time.', id: 'services-title' })}
      <div class="tabs" data-tabs>
        <div class="tab-list" role="tablist" aria-label="Service categories">
          ${HOME_TABS.map((t, i) => `<button class="tab" role="tab" type="button" id="tab-${t.id}" aria-controls="panel-${t.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(t.label)}</button>`).join('\n          ')}
        </div>
        ${HOME_TABS.map((t, i) => `<div class="tab-panel menu-panel panel" role="tabpanel" id="panel-${t.id}" aria-labelledby="tab-${t.id}"${i === 0 ? '' : ' hidden'}>
          <ul class="menu-list">
            ${tabItems(t).map((s) => menuRow(s, 'h3')).join('\n')}
          </ul>
          <p class="menu-more"><a href="${tabHref(t)}" class="btn btn-outline btn-sm">Full ${esc(t.label.toLowerCase())} menu (${tabCount(t)})</a></p>
        </div>`).join('\n')}
      </div>
      <p class="addons-note">${esc(ADDONS.her)}</p>
    </div>
  </section>

  <section class="section experience" id="experience" aria-labelledby="experience-title">
    <div class="container">
      ${sectionHeader({ label: 'Why Taylor Made', title: 'The <em>Experience</em>', subtitle: 'This isn\'t just a facial. It\'s a plan for your skin, in a room that is only yours for the hour.', id: 'experience-title' })}
      <ul class="experience-grid">
        ${EXPERIENCE.map((e) => `<li class="experience-card panel"><span class="experience-icon">${icon(e.icon)}</span><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p></li>`).join('\n')}
      </ul>
    </div>
  </section>

  <section class="section membership" id="membership" aria-labelledby="membership-title">
    <div class="container">
      <div class="membership-panel gold-frame">
        <div class="membership-content">
          <p class="eyebrow">Exclusive</p>
          <h2 class="section-title" id="membership-title">VIP <em>Membership</em></h2>
          <p class="membership-desc">Join the Taylor Made Esthetics membership and enjoy member pricing on every visit.</p>
          <ul class="membership-perks">
            ${MEMBERSHIP.perks.map((p) => `<li><span class="perk-check" aria-hidden="true">&#10003;</span>${esc(p)}</li>`).join('')}
          </ul>
          ${bookLink(MEMBERSHIP.path, 'Become a VIP')}
        </div>
        <div class="membership-media">
          <video class="membership-video" muted loop playsinline preload="none" poster="/assets/vip-facial-poster.webp" data-lazy aria-label="An esthetician smoothing a sheet mask over a client's face by candlelight." data-autoplay>
            <source src="/assets/vip-facial.mp4" type="video/mp4">
          </video>
          <button type="button" class="video-toggle" data-video-toggle aria-label="Pause video" aria-pressed="false">${ICONS.pause}${ICONS.play}</button>
        </div>
      </div>
    </div>
  </section>

  <section class="section reviews" id="reviews" aria-labelledby="reviews-title">
    <div class="container">
      ${sectionHeader({ label: 'Reviews', title: 'Rated 5 Stars on <em>Google</em>', subtitle: `${REVIEW_COUNT} five-star reviews from the people who sit in the chair.`, id: 'reviews-title' })}
      <ul class="review-grid">
        ${FEATURED_REVIEWS.map((r) => `<li class="review-card panel">
          ${stars('Five star review')}
          <blockquote class="review-text"><p>${esc(r.text)}</p></blockquote>
          <p class="review-meta"><span class="review-name">${esc(shortName(r.name))}</span><span class="review-date">Google review, ${fmtDate(r.date)}</span></p>
        </li>`).join('\n')}
      </ul>
      <div class="reviews-actions">
        <a class="btn btn-outline" href="${esc(SITE.googleMaps)}" target="_blank" rel="noopener">Read all ${REVIEW_COUNT} on Google<span class="sr-only"> (opens in a new tab)</span></a>
        <a class="btn btn-primary" href="${esc(SITE.googleReview)}" target="_blank" rel="noopener">Leave a review<span class="sr-only"> (opens in a new tab)</span></a>
      </div>
    </div>
  </section>

  ${faqBlock(FAQ)}

  <section class="section contact" id="contact" aria-labelledby="contact-title">
    <div class="container contact-grid">
      <div class="contact-info panel">
        <p class="eyebrow">Visit</p>
        <h2 class="section-title" id="contact-title">Book Your <em>Glow</em></h2>
        <div class="contact-items">
          <div class="contact-item"><span class="contact-icon">${ICONS.pin}</span><div><h3>Location</h3><p>${esc(a.street)}<br>Inside ${esc(a.landmark)}<br>${esc(a.city)}, ${esc(a.region)} ${esc(a.zip)}</p><a href="${esc(SITE.directions)}" target="_blank" rel="noopener">Get directions<span class="sr-only"> (opens Google Maps in a new tab)</span></a><p class="contact-note">Also in Pearland, with limited appointments. <a href="/pearland">Pearland details</a></p></div></div>
          <div class="contact-item"><span class="contact-icon">${ICONS.clock}</span><div><h3>Hours</h3><table class="hours"><tbody>${hoursRows}</tbody></table></div></div>
          <div class="contact-item"><span class="contact-icon">${ICONS.phone}</span><div><h3>Contact</h3><p><a href="${SITE.phoneHref}">${SITE.phone}</a><br><a href="mailto:${SITE.email}">${SITE.email}</a></p></div></div>
        </div>
        <div class="contact-ctas">
          ${bookLink(BLVD.menu, 'Book an Appointment', 'btn btn-primary btn-lg')}
          <a href="/friendswood" class="btn btn-outline btn-lg">See the Friendswood suite</a>
        </div>
      </div>
      <div class="contact-map gold-frame">
        <iframe src="${esc(SITE.mapEmbed)}" width="100%" height="100%" style="border:0" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map showing Taylor Made Esthetics at 119 W Parkwood Ave in Friendswood"></iframe>
      </div>
    </div>
  </section>

</main>
${footer()}`;
}

// ---------- SERVICES INDEX (the menu) ----------
export function servicesIndexPage() {
  const groupAnchor = (g) => (g.id === 'him' ? 'for-him' : 'for-her');
  // Men's grooming lists only men-specific items; shared waxing lives in the waxing list above.
  const listFor = (c) => c.id === 'him-grooming' ? inCat(c.id, { includeAlt: false }) : inCat(c.id);
  return `${head({
    title: 'Friendswood Skincare and Waxing Services, Menu & Prices | Taylor Made Esthetics',
    description: 'Full menu with prices: facials, HydraFacial, Brazilian and body waxing, sugaring, brows and lashes, spa packages and men\'s grooming at Taylor Made Esthetics in Friendswood, TX. Book any service online.',
    canonical: '/services',
    schema: [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url + '/' }, { '@type': 'ListItem', position: 2, name: 'Services', item: SITE.url + '/services' }] }],
  })}
<body class="services-page">
${header('services')}
<main id="main" tabindex="-1">
  <section class="page-hero" aria-labelledby="page-title">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Menu</li></ol></nav>
      <p class="kicker">The menu</p>
      <h1 class="page-title" id="page-title">Friendswood Skincare and Waxing Services</h1>
      <p class="page-lead">Every service books directly online. Not sure where to start? <a href="/#contact">Call or text Taylor</a> and she will point you to the right one.</p>
    </div>
  </section>
  <nav class="jump-nav" aria-label="Menu categories">
    <div class="container jump-inner">
      ${GROUPS.map((g) => `<div class="jump-group"><span class="jump-label">${esc(g.label)}</span>${CATEGORIES.filter((c) => c.group === g.id).map((c) => `<a href="#${c.id}">${esc(c.label)}</a>`).join('')}</div>`).join('')}
    </div>
  </nav>
  ${GROUPS.map((g) => `<section class="section menu-group" id="${groupAnchor(g)}" aria-labelledby="g-${g.id}">
    <div class="container">
      <h2 class="section-title menu-group-title" id="g-${g.id}">${g.title}</h2>
      ${CATEGORIES.filter((c) => c.group === g.id).map((c) => `<div class="menu-cat" id="${c.id}">
        <div class="menu-cat-head">
          <div>
            <h3 class="menu-cat-title">${esc(c.plural)}</h3>
            <p class="menu-cat-blurb">${esc(c.blurb)}${c.id === 'him-grooming' ? ' Every body wax in the <a href="#waxing">waxing list</a> is available to men at the same price.' : ''}</p>
          </div>
          ${bookLink(c.blvd, `Book ${esc(c.label.toLowerCase())}`, 'btn btn-outline btn-sm')}
        </div>
        <ul class="menu-list menu-list-page" data-collapse="8" data-label="${esc(c.plural.toLowerCase())}">
          ${listFor(c).map((s) => menuRow(s, 'h4')).join('\n')}
        </ul>
      </div>`).join('\n')}
      <p class="addons-note">${esc(ADDONS[g.id])}</p>
    </div>
  </section>`).join('\n')}
  ${ctaBand()}
</main>
${footer()}`;
}

function ctaBand(kicker = 'Ready when you are', text = 'Pick a time that works, confirm in a few taps, and walk into a private suite that is ready for you.') {
  return `<section class="section cta-band" aria-labelledby="cta-title">
  <div class="container">
    <div class="cta-panel gold-frame">
      <p class="kicker">${esc(kicker)}</p>
      <h2 class="section-title" id="cta-title">Book your appointment <em>online</em></h2>
      <p>${esc(text)}</p>
      <div class="hero-ctas">
        ${bookLink(BLVD.menu, 'Book an Appointment', 'btn btn-primary btn-lg')}
        <a href="${SITE.phoneHref}" class="btn btn-outline btn-lg">Call ${SITE.phone}</a>
      </div>
    </div>
  </div>
</section>`;
}

// ---------- SERVICE DETAIL ----------
export function servicePage(s) {
  const cat = catById(s.cat);
  const group = GROUPS.find((g) => g.id === cat.group);
  const guide = GUIDES[cat.guide];
  const related = inCat(s.cat).filter((x) => x.slug !== s.slug).slice(0, 3);
  const direct = s.blvd.includes('/s_');
  const title = `${s.name} in Friendswood, TX | Taylor Made Esthetics`;
  const description = `${s.short} ${money(s.price)} at Taylor Made Esthetics, a private esthetics suite in Friendswood, TX. Book online.`.slice(0, 158);
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: s.name,
      serviceType: cat.plural,
      description: s.long,
      provider: { '@id': SITE.url + '/#business' },
      areaServed: [{ '@type': 'City', name: 'Friendswood' }, { '@type': 'City', name: 'Pearland' }],
      url: `${SITE.url}/services/${s.slug}`,
      offers: { '@type': 'Offer', price: s.price, priceCurrency: 'USD', url: bookUrl(s.blvd), availability: 'https://schema.org/InStock' },
    },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url + '/' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: SITE.url + '/services' },
      { '@type': 'ListItem', position: 3, name: cat.plural, item: `${SITE.url}/services#${cat.id}` },
      { '@type': 'ListItem', position: 4, name: s.name, item: `${SITE.url}/services/${s.slug}` },
    ] },
    faqSchema(guide.faq),
  ];
  const list = (items) => `<ul class="check-list">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
  return `${head({ title, description, canonical: `/services/${s.slug}`, schema })}
<body class="service-page">
${header('services')}
<main id="main" tabindex="-1">
  <section class="page-hero service-hero" aria-labelledby="page-title">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="/services">Menu</a></li><li><a href="/services#${cat.id}">${esc(cat.plural)}</a></li><li aria-current="page">${esc(s.name)}</li></ol></nav>
      <p class="kicker">${esc(group.label)} &middot; ${esc(cat.label)}</p>
      <h1 class="page-title" id="page-title">${esc(s.name)} in Friendswood, TX</h1>
      <p class="page-lead">${esc(s.short)}</p>
      <div class="service-hero-meta">
        <span class="service-price-lg">${s.from ? '<span class="service-from">from</span> ' : ''}${money(s.price)}</span>
        <span class="service-location">${ICONS.pin}<a href="/friendswood">Friendswood, TX</a></span>
      </div>
      <div class="hero-ctas">
        ${bookLink(s.blvd, direct ? `Book ${esc(s.name)}` : `Book ${esc(cat.label.toLowerCase())}`, 'btn btn-primary btn-lg')}
        <a href="${SITE.phoneHref}" class="btn btn-outline btn-lg">Call to book</a>
      </div>
      ${direct ? '' : `<p class="service-note">Choose this from the ${esc(cat.label.toLowerCase())} menu when you book, or call and Taylor will set it up for you.</p>`}
    </div>
  </section>

  <section class="section service-body" aria-labelledby="about-service">
    <div class="container service-columns">
      <div class="service-main panel">
        <h2 id="about-service">About the ${esc(s.name)}</h2>
        <p class="service-long">${esc(s.long)}</p>
        <h2>What to expect</h2>
        ${list(guide.expect)}
        <h2>Before your appointment</h2>
        ${list(guide.prep)}
        <h2>Aftercare</h2>
        ${list(guide.after)}
        ${guide.faq.map((f) => `<h2>${esc(f.q)}</h2><p>${esc(f.a)}</p>`).join('\n')}
        <div class="service-inline-cta">
          ${bookLink(s.blvd, 'Book this service', 'btn btn-primary')}
          <a href="/services" class="btn btn-outline">Full menu</a>
        </div>
      </div>
      <aside class="service-side-col">
        <div class="service-side panel" aria-label="Quick facts">
          <h2 class="side-title">Good to know</h2>
          <dl class="facts">
            <div><dt>Price</dt><dd>${money(s.price)}</dd></div>
            <div><dt>Category</dt><dd><a href="/services#${cat.id}">${esc(cat.plural)}</a></dd></div>
            <div><dt>Where</dt><dd>Private suite in <a href="/friendswood">Friendswood</a>, inside ${esc(SITE.address.landmark)}</dd></div>
            <div><dt>Best for</dt><dd>${esc(s.bestFor)}</dd></div>
          </dl>
        </div>
        <h2 id="related-title" class="related-title">More ${esc(cat.plural.toLowerCase())}</h2>
        <div class="related-list">
          ${related.map((r) => `<a class="related-card panel" href="/services/${r.slug}"><span class="related-name">${esc(r.name)}</span><span class="related-price">${money(r.price)}</span></a>`).join('\n')}
          <a class="related-all" href="/services#${cat.id}">See all ${esc(cat.plural.toLowerCase())}${ICONS.arrow}</a>
        </div>
        <div class="related-card panel related-contact">
          <p class="eyebrow">Questions?</p>
          <p>Call or text <a href="${SITE.phoneHref}">${SITE.phone}</a> and Taylor will help you choose.</p>
        </div>
      </aside>
    </div>
  </section>
  ${ctaBand('Friendswood, TX', `Taylor Made Esthetics is inside ${SITE.address.landmark} at ${SITE.address.street}, Friendswood. A private suite and online booking that takes seconds.`)}
</main>
${footer()}`;
}

// ---------- GALLERY ----------
export function galleryPage() {
  return `${head({
    title: 'Gallery: Inside Our Friendswood Skincare Suite | Taylor Made Esthetics',
    description: 'A look inside the new Taylor Made Esthetics suite in Friendswood, TX, plus facials in progress and client results.',
    canonical: '/gallery',
  })}
<body class="gallery-page">
${header('gallery')}
<main id="main" tabindex="-1">
  <section class="page-hero" aria-labelledby="page-title">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Gallery</li></ol></nav>
      <p class="kicker">Inside the suite</p>
      <h1 class="page-title" id="page-title">Inside Our Friendswood Skincare Suite</h1>
      <p class="page-lead">The new Friendswood suite, treatments in progress and happy clients.</p>
    </div>
  </section>
  <section class="section" aria-label="Photos and videos">
    <div class="container">
      <ul class="gallery-grid">
        ${GALLERY.map((g, i) => g.type === 'video'
          ? `<li class="gallery-item gold-frame"><div class="gallery-video"><video controls preload="none" playsinline poster="/${g.poster}" width="${g.w}" height="${g.h}" aria-label="${esc(g.alt)}"><source src="/${g.src}" type="video/mp4"></video></div>${g.caption ? `<p class="gallery-caption">${esc(g.caption)}</p>` : ''}</li>`
          : `<li class="gallery-item gold-frame"><button type="button" class="gallery-open" data-lightbox="/${g.src}" data-alt="${esc(g.alt)}" aria-label="View larger: ${esc(g.alt)}"><img src="/${g.src}" alt="${esc(g.alt)}" width="${g.w}" height="${g.h}" loading="${i < 2 ? 'eager' : 'lazy'}"></button></li>`).join('\n')}
      </ul>
    </div>
  </section>
  ${ctaBand()}
  <div class="lightbox" id="lightbox" hidden>
    <div class="lightbox-backdrop" data-lightbox-close></div>
    <div class="lightbox-dialog" role="dialog" aria-modal="true" aria-label="Enlarged photo">
      <button type="button" class="lightbox-close" data-lightbox-close aria-label="Close enlarged photo">${ICONS.close}</button>
      <img id="lightbox-img" src="" alt="">
    </div>
  </div>
</main>
${footer()}`;
}


// ---------- FRIENDSWOOD (location + booking) ----------
export function friendswoodPage() {
  const a = SITE.address;
  const popular = FRIENDSWOOD.popular.map((slug) => SERVICES.find((s) => s.slug === slug));
  return `${head({
    title: 'Friendswood Esthetician: Book Facials and Waxing | Taylor Made Esthetics',
    description: 'Book a facial, HydraFacial, wax or sugaring appointment in Friendswood, TX. Taylor Made Esthetics is a private suite inside Bellissimo Salon & Spa at 119 W Parkwood Ave, Suite 4.',
    canonical: '/friendswood',
    image: '/assets/friendswood-now-open-flyer.jpg',
    schema: [businessSchema(), crumbs(['Home', '/'], ['Friendswood', '/friendswood']), faqSchema(FRIENDSWOOD.faq)],
    preload: ['/assets/friendswood-suite-treatment-room.webp'],
  })}
<body class="location-page">
${header('friendswood')}
<main id="main" tabindex="-1">
  <section class="page-hero" aria-labelledby="page-title">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Friendswood</li></ol></nav>
      <p class="kicker">Now open &middot; Friendswood, TX</p>
      <h1 class="page-title" id="page-title">Book Your Friendswood Facial or Wax</h1>
      <p class="page-lead">Taylor Made Esthetics is a private skincare and waxing suite at ${esc(a.street)}, inside ${landmarkLink()}. Pick a service, choose a time and confirm online.</p>
      <div class="hero-ctas">
        ${bookLink(BLVD.menu, 'Book in Friendswood', 'btn btn-primary btn-lg')}
        <a href="${SITE.phoneHref}" class="btn btn-outline btn-lg">Call or text ${SITE.phone}</a>
      </div>
    </div>
  </section>

  <section class="section location-suite" aria-labelledby="suite-title">
    <div class="container">
      ${sectionHeader({ label: 'The new suite', title: 'Inside the <em>Friendswood</em> Suite', subtitle: 'One private treatment room. Your appointment is the only one in it.', id: 'suite-title' })}
      <div class="suite-grid">
        <div class="suite-video gold-frame">
          <video controls muted playsinline preload="none" poster="/assets/friendswood-suite-treatment-room.webp" width="720" height="1280" aria-label="A silent walk through the Friendswood suite, panning from the treatment bed to the sink, the gold arch shelves and the product cabinets.">
            <source src="/assets/friendswood-suite-tour.mp4" type="video/mp4">
          </video>
          <p class="gallery-caption">A 23 second walk through the suite. No sound.</p>
        </div>
        <ul class="suite-photos">
          ${FRIENDSWOOD.photos.map((ph) => `<li class="gold-frame"><img src="/${ph.src}" alt="${esc(ph.alt)}" width="${ph.w}" height="${ph.h}" loading="lazy"></li>`).join('\n          ')}
        </ul>
      </div>
      <p class="menu-more"><a href="/gallery" class="btn btn-outline btn-sm">More photos in the gallery</a></p>
    </div>
  </section>

  <section class="section" aria-labelledby="popular-title">
    <div class="container">
      ${sectionHeader({ label: 'Book online', title: 'Popular in <em>Friendswood</em>', subtitle: 'Tap Book on any service to choose a time. The full menu has every service and price.', id: 'popular-title' })}
      <div class="menu-panel panel">
        <ul class="menu-list">
          ${popular.map((s) => menuRow(s, 'h3')).join('\n')}
        </ul>
        <p class="menu-more"><a href="/services" class="btn btn-outline btn-sm">Full menu and prices (${SERVICES.length} services)</a></p>
      </div>
    </div>
  </section>

  <section class="section contact" id="visit" aria-labelledby="visit-title">
    <div class="container contact-grid">
      <div class="contact-info panel">
        <p class="eyebrow">Visit</p>
        <h2 class="section-title" id="visit-title">Find the <em>Suite</em></h2>
        <div class="contact-items">
          <div class="contact-item"><span class="contact-icon">${ICONS.pin}</span><div><h3>Address</h3><p>${esc(a.street)}<br>Inside ${esc(a.landmark)}<br>${esc(a.city)}, ${esc(a.region)} ${esc(a.zip)}</p><a href="${esc(SITE.directions)}" target="_blank" rel="noopener">Get directions<span class="sr-only"> (opens Google Maps in a new tab)</span></a></div></div>
          <div class="contact-item"><span class="contact-icon">${ICONS.clock}</span><div><h3>Hours</h3>${hoursTable()}</div></div>
          <div class="contact-item"><span class="contact-icon">${ICONS.phone}</span><div><h3>Call or text</h3><p><a href="${SITE.phoneHref}">${SITE.phone}</a><br><a href="mailto:${SITE.email}">${SITE.email}</a></p></div></div>
        </div>
        ${bookLink(BLVD.menu, 'Book in Friendswood', 'btn btn-primary btn-lg')}
      </div>
      <div class="contact-map gold-frame">
        <iframe src="${esc(SITE.mapEmbed)}" width="100%" height="100%" style="border:0" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map showing Taylor Made Esthetics at 119 W Parkwood Ave in Friendswood"></iframe>
      </div>
    </div>
  </section>

  ${faqBlock(FRIENDSWOOD.faq, { title: 'Friendswood <em>Questions</em>', id: 'friendswood-faq' })}
  ${ctaBand('Friendswood, TX', `Taylor Made Esthetics is inside ${a.landmark} at ${a.street}. Book online or call and Taylor will set it up for you.`)}
</main>
${footer()}`;
}

// ---------- PEARLAND (second location, not promoted) ----------
export function pearlandPage() {
  const p = SITE.pearland;
  return `${head({
    title: 'Pearland Skincare and Waxing at Pearland Town Center | Taylor Made Esthetics',
    description: 'Taylor Made Esthetics at Pearland Town Center, 11200 Broadway St, Suite #28. Pearland appointments are limited for now. Call or text to ask about times, or book the Friendswood suite online.',
    canonical: '/pearland',
    schema: [pearlandSchema(), crumbs(['Home', '/'], ['Pearland', '/pearland'])],
  })}
<body class="location-page">
${header('pearland')}
<main id="main" tabindex="-1">
  <section class="page-hero" aria-labelledby="page-title">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Pearland</li></ol></nav>
      <p class="kicker">Pearland Town Center</p>
      <h1 class="page-title" id="page-title">Pearland Skincare and Body Waxing</h1>
      <p class="page-lead">The Pearland suite is still part of Taylor Made Esthetics. Appointments there are limited for now, so call or text to ask about Pearland times.</p>
      <div class="hero-ctas">
        <a href="${SITE.phoneHref}" class="btn btn-primary btn-lg">Call or text ${SITE.phone}</a>
        <a href="/friendswood" class="btn btn-outline btn-lg">Book in Friendswood</a>
      </div>
    </div>
  </section>
  <section class="section contact" aria-labelledby="pearland-visit">
    <div class="container contact-grid">
      <div class="contact-info panel">
        <p class="eyebrow">Visit</p>
        <h2 class="section-title" id="pearland-visit">Pearland <em>Suite</em></h2>
        <div class="contact-items">
          <div class="contact-item"><span class="contact-icon">${ICONS.pin}</span><div><h3>Address</h3><p>${esc(p.street)}<br>${esc(p.landmark)}<br>${esc(p.city)}, ${esc(p.region)} ${esc(p.zip)}</p><a href="${esc(p.directions)}" target="_blank" rel="noopener">Get directions<span class="sr-only"> (opens Google Maps in a new tab)</span></a></div></div>
          <div class="contact-item"><span class="contact-icon">${ICONS.clock}</span><div><h3>Appointments</h3><p>Limited for now. Call or text and Taylor will tell you which days she is in Pearland.</p></div></div>
          <div class="contact-item"><span class="contact-icon">${ICONS.phone}</span><div><h3>Call or text</h3><p><a href="${SITE.phoneHref}">${SITE.phone}</a><br><a href="mailto:${SITE.email}">${SITE.email}</a></p></div></div>
        </div>
        <p class="contact-note">Taylor's main suite is now in Friendswood, at ${esc(SITE.address.street)}. The same <a href="/services">menu and prices</a> apply. <a href="/friendswood">See the Friendswood suite</a></p>
      </div>
      <div class="contact-map gold-frame">
        <iframe src="${esc(p.mapEmbed)}" width="100%" height="100%" style="border:0" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map showing Taylor Made Esthetics at Pearland Town Center"></iframe>
      </div>
    </div>
  </section>
</main>
${footer()}`;
}

// ---------- BLOG ----------
const longDate = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export function blogIndexPage() {
  const posts = [...POSTS].sort((x, y) => y.date.localeCompare(x.date));
  return `${head({
    title: 'News from Taylor Made Esthetics | Friendswood, TX',
    description: 'News and updates from Taylor Made Esthetics, a private skincare and waxing suite in Friendswood, TX.',
    canonical: '/blog',
    schema: [crumbs(['Home', '/'], ['News', '/blog'])],
  })}
<body class="text-page">
${header('blog')}
<main id="main" tabindex="-1">
  <section class="page-hero" aria-labelledby="page-title">
    <div class="container narrow">
      <nav class="breadcrumb" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">News</li></ol></nav>
      <p class="kicker">News</p>
      <h1 class="page-title" id="page-title">News from Taylor Made Esthetics</h1>
      <p class="page-lead">Updates from the suite.</p>
    </div>
  </section>
  <section class="section" aria-label="Posts">
    <div class="container narrow">
      <ul class="post-list">
        ${posts.map((p) => `<li class="post-card gold-frame">
          <a class="post-card-media" href="/blog/${p.slug}" tabindex="-1" aria-hidden="true"><img src="/${p.image}" alt="" width="1200" height="1200" loading="lazy"></a>
          <div class="post-card-body">
            <p class="post-date"><time datetime="${p.date}">${longDate(p.date)}</time></p>
            <h2 class="post-card-title"><a href="/blog/${p.slug}">${esc(p.title)}</a></h2>
            <p>${esc(p.excerpt)}</p>
            <a class="related-all" href="/blog/${p.slug}">Read the post${ICONS.arrow}</a>
          </div>
        </li>`).join('\n')}
      </ul>
    </div>
  </section>
</main>
${footer()}`;
}

export function blogPostPage(post) {
  const block = (b) => {
    if (b.h2) return `<h2>${b.h2}</h2>`;
    if (b.p) return `<p>${b.p}</p>`;
    if (b.list) return `<ul>${b.list.map((i) => `<li>${i}</li>`).join('')}</ul>`;
    if (b.img) return `<figure class="post-figure${b.portrait ? ' is-portrait' : ''} gold-frame"><img src="/${b.img}" alt="${esc(b.alt)}" width="${b.w}" height="${b.h}" loading="lazy"></figure>`;
    if (b.book) return `<p class="post-cta">${bookLink(BLVD.menu, esc(b.book), 'btn btn-primary')}<a href="/friendswood" class="btn btn-outline">Friendswood location</a></p>`;
    return '';
  };
  const url = `/blog/${post.slug}`;
  return `${head({
    title: `${post.title} | Taylor Made Esthetics`,
    description: post.description,
    canonical: url,
    image: '/' + post.image,
    ogType: 'article',
    schema: [
      { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.description, datePublished: post.date, dateModified: post.date, image: SITE.url + '/' + post.image, mainEntityOfPage: SITE.url + url, author: { '@type': 'Organization', name: SITE.name, url: SITE.url + '/' }, publisher: { '@id': SITE.url + '/#business' }, about: { '@id': SITE.url + '/#business' } },
      businessSchema(),
      crumbs(['Home', '/'], ['News', '/blog'], [post.title, url]),
    ],
  })}
<body class="text-page post-page">
${header('blog')}
<main id="main" tabindex="-1">
  <article>
    <section class="page-hero" aria-labelledby="page-title">
      <div class="container narrow">
        <nav class="breadcrumb" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="/blog">News</a></li><li aria-current="page">${esc(post.crumb || post.title)}</li></ol></nav>
        <p class="kicker"><time datetime="${post.date}">${longDate(post.date)}</time></p>
        <h1 class="page-title" id="page-title">${esc(post.title)}</h1>
      </div>
    </section>
    <section class="section post-section">
      <div class="container narrow panel prose post-body">
        ${post.body.map(block).join('\n        ')}
      </div>
    </section>
  </article>
  ${ctaBand('Friendswood, TX', `Taylor Made Esthetics is inside ${SITE.address.landmark} at ${SITE.address.street}. Book online or call and Taylor will set it up for you.`)}
</main>
${footer()}`;
}

// ---------- ACCESSIBILITY STATEMENT ----------
export function accessibilityPage() {
  return `${head({
    title: 'Accessibility Statement | Taylor Made Esthetics, Friendswood TX',
    description: 'Taylor Made Esthetics is committed to a website that everyone can use. Read what we do to meet WCAG 2.2 AA and how to reach us if something is in your way.',
    canonical: '/accessibility',
  })}
<body class="text-page">
${header('accessibility')}
<main id="main" tabindex="-1">
  <section class="page-hero" aria-labelledby="page-title">
    <div class="container narrow">
      <nav class="breadcrumb" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Accessibility</li></ol></nav>
      <h1 class="page-title" id="page-title">Accessibility at Taylor Made Esthetics, Friendswood TX</h1>
      <p class="page-lead">We want every client to be able to learn about our services and book an appointment, whatever device or assistive technology they use.</p>
    </div>
  </section>
  <section class="section">
    <div class="container narrow panel prose">
      <h2>Our commitment</h2>
      <p>Taylor Made Esthetics aims to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA on this website. These guidelines explain how to make web content more usable for people with disabilities, and more pleasant for everyone.</p>
      <h2>What we have done</h2>
      <ul>
        <li>Every page can be used with a keyboard alone, with a visible focus indicator and a skip link to the main content.</li>
        <li>Text and background colors meet the recommended contrast ratios.</li>
        <li>Images carry text descriptions, and videos have descriptions and a pause control. Background videos do not play if your device asks for reduced motion.</li>
        <li>Headings, landmarks and link text are structured so screen readers can move through a page quickly.</li>
        <li>The booking window and offer window are announced as dialogs, keep keyboard focus inside while open, and close with the Escape key.</li>
        <li>Pages reflow on small screens and at 400% zoom without sideways scrolling.</li>
      </ul>
      <h2>Online booking</h2>
      <p>Appointments are booked through Boulevard, a third-party booking system that opens inside this site. If any part of the booking process is hard to use, call or text <a href="${SITE.phoneHref}">${SITE.phone}</a> and we will book it for you.</p>
      <h2>Tell us if something is in your way</h2>
      <p>If you find a part of this site that does not work for you, let us know and we will fix it or offer the information another way.</p>
      <ul>
        <li>Phone or text: <a href="${SITE.phoneHref}">${SITE.phone}</a></li>
        <li>Email: <a href="mailto:${SITE.email}">${SITE.email}</a></li>
      </ul>
      <p>This statement was last reviewed on October 16, 2026.</p>
    </div>
  </section>
</main>
${footer()}`;
}

// ---------- 404 ----------
export function notFoundPage() {
  return `${head({ title: 'Page not found | Taylor Made Esthetics', description: 'That page could not be found.', canonical: '/404', noindex: true })}
<body class="text-page">
${header('')}
<main id="main" tabindex="-1">
  <section class="page-hero"><div class="container narrow">
    <p class="kicker">Oops</p>
    <h1 class="page-title">We couldn't find that page</h1>
    <p class="page-lead">The link may be old or mistyped. Try the <a href="/services">menu</a> or head back <a href="/">home</a>.</p>
    <div class="hero-ctas">${bookLink(BLVD.menu, 'Book an Appointment', 'btn btn-primary btn-lg')}</div>
  </div></section>
</main>
${footer()}`;
}

export { SERVICES, CATEGORIES, SITE, POSTS };
