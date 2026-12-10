/** Google iOS keeps native page scrolling inside the fixed document surface. */
export const googleScrollSurface = () => document.documentElement.classList.contains('stable-google-viewport')
  && document.documentElement.classList.contains('google-contained-scroll')
  ? document.getElementById('google-scroll-surface') : null;

/** Body#top sits outside the Google scrollport; other fragment links stay native. */
export function initializeGoogleSurfaceNavigation() {
  const surface = googleScrollSurface();
  if (!surface) return;
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
    if (!link || link.target && link.target !== '_self' || link.hasAttribute('download')) return;
    const destination = new URL(link.href, location.href);
    if (destination.origin !== location.origin || destination.pathname !== location.pathname || destination.search !== location.search || destination.hash !== '#top') return;
    event.preventDefault();
    if (destination.href !== location.href) history.pushState(history.state, '', destination.href);
    surface.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
}
