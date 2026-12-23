const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = window.matchMedia('(max-width: 767px), (hover: none) and (pointer: coarse)');
const headerLinks = [...header.querySelectorAll('a[href^="#"]')];
const navigation = [...new Set(headerLinks.map((link) => link.hash))].map((hash) => ({
  hash,
  section: document.querySelector(hash),
  links: headerLinks.filter((link) => link.hash === hash),
}));
const home = navigation[0];
const contact = navigation.at(-1);

let currentSection = home;
let frame = 0;

function setMenuOpen(open, restoreFocus = false) {
  const expanded = open && mobileMenu.matches;
  menuToggle.setAttribute('aria-expanded', String(expanded));
  menuToggle.setAttribute('aria-label', expanded ? 'Close menu' : 'Open menu');
  header.classList.toggle('is-menu-open', expanded);
  if (restoreFocus) menuToggle.focus();
}

menuToggle.addEventListener('click', () => {
  setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
});

header.addEventListener('click', (event) => {
  if (event.target.closest('a[href^="#"]')) setMenuOpen(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    event.preventDefault();
    setMenuOpen(false, true);
  }
});

document.addEventListener('pointerdown', (event) => {
  if (!header.contains(event.target)) setMenuOpen(false);
});

header.addEventListener('focusout', (event) => {
  if (!header.contains(event.relatedTarget)) setMenuOpen(false);
});

mobileMenu.addEventListener('change', () => setMenuOpen(false));

function updateCurrentLink() {
  frame = 0;
  const atTop = window.scrollY <= 1;
  const readingLine = atTop ? 0 : Math.max(130, window.innerHeight * 0.3);
  let current = home;

  for (const item of navigation.slice(1)) {
    if (item.section.getBoundingClientRect().top <= readingLine) current = item;
  }

  const atPageEnd = !atTop && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  if (atPageEnd) {
    const lastSections = [navigation.at(-2), contact];
    const requested = lastSections.find(({ hash }) => hash === window.location.hash);
    const bounds = requested?.section.getBoundingClientRect();
    const isRequestedVisible = bounds && bounds.bottom > header.getBoundingClientRect().bottom && bounds.top < window.innerHeight * 0.75;
    current = isRequestedVisible ? requested : contact;
  }

  if (currentSection === current) return;
  currentSection.links.forEach((link) => link.removeAttribute('aria-current'));
  currentSection = current;
  currentSection.links.forEach((link) => link.setAttribute('aria-current', 'location'));
}

function queueCurrentLinkUpdate() {
  if (!frame) frame = window.requestAnimationFrame(updateCurrentLink);
}

window.addEventListener('scroll', queueCurrentLinkUpdate, { passive: true });
window.addEventListener('resize', queueCurrentLinkUpdate);
window.addEventListener('hashchange', () => {
  setMenuOpen(false);
  queueCurrentLinkUpdate();
});
window.addEventListener('pageshow', queueCurrentLinkUpdate);
queueCurrentLinkUpdate();
