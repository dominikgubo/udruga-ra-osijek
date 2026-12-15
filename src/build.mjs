import { access, cp, mkdir, readFile, realpath, rm, writeFile } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { about, demoEvents, events, meditations, photos, workshops } from './content.mjs';
import { button, card, escape, eventAttributes, eventState, eventTime, eyebrow, image, layout, lotus, pageIntro } from './templates.mjs';

const root = await realpath(fileURLToPath(new URL('../', import.meta.url)));
const output = resolve(root, 'dist');
const now = Date.now();
const demo = events.length === 0;
const currentEvents = demo ? demoEvents : events;
const latestEvents = [...currentEvents].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 3);

function validateSlugs(items) {
  const slugs = new Set();
  for (const { slug } of items) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slugs.has(slug)) {
      throw new Error(`Neispravan ili ponovljen naziv poveznice: ${slug}`);
    }
    slugs.add(slug);
  }
}

for (const items of [currentEvents, meditations, workshops]) validateSlugs(items);
for (const event of currentEvents) {
  const validSchedule = event.startsAt
    ? /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/.test(event.startsAt) &&
      Number.isFinite(Date.parse(event.startsAt))
    : typeof event.schedule === 'string' && event.schedule.trim().length > 0;
  if (!validSchedule || !/^\d{4}-\d{2}-\d{2}$/.test(event.publishedAt) ||
      !Number.isFinite(Date.parse(event.publishedAt))) {
    throw new Error(`Provjerite datum za događaj „${event.title}”.`);
  }
}

const activities = [
  { title: 'Događaji', photo: 'audience', excerpt: 'Druženja, susreti i prilike da upoznaš zajednicu.', href: '/dogadaji/' },
  { title: 'Meditacije', photo: 'outdoorMeditation', excerpt: 'Vođene prakse, mirniji dah i vrijeme za sebe.', href: '/meditacije/' },
  { title: 'Radionice', photo: 'warmup', excerpt: 'Kreativnost, kretanje i učenje kroz iskustvo.', href: '/radionice/' },
  { title: 'Zajedništvo', photo: 'mineGroup', excerpt: 'Šetnje, izleti i trenuci koje dijelimo jedni s drugima.', href: '/o-nama/#zajednistvo' },
];

const demoNote = '<p class="demo-note">Primjeri prikazuju kako će izgledati najave. Prvi potvrđeni termini su u pripremi.</p>';

function eventCard(item, label, reveal = true) {
  return card(item, { href: `/dogadaji/${item.slug}/`, label, event: true, demo, now, reveal });
}

function photoGrid(keys, className) {
  return `<div class="${className}">${keys.map((photo) => `<div data-reveal>${image(photo)}</div>`).join('')}</div>`;
}

function joinSection() {
  return `<section class="section join-section">
    <div class="wrap join-section__panel" data-reveal>
      ${lotus()}
      <h2>Tvoja priča može početi upravo ovdje.</h2>
      <p>Upoznaj nas, pridruži se našim aktivnostima i postani dio naše zajednice.</p>
      ${button('Kontaktiraj nas', '#kontakt')}
    </div>
  </section>`;
}

