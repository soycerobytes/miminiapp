const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initCatalogue() {
  // The build marks the newest app; the badge expires here without a deploy.
  for (const card of document.querySelectorAll<HTMLElement>('[data-new-until]'))
    if (Date.now() >= Date.parse(card.dataset.newUntil!))
      delete card.dataset.newUntil;

  const list = document.querySelector<HTMLElement>('[data-catalogue-list]');
  if (list && !reduced() && 'IntersectionObserver' in window) {
    list.dataset.catalogueMotion = 'waiting';
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        list.dataset.catalogueMotion = 'entered';
        observer.disconnect();
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    observer.observe(list);
  }

  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  for (const link of document.querySelectorAll<HTMLElement>(
    '.catalogue-card .card-link',
  )) {
    const place = (event: PointerEvent) => {
      const box = link.getBoundingClientRect();
      link.style.setProperty('--spot-x', `${event.clientX - box.left}px`);
      link.style.setProperty('--spot-y', `${event.clientY - box.top}px`);
    };
    link.addEventListener('pointerdown', place);
    if (fine) link.addEventListener('pointermove', place);
  }
}

const home = /^\/(?:es|en)\/?$/u;
const app = /^\/(?:es|en)\/apps\/[^/]+\/?$/u;

interface Transition {
  readonly ready: Promise<void>;
  readonly finished: Promise<void>;
  readonly updateCallbackDone: Promise<void>;
  skipTransition(): void;
}

interface SwapEvent extends Event {
  readonly viewTransition: Transition | null;
  readonly activation: { readonly entry: { readonly url: string } } | null;
}

/** A skipped transition rejects its promises; that is expected. */
function settle(transition: Transition | null) {
  if (!transition) return;
  for (const promise of [
    transition.ready,
    transition.finished,
    transition.updateCallbackDone,
  ])
    promise?.catch(() => undefined);
}

/** Keep the icon's journey for catalogue ↔ miniapp only; skip the rest. */
export function limitViewTransitions() {
  window.addEventListener('pageswap', (event) => {
    const { viewTransition, activation } = event as SwapEvent;
    if (!viewTransition) return;
    settle(viewTransition);
    const from = location.pathname;
    const to = activation ? new URL(activation.entry.url).pathname : '';
    const journey =
      (home.test(from) && app.test(to)) || (app.test(from) && home.test(to));
    if (!journey) viewTransition.skipTransition();
  });
}
