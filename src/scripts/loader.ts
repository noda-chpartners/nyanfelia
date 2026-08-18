const MIN_VISIBLE = 1500;
const MAX_VISIBLE = 6000;
const TICK_INTERVAL = 60;

const root = document.documentElement;
const loader = document.querySelector<HTMLElement>('[data-loader]');
const bar = document.querySelector<HTMLElement>('[data-loader-bar]');
const counter = document.querySelector<HTMLElement>('[data-loader-count]');

const start = performance.now();
let displayed = 0;
let finished = false;

const setProgress = (value: number) => {
  const clamped = Math.max(0, Math.min(100, value));
  if (bar) bar.style.width = `${clamped}%`;
  if (counter) counter.textContent = String(Math.round(clamped)).padStart(2, '0');
};

// 遅延読み込み画像は表示領域に入るまで完了しないため進捗計算から除外する
const eagerImages = () => Array.from(document.images).filter((image) => image.loading !== 'lazy');

const tick = () => {
  const images = eagerImages();
  const loaded = images.filter((image) => image.complete).length;
  const assetRatio = images.length ? (loaded / images.length) * 100 : 100;
  const elapsedRatio = Math.min(70, ((performance.now() - start) / 2400) * 70);
  const target = Math.min(95, Math.max(assetRatio, elapsedRatio));

  displayed += (target - displayed) * 0.2;
  setProgress(displayed);
};

const timer = window.setInterval(tick, TICK_INTERVAL);

const finish = () => {
  if (finished) return;
  finished = true;

  window.clearInterval(timer);
  setProgress(100);

  window.setTimeout(
    () => {
      root.classList.remove('is-loading');
      root.classList.add('is-loaded');
      window.dispatchEvent(new CustomEvent('nyanfelia:loaded'));
      window.setTimeout(() => loader?.remove(), 1200);
    },
    Math.max(0, MIN_VISIBLE - (performance.now() - start)),
  );
};

if (!window.location.hash) window.scrollTo(0, 0);

const pending: Promise<unknown>[] = [];

if (document.readyState !== 'complete') {
  pending.push(new Promise((resolve) => window.addEventListener('load', resolve, { once: true })));
}

if (document.fonts) pending.push(document.fonts.ready);

void Promise.all(pending).then(finish);
window.setTimeout(finish, MAX_VISIBLE);