function home() {
  return `<section class="hero">
    <div class="wrap hero__grid">
      <div class="hero__copy">
        ${eyebrow('Zajednica za osobni rast')}
        <h1>Pronađi svoj mir.<br><em>Otkrij svoju snagu.</em></h1>
        <p class="lead">Mjesto susreta, inspiracije, osobnog rasta i zajedništva. Dobro došli u svijet Udruge RA.</p>
        <div class="button-row">${button('Upoznaj nas', '/o-nama/')}${button('Istraži naše aktivnosti', '#aktivnosti', 'outline')}</div>
      </div>
      <div class="hero__art">
        <figure class="hero__picture">${image('walking', { priority: true })}</figure>
        <span class="hero__flower" aria-hidden="true">${lotus()}</span>
      </div>
    </div>
  </section>
  <section class="section section--cream">
    <div class="wrap split split--about">
      <div class="split__media" data-reveal><figure>${image('association')}</figure></div>
      <div data-reveal>
        ${eyebrow('O udruzi')}
        <h2>Više od udruge.<br><em>Zajednica koja povezuje.</em></h2>
        <p>Udruga RA nastaje u Osijeku iz želje da se susrećemo, pokrenemo i učimo jedni od drugih. Želimo stvoriti prostor za osobni rast, boravak u prirodi i razgovore iz kojih mogu nastati nova prijateljstva.</p>
        ${button('Saznaj više', '/o-nama/', 'outline')}
      </div>
    </div>
  </section>
  <section class="section activities" id="aktivnosti">
    <div class="wrap">
      <div class="section-heading centered" data-reveal>${eyebrow('Naše aktivnosti')}<h2>Otkrij što sve možeš doživjeti s nama.</h2></div>
      <div class="card-grid card-grid--four">${activities.map((item) => card(item, { href: item.href, label: 'Istraži' })).join('')}</div>
    </div>
  </section>
  <section class="section section--cream">
    <div class="wrap">
      <div class="section-heading section-heading--row" data-reveal>
        <div>${eyebrow('Iz kalendara')}<h2>Što se događa kod nas?</h2>${demo ? demoNote : ''}</div>
        ${button('Svi događaji', '/dogadaji/', 'outline')}
      </div>
      <div class="card-grid">${latestEvents.map((item) => eventCard(item, 'Pročitaj više')).join('')}</div>
    </div>
  </section>
  <section class="meditation-banner">
    <div class="wrap meditation-banner__grid">
      <div data-reveal>
        ${eyebrow('Inspiracija i meditacija')}
        <h2>Možda je baš sada trenutak <em>da se vratiš Sebi!</em></h2>
        <p>Od vođene meditacije do nekoliko mirnih udaha, pronađi praksu koja ti odgovara.</p>
        ${button('Istraži meditacije', '/meditacije/')}
      </div>
      <div class="meditation-banner__motif" data-reveal aria-hidden="true">${lotus()}</div>
    </div>
  </section>
  <section class="section section--cream" id="galerija">
    <div class="wrap">
      <div class="section-heading centered" data-reveal>${eyebrow('Galerija')}<h2>Trenuci koje stvaramo zajedno.</h2></div>
      ${photoGrid(['audience', 'yogaPose', 'walkingGroup', 'sharedTrip'], 'gallery')}
    </div>
  </section>
  ${joinSection()}`;
}

function eventsPage() {
  const dated = currentEvents.filter((item) => item.startsAt);
  const announcements = currentEvents.filter((item) => !item.startsAt)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const upcoming = dated.filter((item) => Date.parse(item.startsAt) >= now)
    .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
  const past = dated.filter((item) => Date.parse(item.startsAt) < now)
    .sort((a, b) => Date.parse(b.startsAt) - Date.parse(a.startsAt));
  return `${pageIntro({ title: 'Događaji', description: 'Prati naša događanja, susrete i aktivnosti.', photo: 'audience' })}
    <div class="wrap section event-list"${dated.length ? ' data-event-list' : ''}>
      ${demo ? demoNote : ''}
      ${dated.length ? `<nav class="section-nav" aria-label="Pregled događaja">
        ${button('Nadolazeći', '#nadolazeci', 'outline')}${button('Prošli', '#prosli', 'outline')}
        ${announcements.length ? button('Najave', '#najave', 'outline') : ''}
      </nav>` : ''}
      ${announcements.length ? `<section id="najave" class="event-group" aria-labelledby="najave-naslov">
        <h2 id="najave-naslov">Najave događaja</h2>
        <div class="card-grid">${announcements.map((item) => eventCard(item, 'Saznaj više', false)).join('')}</div>
      </section>` : ''}
      ${dated.length ? `
      <section id="nadolazeci" class="event-group" aria-labelledby="nadolazeci-naslov">
        <h2 id="nadolazeci-naslov">Nadolazeći događaji</h2>
        <div class="card-grid" data-event-group="upcoming">${upcoming.map((item) => eventCard(item, 'Saznaj više', false)).join('')}</div>
        <p class="empty-state" ${upcoming.length ? 'hidden' : ''}>Novi termini su u pripremi.</p>
      </section>
      <section id="prosli" class="event-group" aria-labelledby="prosli-naslov">
        <h2 id="prosli-naslov">Prošli događaji</h2>
        <div class="card-grid" data-event-group="past">${past.map((item) => eventCard(item, 'Saznaj više', false)).join('')}</div>
        <p class="empty-state" ${past.length ? 'hidden' : ''}>Ovdje će se pojaviti događaji nakon održavanja.</p>
      </section>` : ''}
    </div>`;
}

