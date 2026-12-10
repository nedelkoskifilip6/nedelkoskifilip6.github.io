/** Google iOS keeps native page scrolling inside the fixed document surface. */
export const googleScrollSurface = () => document.documentElement.classList.contains('stable-google-viewport')
  && document.documentElement.classList.contains('google-contained-scroll')
  ? document.getElementById('google-scroll-surface') : null;
