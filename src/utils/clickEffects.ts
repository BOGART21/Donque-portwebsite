export type ClickEffectVariant =
  | 'shockwave'
  | 'bubbles'
  | 'gold-bubbles'
  | 'coral-pop'
  | 'aqua-ring';

/**
 * Spawns lightweight, GPU-accelerated underwater visual feedback at the click
 * coordinates (or element center for keyboard activations).
 * Respects `prefers-reduced-motion`.
 */
export function triggerClickEffect(
  event: { currentTarget: HTMLElement; clientX?: number; clientY?: number },
  variant: ClickEffectVariant = 'shockwave'
) {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  const x =
    typeof event.clientX === 'number' && event.clientX > 0
      ? event.clientX
      : rect.left + rect.width / 2;
  const y =
    typeof event.clientY === 'number' && event.clientY > 0
      ? event.clientY
      : rect.top + rect.height / 2;

  // Brief tactile class toggle on the clicked element itself
  target.classList.remove('is-clicked-fx');
  void target.offsetWidth;
  target.classList.add('is-clicked-fx');
  window.setTimeout(() => {
    target.classList.remove('is-clicked-fx');
  }, 520);

  const layer = getFxLayer();

  if (variant === 'shockwave' || variant === 'aqua-ring' || variant === 'coral-pop') {
    const ring = document.createElement('span');
    ring.className = `fx-ring fx-ring--${variant}`;
    ring.style.left = `${x}px`;
    ring.style.top = `${y}px`;
    layer.appendChild(ring);
    window.setTimeout(() => ring.remove(), 650);
  }

  if (variant === 'bubbles' || variant === 'gold-bubbles' || variant === 'shockwave') {
    const count = variant === 'shockwave' ? 5 : 7;
    for (let i = 0; i < count; i++) {
      const bubble = document.createElement('span');
      const size = 5 + ((i * 3) % 7);
      const driftX = (i - (count - 1) / 2) * 14 + (i % 2 === 0 ? 5 : -5);
      const riseY = -28 - (i % 3) * 16;
      bubble.className = `fx-bubble ${variant === 'gold-bubbles' ? 'fx-bubble--gold' : ''}`;
      bubble.style.width = `${size}px`;
      bubble.style.height = `${size}px`;
      bubble.style.left = `${x}px`;
      bubble.style.top = `${y}px`;
      bubble.style.setProperty('--fx-dx', `${driftX}px`);
      bubble.style.setProperty('--fx-dy', `${riseY}px`);
      bubble.style.animationDelay = `${i * 25}ms`;
      layer.appendChild(bubble);
      window.setTimeout(() => bubble.remove(), 820);
    }
  }
}

let cachedLayer: HTMLDivElement | null = null;

function getFxLayer(): HTMLDivElement {
  if (cachedLayer && document.body.contains(cachedLayer)) {
    return cachedLayer;
  }
  const el = document.createElement('div');
  el.className = 'fx-overlay-layer';
  el.setAttribute('aria-hidden', 'true');
  document.body.appendChild(el);
  cachedLayer = el;
  return el;
}