const collections = [
  {
    path: '/meditacije/',
    name: 'Meditacije',
    title: 'Pronađi svoj unutarnji mir',
    description: 'Istraži različite vrste meditacija i pronađi onu koja ti najviše odgovara.',
    heading: 'Vrste meditacije',
    items: meditations,
    practiceTitle: 'Za početak',
  },
  {
    path: '/radionice/',
    name: 'Radionice',
    title: 'Doživi nešto novo',
    description: 'Aktivnosti koje nas povezuju, inspiriraju i potiču na aktivan život.',
    heading: 'Istraži naše radionice',
    photo: 'warmup',
    items: workshops,
    practiceTitle: 'Što očekivati na prvom dolasku',
    gridClass: 'card-grid--workshops',
  },
];

function collectionPage(collection) {
  return `${pageIntro({ ...collection, label: collection.name })}
    <section class="section wrap">
      <div class="section-heading"><h2>${collection.heading}</h2></div>
      <div class="card-grid ${collection.gridClass ?? ''}">${collection.items.map((item) => card(item, { href: `${collection.path}${item.slug}/` })).join('')}</div>
    </section>
    ${joinSection()}`;
}

function aboutPage() {
  return `${pageIntro({ title: 'Upoznajte Udrugu RA', description: 'Zajednica u nastajanju u Osijeku za osobni rast, druženje i vrijeme provedeno u prirodi.', photo: 'walkingGroup' })}
    <section class="section wrap" id="zajednistvo">
      <div class="split split--story">
        <div class="split__media" data-reveal>
          <figure>${image('association')}</figure>
        </div>
        <div class="about-story">${about.map((item) => `<section data-reveal><h2>${escape(item.title)}</h2><p>${escape(item.text)}</p></section>`).join('')}</div>
      </div>
    </section>
    ${joinSection()}`;
}

function detail(item, { section, name, practiceTitle, event = false }) {
  const { illustration, photo } = item;
  return `<article class="wrap detail${illustration ? ' detail--illustrated' : photo ? '' : ' detail--text'}">
    <a class="detail__back" href="${section}">${name}</a>
    <div class="detail__grid">
      <div class="detail__copy">
        ${event ? `<span class="event-label event-label--inline"${eventAttributes(item, demo)}><span data-event-label>${eventState(item, demo, now)}</span></span>` : ''}
        <h1>${escape(item.title)}</h1>
        <p class="lead">${escape(item.excerpt)}</p>
        ${event ? `<dl class="event-facts">
          <div><dt>Datum i vrijeme</dt><dd>${eventTime(item, true)}</dd></div>
          <div><dt>Lokacija</dt><dd>${escape(item.location)}</dd></div>
        </dl>${demo ? '<p class="demo-note">Ova je objava primjer. Termin i lokacija služe za prikaz.</p>' : ''}` : ''}
        ${item.description ? `<section class="detail__section">
          <h2>${event ? 'O događaju' : 'O aktivnosti'}</h2>
          <p>${escape(item.description)}</p>
        </section>` : ''}
        ${(event ? item.details : item.practice) ? `<section class="detail__section"><h2>${event ? 'Dodatne informacije' : practiceTitle}</h2>
        <p>${escape(event ? item.details : item.practice)}</p></section>` : ''}
        <div class="button-row">
          ${button('Kontaktiraj nas', '#kontakt')}
          ${item.related ? button(item.related.label, item.related.href, 'outline') : ''}
        </div>
      </div>
      ${photo ? `<figure class="detail__photo${item.poster ? ' detail__photo--poster' : ''}">${image(photo, { priority: true })}</figure>` : ''}
      ${illustration ? `<figure class="detail__illustration">${image(illustration, { priority: true })}</figure>` : ''}
    </div>
    ${item.gallery?.length ? `<section class="detail__gallery" id="fotografije">
      <h2>${escape(item.title)} u fotografijama</h2>
      ${photoGrid(item.gallery, 'activity-gallery')}
    </section>` : ''}
  </article>`;
}

