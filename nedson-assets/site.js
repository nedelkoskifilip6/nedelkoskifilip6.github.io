const desktopNavigation = [...document.querySelectorAll('.site-header a[href^="#"]')].map((link) => ({
  link,
  section: document.querySelector(link.hash),
}));
const home = desktopNavigation[0];
const contact = desktopNavigation.at(-1);
const desktopSections = desktopNavigation.slice(1, -1);
const mobileSections = ['#about', '#services', '#vision', '#work'].map((hash) =>
  desktopSections.find(({ link }) => link.hash === hash)
);
const mobileLayout = window.matchMedia('(max-width: 767px), (hover: none) and (pointer: coarse)');
const siteNav = document.querySelector('.site-nav');

let navigation = desktopNavigation;
let currentLink = home.link;
let frame = 0;

function updateSectionOrder() {
  const sections = mobileLayout.matches ? mobileSections : desktopSections;
  const focused = document.activeElement;

  for (const { link, section } of sections) {
    siteNav.append(link);
    contact.section.before(section);
  }

  navigation = [home, ...sections, contact];
  if (focused && focused !== document.activeElement) focused.focus({ preventScroll: true });
  queueCurrentLinkUpdate();
}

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
    const requested = lastSections.find(({ link }) => link.hash === window.location.hash);
    const bounds = requested?.section.getBoundingClientRect();
    const isRequestedVisible = bounds && bounds.bottom > siteNav.getBoundingClientRect().bottom && bounds.top < window.innerHeight * 0.75;
    current = isRequestedVisible ? requested : contact;
  }

  if (currentLink === current.link) return;
  currentLink.removeAttribute('aria-current');
  currentLink = current.link;
  currentLink.setAttribute('aria-current', 'location');
}

function queueCurrentLinkUpdate() {
  if (!frame) frame = window.requestAnimationFrame(updateCurrentLink);
}

window.addEventListener('scroll', queueCurrentLinkUpdate, { passive: true });
window.addEventListener('resize', queueCurrentLinkUpdate);
window.addEventListener('hashchange', queueCurrentLinkUpdate);
window.addEventListener('pageshow', queueCurrentLinkUpdate);
mobileLayout.addEventListener('change', updateSectionOrder);
if (mobileLayout.matches) updateSectionOrder();
else queueCurrentLinkUpdate();
