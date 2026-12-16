import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { googleScrollSurface } from './scrollSurface';
gsap.registerPlugin(ScrollTrigger);

export function initMotion() {
  const stableGoogle = document.documentElement.classList.contains('stable-google-viewport');
  const scrollSurface = googleScrollSurface();
  if (scrollSurface) ScrollTrigger.defaults({ scroller: scrollSurface });
  ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true,
    ...(stableGoogle ? { autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load' } : {}),
  });
  const viewportHeight = () => {
    if (document.documentElement.classList.contains('desktop-proportional')) {
      const openingHeight = document.querySelector<HTMLElement>('.opening-pin')?.getBoundingClientRect().height;
      if (openingHeight && openingHeight > 0) return openingHeight;
    }
    return stableGoogle
      ? parseFloat(document.documentElement.style.getPropertyValue('--stable-viewport-height')) || window.innerHeight
      : window.innerHeight;
  };
  const header = document.querySelector<HTMLElement>('.site-header:not(.header-solid)');
  // This variable is owned by the rendered Hero scene, never by a fixed scroll offset.
  const setHeaderProgress = (progress: number) => {
    if (!header) return;
    const value = gsap.utils.clamp(0, 1, progress);
    header.style.setProperty('--header-progress', value.toFixed(4));
    // Let the entire navigation build one readable surface as the mask starts moving.
    const surface = 1 - Math.pow(1 - value, 4);
    header.style.setProperty('--header-surface', surface.toFixed(4));
    header.style.setProperty('--header-ink', surface >= .42 ? '1' : '0');
    // Tint the whole lettering silhouette together as the ivory surface arrives.
    const logoInk = gsap.utils.clamp(0, 1, (surface - .3) / .45);
    header.style.setProperty('--logo-ink', logoInk.toFixed(4));
    header.classList.toggle('is-scrolled', surface >= .42);
  };
  const resetHeader = () => {
    header?.style.removeProperty('--header-progress');
    header?.style.removeProperty('--header-ink');
    header?.style.removeProperty('--logo-ink');
    header?.style.removeProperty('--header-surface');
    header?.classList.remove('is-scrolled');
  };
  const headerHeight = (state: 'open' | 'solid') => {
    if (!header) return 0;
    if (document.documentElement.classList.contains('desktop-proportional')) {
      const scale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--desktop-scale')) || 1;
      return (state === 'open' ? 100 : 78) * scale;
    }
    return parseFloat(getComputedStyle(header).getPropertyValue(`--header-${state}-height`));
  };
  let media = gsap.matchMedia();
  const configureScene = () => {
  if (stableGoogle) {
    media.revert();
    media = gsap.matchMedia();
  }
  media.add({ desktop: '(min-width: 901px)', landscape: stableGoogle ? '(min-width: 601px)' : '(min-width: 601px) and (min-aspect-ratio: 23/20)', mobile: '(max-width: 900px)', short: stableGoogle ? 'all' : '(max-height: 479px)', reduce: '(prefers-reduced-motion: reduce)' }, context => {
    const { desktop, reduce } = context.conditions!;
    const landscape = context.conditions!.landscape && (!stableGoogle || window.innerWidth / viewportHeight() >= 23 / 20);
    const short = !document.documentElement.classList.contains('desktop-proportional') && (stableGoogle
      ? parseFloat(document.documentElement.style.getPropertyValue('--stable-svh')) * 100 <= 479
      : context.conditions!.short);
    const wide = document.documentElement.classList.contains('desktop-proportional') || desktop || landscape;
    const lowPower = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    const lite = reduce || lowPower < 4 || short;
    const story = document.querySelector<HTMLElement>('.aburi-story');
    const hero = document.querySelector<HTMLElement>('.hero-content');
    document.documentElement.classList.toggle('motion-lite', Boolean(lite));
    if (story) story.setAttribute('aria-hidden', lite ? 'false' : 'true');
    const heroImage = document.querySelector<HTMLElement>('.hero-image');
    if (lite) {
      if (heroImage && header) ScrollTrigger.create({
        trigger: heroImage, start: () => `bottom ${headerHeight('open')}px`, end: 'bottom top',
        onUpdate: self => { setHeaderProgress(self.progress); },
        onRefresh: self => { setHeaderProgress(self.progress); },
      });
      return () => { document.documentElement.classList.remove('motion-lite'); resetHeader(); };
    }

    if (hero && heroImage) {
      // The initial Hero is already complete in HTML/CSS. Only scrolling moves it.
      const pin = document.querySelector<HTMLElement>('.opening-pin')!;
      // Keep touch/wheel input inside the native Google scrollport. Its sticky
      // child reserves the same total scene height as the original pin spacer.
      if (scrollSurface) gsap.set('.opening-scene', {
        height: pin.offsetHeight + viewportHeight() * (wide ? 1.7 : 1.25),
      });
      let openingTrigger: ScrollTrigger | undefined;
      let finalTopInset = wide ? 14 : 53;
      let solidHeaderHeight = headerHeight('solid');
      const updateRenderedHeader = () => {
        if (!header) return;
        if (openingTrigger?.progress === 1) { setHeaderProgress(1); return; }
        // Read the inline mask written by this very timeline, including its scrub lag.
        const inset = /^inset\(\s*(-?[\d.]+)(%|px)?/.exec(heroImage.style.clipPath);
        const bounds = heroImage.getBoundingClientRect();
        const clippedTop = Number(inset?.[1] ?? 0) * (inset?.[2] === '%' ? bounds.height / 100 : 1);
        // On a short, wide viewport the final 14% mask can be a few pixels above the header edge.
        const clearDistance = Math.min(solidHeaderHeight, bounds.height * finalTopInset / 100);
        setHeaderProgress((bounds.top + clippedTop) / Math.max(1, clearDistance));
      };
      const timeline = gsap.timeline({ onUpdate: updateRenderedHeader, scrollTrigger: {
        trigger: '.opening-scene', start: 'top top', end: () => `+=${viewportHeight() * (wide ? 1.7 : 1.25)}`, pin: scrollSurface ? false : pin,
        scrub: .65, anticipatePin: 1, invalidateOnRefresh: true,
        onRefresh: () => { solidHeaderHeight = headerHeight('solid'); updateRenderedHeader(); },
        onUpdate: self => {
          // Once the pin has left the viewport, the navigation remains solid.
          if (self.progress === 1) setHeaderProgress(1);
          const covered = self.progress > .38;
          hero.inert = covered;
          document.querySelector<HTMLElement>('.hero-bottom')!.inert = covered;
          story!.setAttribute('aria-hidden', covered ? 'false' : 'true');
          pin.querySelector<HTMLElement>('.hero-image')!.style.willChange = self.isActive ? 'clip-path' : 'auto';
        },
      } });
      openingTrigger = timeline.scrollTrigger;
      if (stableGoogle) {
        // Keep every staggered child hidden through the first mobile refresh.
        timeline.set('.aburi-story .eyebrow, .aburi-story h2, .story-copy', {
          y: 35, opacity: 0, immediateRender: true,
        }, 0);
      }
      timeline.to('.hero-content', { y: -65, opacity: 0, duration: .35, ease: 'power1.in' }, 0)
        .to('.hero-bottom', { opacity: 0, y: -15, duration: .25 }, .05)
        .to('.hero-image img', { scale: wide ? 1.10 : 1.04, xPercent: wide ? 19 : 0, yPercent: wide ? -2 : 0, duration: 1, ease: 'none' }, 0)
        .to('.hero-image', { clipPath: () => {
          if (wide) { finalTopInset = 14; return 'inset(14% 5% 14% 52%)'; }
          const copy = document.querySelector<HTMLElement>('.story-copy')!;
          const top = Math.max(53, (copy.offsetTop + copy.offsetHeight + 24) / pin.offsetHeight * 100);
          finalTopInset = Math.min(top, 73);
          return `inset(${finalTopInset}% 6% 9% 6%)`;
        }, duration: .72, ease: 'power2.inOut' }, .18)
        .to('.hero-shade', { opacity: 0, duration: .55 }, .28)
        .to('.aburi-story', { opacity: 1, duration: .2 }, .48);
      if (stableGoogle) {
        timeline.to('.aburi-story .eyebrow, .aburi-story h2, .story-copy', {
          y: 0, opacity: 1, stagger: .08, duration: .4, ease: 'power2.out', lazy: false,
        }, .5);
      } else {
        timeline.from('.aburi-story .eyebrow, .aburi-story h2, .story-copy', { y: 35, opacity: 0, stagger: .08, duration: .4, ease: 'power2.out' }, .5);
      }
      timeline.to('.scene-progress span', { scaleY: 1, duration: 1, ease: 'none' }, 0);
    }

    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(el => {
      gsap.from(el, { y: 32, opacity: 0, duration: .85, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none reverse' } });
    });
    if (document.querySelector('.menu-page-intro')) gsap.from('.menu-page-intro h1, .menu-page-intro .eyebrow, .menu-page-intro div > p', { y: 24, opacity: 0, duration: .8, stagger: .07, ease: 'power3.out' });
    gsap.utils.toArray<HTMLElement>('.story-photo img, .private-image img, .dessert-editorial-image img').forEach(el => {
      gsap.fromTo(el, { scale: 1.07, yPercent: -2 }, { scale: 1, yPercent: 2, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: .7 } });
    });
    if (document.querySelector('.dessert-editorial-copy')) gsap.from('.dessert-editorial-copy', { y: 60, opacity: 0, duration: 1, ease: 'power2.out', scrollTrigger: { trigger: '.dessert-editorial', start: 'top 75%', toggleActions: 'play none none reverse' } });
    return () => { if (hero) hero.inert = false; document.querySelector<HTMLElement>('.hero-bottom')?.removeAttribute('inert'); resetHeader(); };
  });
  };
  configureScene();

  // Actual flowing chapters remain usable with keyboard, reverse scroll, and reduced motion.
  const chapters = [...document.querySelectorAll<HTMLElement>('[data-course]')];
  let current = 0;
  const setCourse = (index: number) => {
    if (index === current) return;
    current = index;
    document.querySelectorAll<HTMLElement>('[data-course-image]').forEach((el, i) => el.classList.toggle('active', i === index));
  };
  const courseTriggers = chapters.map((chapter, index) => ScrollTrigger.create({ trigger: chapter, start: 'top 80%', end: 'bottom 80%', onEnter: () => setCourse(index), onEnterBack: () => setCourse(index) }));
  const refresh = () => { gsap.set('main', { opacity: 1, clearProps: 'transform' }); ScrollTrigger.refresh(); };
  // A small, progressive GSAP page exit; native links remain intact without JS.
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
    if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
    const destination = new URL(link.href, location.href);
    if (destination.origin !== location.origin || destination.pathname === location.pathname) return;
    event.preventDefault();
    gsap.to('main', { opacity: 0, duration: .18, ease: 'power1.in', onComplete: () => { location.href = destination.href; } });
  });
  const refreshStableViewport = () => { configureScene(); refresh(); };
  if (stableGoogle) window.addEventListener('stableviewportchange', refreshStableViewport);
  document.fonts.ready.then(refresh);
  document.querySelector<HTMLImageElement>('.hero-image img')?.addEventListener('load', refresh, { once: true });
  window.addEventListener('pageshow', refresh);
  window.addEventListener('pagehide', event => { if (event.persisted) return; media.revert(); courseTriggers.forEach(t => t.kill()); window.removeEventListener('pageshow', refresh); window.removeEventListener('stableviewportchange', refreshStableViewport); });
}
