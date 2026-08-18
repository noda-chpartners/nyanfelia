import Lenis from 'lenis';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reducedMotion) {
  const lenis = new Lenis({
    duration: 1.05,
    smoothWheel: true,
    wheelMultiplier: 0.9,
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  gsap.from('[data-hero-copy]', {
    opacity: 0,
    x: -36,
    duration: 1.1,
    ease: 'power3.out',
  });

  gsap.from('[data-hero-visual]', {
    opacity: 0,
    scale: 0.9,
    y: 40,
    duration: 1.3,
    ease: 'back.out(1.35)',
    delay: 0.12,
  });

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
