const navigation = [...document.querySelectorAll('.site-nav a, .header-contact')].map((link) => ({
  link,
  section: document.querySelector(link.hash),
}));

let currentLink = navigation[0].link;
let frame = 0;

function updateCurrentLink() {
  frame = 0;
  const atTop = window.scrollY <= 1;
  const readingLine = atTop ? 0 : Math.max(130, window.innerHeight * 0.3);
  let current = navigation[0];

  for (const item of navigation.slice(1)) {
    if (item.section.getBoundingClientRect().top <= readingLine) current = item;
  }

  const atPageEnd = !atTop && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  if (atPageEnd) {
    const requested = navigation.find(({ link }) => link.hash === window.location.hash);
    const isRequestedVisible = requested?.section.getBoundingClientRect().top < window.innerHeight * 0.75;
    current = isRequestedVisible && ['#about', '#contact'].includes(requested.link.hash)
      ? requested
      : navigation.at(-1);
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
queueCurrentLinkUpdate();
