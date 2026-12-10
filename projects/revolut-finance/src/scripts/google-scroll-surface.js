(() => {
  const root = document.documentElement;
  const body = document.body;
  const surfaceId = 'google-scroll-surface';
  if (!root.classList.contains('stable-google-viewport') || !body || document.getElementById(surfaceId)) return;

  // Keep global navigation, dialogs and scripts outside the native scrollport.
  const content = Array.from(body.children).filter(element => element.tagName === 'MAIN' || element.tagName === 'FOOTER');
  if (!content.length) return;

  const surface = document.createElement('div');
  surface.id = surfaceId;
  surface.tabIndex = -1;
  body.insertBefore(surface, content[0]);
  content.forEach(element => surface.appendChild(element));
  root.classList.add('google-contained-scroll');
})();
