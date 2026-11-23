import { contacts, photos } from './content.mjs';

export const navigation = [
  ['/', 'Početna'],
  ['/dogadaji/', 'Događaji'],
  ['/meditacije/', 'Meditacije'],
  ['/radionice/', 'Radionice'],
  ['/o-nama/', 'O nama'],
];

const dateFormat = new Intl.DateTimeFormat('hr-HR', { dateStyle: 'long', timeZone: 'Europe/Zagreb' });
const timeFormat = new Intl.DateTimeFormat('hr-HR', { timeStyle: 'short', timeZone: 'Europe/Zagreb' });
const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function escape(value) {
  return String(value).replace(/[&<>"']/g, (character) => entities[character]);
}

export function button(text, href, kind = 'primary') {
  return `<a class="button button--${kind}" href="${escape(href)}">${escape(text)}</a>`;
}

export function image(key, { priority = false, decorative = false } = {}) {
  const photo = photos[key];
  if (!photo) throw new Error(`Nepoznata fotografija: ${key}`);
  const source = `/assets/${escape(photo.file)}.${photo.extension ?? 'jpg'}`;
  const responsive = photo.small
    ? ` srcset="/assets/${escape(photo.small.file)}.jpg ${photo.small.width}w, ${source} ${photo.width}w" sizes="(max-width: 740px) calc(100vw - 36px), (max-width: 1250px) 60vw, 800px"`
    : '';
  return `<img src="${source}"${responsive} alt="${decorative ? '' : escape(photo.alt)}" width="${photo.width}" height="${photo.height}" ${priority ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
}

export function lotus() {
  return '<span class="lotus" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>';
}

export function eyebrow(text) {
  return `<p class="eyebrow">${escape(text)}</p>`;
}

export function eventTime(event, showTime = false) {
  if (!event.startsAt) return escape(event.schedule);
  const date = new Date(event.startsAt);
  return `<time datetime="${escape(event.startsAt)}">${dateFormat.format(date)}${showTime ? ` u ${timeFormat.format(date)}` : ''}</time>`;
}

export function eventState(event, demo, now) {
  if (demo) return 'Primjer događaja';
  if (!event.startsAt) return 'Najava';
  return Date.parse(event.startsAt) >= now ? 'Nadolazeći' : 'Prošli';
}

export function eventAttributes(event, demo) {
  if (!event.startsAt) return '';
  return ` data-event-start="${escape(event.startsAt)}" data-demo="${demo}"`;
}

export function card(item, { href, label = 'Saznaj više', event = false, demo = false, now, reveal = true }) {
  const badge = event && (item.startsAt || !item.poster)
    ? `<span class="event-label${item.photo ? '' : ' event-label--inline'}" data-event-label>${eventState(item, demo, now)}</span>`
    : '';
  return `<article class="card${item.photo ? ' card--with-image' : ''}"${reveal ? ' data-reveal' : ''}${event ? eventAttributes(item, demo) : ''}>
    ${item.photo ? `<figure class="card__image${item.poster ? ' card__image--poster' : ''}">${image(item.photo)}${badge}</figure>` : ''}
    ${item.motif ? `<div class="card__motif" aria-hidden="true">${lotus()}</div>` : ''}
    <div class="card__body">
      ${item.photo ? '' : badge}
      ${event ? `<div class="card__date">${eventTime(item, true)}</div>` : ''}
      <h3>${escape(item.title)}</h3>
      <p>${escape(item.excerpt)}</p>
      ${event && item.location ? `<p class="card__location">${escape(item.location)}</p>` : ''}
      <a class="card__link" href="${escape(href)}" aria-label="${escape(`${label} · ${item.title}`)}">${label}</a>
    </div>
  </article>`;
}

function brand() {
  return `<a class="brand" href="/" aria-label="Udruga RA Osijek, početna">
    <span class="brand__crest"><img src="/assets/grb-udruge-ra.jpg" alt="" width="525" height="700"></span>
    <span class="brand__name">Udruga RA <small>Osijek</small></span>
  </a>`;
}

function navLinks(active) {
  return navigation.map(([href, label]) => {
    const current = active === href ? ' aria-current="page"' : '';
    return `<li><a href="${href}"${current}>${label}</a></li>`;
  }).join('');
}

function header(active, path) {
  const links = navigation.map(([href, label]) => {
    const state = path === href ? ' aria-current="page"' : active === href ? ' data-current-section' : '';
    return `<li><a href="${href}"${state}>${label}</a></li>`;
  }).join('');
  return `<header class="site-header" data-header>
    <div class="wrap header-inner">
      ${brand()}
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" hidden>
        <span class="menu-icon" aria-hidden="true"></span><span>Izbornik</span>
      </button>
      <nav class="site-nav" id="primary-nav" aria-label="Glavna navigacija">
        <ul>${links}</ul>
        ${button('Kontakt', '#kontakt', 'outline')}
      </nav>
    </div>
  </header>`;
}

const contactIcons = {
  gmail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285f4" d="M2 5h4v15H2z"/><path fill="#34a853" d="M18 5h4v15h-4z"/><path fill="#ea4335" d="m2 5 2-2 8 6 8-6 2 2-2 4-8 6-8-6z"/><path fill="#fbbc04" d="m18 5 2-2 2 2v4l-4 3z"/><path fill="#c5221f" d="M2 5l2-2 2 2v7L2 9z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#1877f2"/><path fill="#fff" d="M13.6 22v-7.9h2.7l.4-3h-3.1v-1.9c0-.9.4-1.5 1.6-1.5h1.7V5c-.6-.1-1.4-.2-2.4-.2-2.5 0-4.1 1.5-4.1 4.2v2.1H8v3h2.4V22z"/></svg>',
  viber: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#7360a5" d="M5 2h14c2 0 3 2 3 4v10c0 2-1 4-4 4h-6l-4.5 2.6V20H6c-3 0-4-2-4-4V6c0-2 1-4 3-4z"/><path fill="#fff" d="M7.5 6.7c.5-.3 1-.2 1.3.2l1.5 2c.2.4.1.8-.2 1.1l-.7.7a9 9 0 0 0 3.9 3.9l.7-.7c.3-.3.7-.4 1.1-.2l2 1.5c.4.3.5.8.2 1.3-.5 1-1.2 1.6-2.4 1.4-3.8-.8-8-5-8.8-8.8-.2-1.2.4-1.9 1.4-2.4z"/><path d="M13.5 6.4a4.8 4.8 0 0 1 4.1 4.1m-4.1-2.1a2.6 2.6 0 0 1 2.1 2.1" fill="none" stroke="#fff" stroke-linecap="round"/></svg>',
};

function contactItem(key, label, value, href) {
  const icon = `<span class="contact-icon">${contactIcons[key]}</span>`;
  return href
    ? `<li><a href="${escape(href)}">${icon}<span>${escape(value || label)}</span></a></li>`
    : `<li>${icon}<span>${label} <small>U pripremi</small></span></li>`;
}

function footer() {
  const gmail = /^[\w.%+-]+@[\w.-]+\.[a-z]{2,}$/i.test(contacts.gmail) ? `mailto:${contacts.gmail}` : '';
  const facebook = /^https:\/\/(?:[a-z]+\.)?facebook\.com\//i.test(contacts.facebook) ? contacts.facebook : '';
  const viber = /^\+\d{7,15}$/.test(contacts.viber)
    ? `viber://chat?number=${encodeURIComponent(contacts.viber)}` : '';
  return `<footer class="footer" id="kontakt">
    <div class="wrap">
      <div class="footer__grid">
        <div>${brand()}<p>Osječka zajednica za susrete, osobni rast i aktivnosti koje nas povezuju.</p></div>
        <nav aria-label="Navigacija u podnožju"><h2>Brze poveznice</h2><ul>${navLinks()}</ul></nav>
        <div><h2>Kontakt</h2><ul class="contact-list">
          ${contactItem('gmail', 'Gmail', contacts.gmail, gmail)}
          ${contactItem('facebook', 'Facebook', '', facebook)}
          ${contactItem('viber', 'Viber', contacts.viber, viber)}
        </ul></div>
      </div>
      <div class="footer__end"><small>© ${new Date().getFullYear()} Udruga RA Osijek</small></div>
    </div>
  </footer>`;
}

export function pageIntro({ title, description, photo, label }) {
  return `<section class="page-intro">
    <div class="wrap page-intro__grid${photo ? '' : ' page-intro__grid--text'}">
      <div class="page-intro__copy">
        ${label ? eyebrow(label) : ''}
        <h1>${escape(title)}</h1>
        <p class="lead">${escape(description)}</p>
      </div>
      ${photo ? `<figure class="page-intro__image">${image(photo, { priority: true })}</figure>` : ''}
    </div>
  </section>`;
}

export function layout({ title, description, active, path, body }) {
  return `<!doctype html>
<html lang="hr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#fffaF4">
  <meta name="description" content="${escape(description)}">
  <title>${escape(title ? `${title} | Udruga RA Osijek` : 'Udruga RA Osijek | Osobni rast i zajedništvo')}</title>
  <link rel="icon" href="/assets/grb-udruge-ra.jpg" type="image/jpeg">
  <link rel="stylesheet" href="/fonts.css">
  <link rel="stylesheet" href="/site.css">
  <script type="module" src="/site.mjs"></script>
</head>
<body>
  <a class="skip-link" href="#sadrzaj">Preskoči na sadržaj</a>
  ${header(active, path)}
  <main id="sadrzaj">${body}</main>
  ${footer()}
</body>
</html>
`;
}
