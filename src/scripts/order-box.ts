/**
 * Product-page order box: "Add to order" keeps the line in localStorage and
 * opens /checkout/. Without JavaScript the form submits as a GET to
 * /checkout/?add=<slug>&qty=<n>, which the checkout reads the same way.
 */
type Line = { slug: string; qty: number };
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function readCart(key: string): Line[] {
  try {
    const cart = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(cart) ? cart : [];
  } catch {
    return [];
  }
}

for (const form of document.querySelectorAll<HTMLFormElement>('form[data-order-box]')) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const key = form.dataset.key || 'order';
    const slug = form.dataset.slug || '';
    const unit = Number(form.dataset.unit) || 0;
    const select = form.querySelector<HTMLSelectElement>('[data-order-qty]');
    const qty = parseInt(select?.value || '', 10) || 100;
    const cart = readCart(key).filter((line) => line && line.slug);
    const existing = cart.find((line) => line.slug === slug);
    if (existing) existing.qty = qty;
    else cart.push({ slug, qty });
    try {
      localStorage.setItem(key, JSON.stringify(cart));
    } catch {
      /* private mode: the URL carries the line */
    }
    const button = form.querySelector<HTMLButtonElement>('[data-order-add]');
    if (button) {
      button.setAttribute('aria-disabled', 'true');
      button.textContent = 'Added, opening checkout…';
    }
    window.gtag?.('event', 'add_to_cart', {
      currency: 'USD',
      value: Math.round(qty * unit * 100) / 100,
      items: [{ item_id: slug, quantity: qty, price: unit }],
    });
    window.location.href = `/checkout/?add=${encodeURIComponent(slug)}&qty=${qty}`;
  });
}

export {};