const pages = [
  { path: '/', description: 'Mjesto susreta, inspiracije, osobnog rasta i zajedništva. Dobro došli u svijet Udruge RA Osijek.', body: home() },
  { path: '/dogadaji/', title: 'Događaji', description: 'Prati naša događanja, susrete i aktivnosti.', body: eventsPage() },
  { path: '/o-nama/', title: 'O nama', description: 'Upoznajte Udrugu RA iz Osijeka.', body: aboutPage() },
];

for (const collection of collections) {
  const { path, name, description, items, practiceTitle } = collection;
  pages.push({ path, title: name, description, body: collectionPage(collection) });
  for (const item of items) {
    pages.push({ path: `${path}${item.slug}/`, active: path, title: item.title, description: item.excerpt,
      body: detail(item, { section: path, name, practiceTitle }) });
  }
}

for (const item of currentEvents) {
  pages.push({ path: `/dogadaji/${item.slug}/`, active: '/dogadaji/', title: item.title,
    description: demo ? `Primjer događaja. ${item.excerpt}` : item.excerpt,
    body: detail(item, { section: '/dogadaji/', name: 'Svi događaji', event: true }) });
}

const publicDir = join(root, 'public');
const styleFiles = ['site.css', 'fonts.css', 'site.mjs'];
await Promise.all([
  ...Object.values(photos).flatMap(({ file, extension = 'jpg', small }) => {
    const main = access(join(publicDir, 'assets', `${file}.${extension}`));
    return small ? [main, access(join(publicDir, 'assets', `${small.file}.jpg`))] : [main];
  }),
  ...styleFiles.map((file) => access(join(publicDir, file))),
  access(join(publicDir, 'assets', 'grb-udruge-ra.jpg')),
]);
const fonts = await readFile(join(publicDir, 'fonts.css'), 'utf8');
await Promise.all([...fonts.matchAll(/url\(\/assets\/([\w.-]+)\)/g)]
  .map(([, file]) => access(join(publicDir, 'assets', file))));

// Samo ovaj direktorij sadrži generirani izlaz, uključujući uklonjene rute.
if (relative(root, output) !== 'dist') throw new Error('Neispravan izlazni direktorij.');
await rm(output, { recursive: true, force: true });
await cp(publicDir, output, { recursive: true });

for (const page of pages) {
  const destination = join(output, page.path.slice(1), 'index.html');
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, layout({ ...page, active: page.active ?? page.path }));
}

await writeFile(join(output, '404.html'), layout({
  path: '/404.html', title: 'Stranica nije pronađena', description: 'Povratak na početnu stranicu Udruge RA.',
  body: `<section class="section wrap"><h1>Stranica nije pronađena</h1><p>Potraži sadržaj s početne stranice.</p>${button('Na početnu', '/')}</section>`,
}));

console.log(`Izrađeno ${pages.length} stranica u dist/.`);
