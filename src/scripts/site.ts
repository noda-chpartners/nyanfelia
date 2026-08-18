import Lenis from 'lenis';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const header = document.querySelector<HTMLElement>('[data-header]');

// ローダー表示中は導入アニメーションとスクロールを保留する
const whenReady = (callback: () => void) => {
  if (!root.classList.contains('is-loading')) {
    callback();
    return;
  }
  window.addEventListener('nyanfelia:loaded', () => callback(), { once: true });
};

const headerOffset = () => -(header?.offsetHeight ?? 0);

const findTarget = (hash: string) => {
  if (hash.length < 2) return null;
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    return document.getElementById(hash.slice(1));
  }
};

let lenis: Lenis | null = null;

if (!reducedMotion) {
  lenis = new Lenis({
    duration: 1.05,
    smoothWheel: true,
    wheelMultiplier: 0.9,
  });

  const instance = lenis;
  instance.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => instance.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  if (root.classList.contains('is-loading')) instance.stop();
  whenReady(() => instance.start());
}

const scrollToTarget = (target: HTMLElement) => {
  if (lenis) {
    lenis.scrollTo(target, {
      offset: headerOffset(),
      duration: 1.2,
      easing: (t) => 1 - Math.pow(1 - t, 3),
    });
    return;
  }

  const top = target.getBoundingClientRect().top + window.scrollY + headerOffset();
  window.scrollTo({ top: Math.max(0, top), behavior: reducedMotion ? 'auto' : 'smooth' });
};

document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (!(event.target instanceof Element)) return;

  const link = event.target.closest<HTMLAnchorElement>('a[href]');
  if (!link || link.target === '_blank' || link.hasAttribute('download')) return;

  const url = new URL(link.href, window.location.href);
  if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;

  const target = findTarget(url.hash);
  if (!target) return;

  event.preventDefault();
  scrollToTarget(target);
  window.history.replaceState(null, '', url.hash);
});

// 固定ヘッダー分を考慮して、ハッシュ付きURLで開いた場合の位置を補正する
whenReady(() => {
  ScrollTrigger.refresh();

  const target = findTarget(window.location.hash);
  if (!target) return;

  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY + headerOffset());
  if (lenis) lenis.scrollTo(top, { immediate: true });
  else window.scrollTo({ top, behavior: 'auto' });
});

if (!reducedMotion) {
  const intro = gsap.timeline({ paused: true });

  intro
    .from('[data-hero-copy]', {
      opacity: 0,
      x: -36,
      duration: 1.1,
      ease: 'power3.out',
    })
    .from(
      '[data-hero-visual]',
      {
        opacity: 0,
        scale: 0.9,
        y: 40,
        duration: 1.3,
        ease: 'back.out(1.35)',
      },
      0.12,
    );

  whenReady(() => intro.play());

  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
    gsap.from(element, {
      opacity: 0,
      y: 38,
      duration: 0.85,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 86%',
        once: true,
      },
    });
  });

  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((element) => {
    const speed = Number(element.dataset.parallax ?? 0.05);
    gsap.to(element, {
      yPercent: speed * -100,
      ease: 'none',
      scrollTrigger: {
        trigger: element.parentElement ?? element,
        scrub: true,
        start: 'top bottom',
        end: 'bottom top',
      },
    });
  });
}
