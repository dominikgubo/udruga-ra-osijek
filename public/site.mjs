const header = document.querySelector('[data-header]');
const menu = header.querySelector('.menu-toggle');
const navigation = header.querySelector('.site-nav');
const mobile = matchMedia('(max-width: 860px)');

function setMenu(open, restoreFocus = false) {
  menu.setAttribute('aria-expanded', String(open));
  header.toggleAttribute('data-menu-open', open);
  if (restoreFocus) menu.focus();
}

header.dataset.enhanced = '';
menu.hidden = false;
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (mobile.matches && link) setMenu(false, link.hash !== '');
});
mobile.addEventListener('change', () => {
  setMenu(false, mobile.matches && navigation.contains(document.activeElement));
});
header.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && header.hasAttribute('data-menu-open')) {
    event.preventDefault();
    setMenu(false, true);
  }
});

function updateHeader() {
  header.toggleAttribute('data-scrolled', scrollY > 8);
}

addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('reveal-in');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.06 });
  for (const item of document.querySelectorAll('[data-reveal]')) {
    if (item.getBoundingClientRect().top < innerHeight) continue;
    item.classList.add('reveal-ready');
    reveal.observe(item);
  }
}

const eventList = document.querySelector('[data-event-list]');
const datedItems = [...document.querySelectorAll('[data-event-start]')].map((element) => ({
  element,
  timestamp: Date.parse(element.dataset.eventStart),
  label: element.querySelector('[data-event-label]'),
  demo: element.dataset.demo === 'true',
}));

function refreshEventStatus() {
  const now = Date.now();
  for (const { element, timestamp, label, demo } of datedItems) {
    element.dataset.eventState = timestamp >= now ? 'upcoming' : 'past';
    if (!demo) label.textContent = timestamp >= now ? 'Nadolazeći' : 'Prošli';
  }
  if (!eventList) return;

  const upcoming = eventList.querySelector('[data-event-group="upcoming"]');
  const past = eventList.querySelector('[data-event-group="past"]');
  const sorted = [...datedItems].sort((a, b) => a.timestamp - b.timestamp);
  upcoming.append(...sorted.filter((item) => item.timestamp >= now).map((item) => item.element));
  past.append(...sorted.filter((item) => item.timestamp < now).reverse().map((item) => item.element));
  for (const group of [upcoming, past]) {
    group.nextElementSibling.hidden = group.childElementCount > 0;
  }
}

refreshEventStatus();
addEventListener('pageshow', (event) => {
  if (event.persisted) refreshEventStatus();
});
