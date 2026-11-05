/**
 * Checkout: order lines from localStorage (plus ?add=&qty= from a product-page
 * order box), live totals, the cash-on-delivery rule, and a POST to /api/order/.
 * The server re-prices every line; the totals here are a preview only. Page
 * config comes from the #checkout-cfg JSON block (no inline script under the CSP).
 */
type Line = { slug: string; qty: number };
type Config = {
  catalog: Record<string, { name: string; unit: number }>;
  pack: number;
  max: number;
  cod: string[];
  key: string;
  all: string;
  phone: string;
  qtyWord: string;
};
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const cfgEl = document.getElementById('checkout-cfg');
const form = document.getElementById('checkout-form') as HTMLFormElement | null;
if (cfgEl && form) {
  const C = JSON.parse(cfgEl.textContent || '{}') as Config;
  const KEY = C.key;
  const LOADED = Date.now();
  const pack = Number(C.pack) || 100;
  const max = Number(C.max) || 5000;
  const word = C.qtyWord || 'units';
  const linesEl = form.querySelector<HTMLElement>('[data-lines]')!;
  const grandEl = form.querySelector<HTMLElement>('[data-grand]')!;
  const countEl = form.querySelector<HTMLElement>('[data-order-count]');
  const statusEl = form.querySelector<HTMLElement>('[data-status]');
  const button = form.querySelector<HTMLButtonElement>('[data-place]')!;

  const money = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const esc = (s: string) =>
    s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] as string);
  const snap = (raw: unknown) => {
    const n = Math.round(Number(raw));
    if (!Number.isFinite(n) || n <= 0) return 0;
    return Math.min(max, Math.max(pack, Math.round(n / pack) * pack));
  };

  let cart: Line[] = [];
  try {
    cart = JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch {
    cart = [];
  }
  if (!Array.isArray(cart)) cart = [];
  const params = new URLSearchParams(window.location.search);
  const add = params.get('add');
  if (add && C.catalog[add]) {
    const qty = snap(params.get('qty')) || pack;
    const hit = cart.find((line) => line && line.slug === add);
    if (hit) hit.qty = qty;
    else cart.push({ slug: add, qty });
  }
  if (add || params.get('error')) {
    try {
      history.replaceState(null, '', '/checkout/');
    } catch {
      /* ignore */
    }
  }
  cart = cart.filter((line) => line && C.catalog[line.slug]).map((line) => ({ slug: line.slug, qty: snap(line.qty) || pack }));
  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(cart));
    } catch {
      /* ignore */
    }
  };
  save();

  const options = (selected: number) => {
    let html = '';
    for (let n = pack; n <= max; n += pack) {
      html += `<option value="${n}"${n === selected ? ' selected' : ''}>${n.toLocaleString('en-US')} ${word}</option>`;
    }
    return html;
  };
  const render = () => {
    if (!cart.length) {
      linesEl.innerHTML = `<tr><td colspan="2" class="co__empty">Your order is empty. <a href="${C.all}">Choose a product</a> to add it here.</td></tr>`;
      grandEl.textContent = money(0);
      if (countEl) countEl.textContent = `0 ${word}`;
      button.disabled = true;
      return;
    }
    let total = 0;
    let units = 0;
    linesEl.innerHTML = cart
      .map((line, i) => {
        const item = C.catalog[line.slug]!;
        const sum = Math.round(line.qty * item.unit * 100) / 100;
        total += sum;
        units += line.qty;
        return (
          `<tr><td><a href="/${esc(line.slug)}/">${esc(item.name)}</a><span class="co__unit">${money(item.unit)} per unit</span>` +
          `<span class="co__ctl"><select data-i="${i}" aria-label="Quantity for ${esc(item.name)}">${options(line.qty)}</select>` +
          `<button type="button" class="co__rm" data-rm="${i}" aria-label="Remove ${esc(item.name)}">Remove</button></span></td>` +
          `<td class="r">${money(sum)}</td></tr>`
        );
      })
      .join('');
    grandEl.textContent = money(total);
    if (countEl) countEl.textContent = `${units.toLocaleString('en-US')} ${word}`;
    button.disabled = false;
  };
  linesEl.addEventListener('change', (event) => {
    const target = event.target as HTMLSelectElement;
    const i = target.getAttribute('data-i');
    if (i === null) return;
    cart[+i]!.qty = snap(target.value) || pack;
    save();
    render();
  });
  linesEl.addEventListener('click', (event) => {
    const target = (event.target as HTMLElement).closest('[data-rm]');
    if (!target) return;
    cart.splice(+target.getAttribute('data-rm')!, 1);
    save();
    render();
  });
  render();

  /* Cash on delivery only where the site offers it. */
  const countryEl = form.querySelector<HTMLSelectElement>('#co-country');
  const codIn = form.querySelector<HTMLInputElement>('input[name="payment"][value="cod"]');
  const codRule = () => {
    if (!countryEl || !codIn) return;
    const ok = (C.cod || []).includes(countryEl.value);
    const box = codIn.closest('label');
    codIn.disabled = !ok;
    if (box) {
      if (ok) box.removeAttribute('data-off');
      else box.setAttribute('data-off', '');
    }
    if (!ok && codIn.checked) {
      const paypal = form.querySelector<HTMLInputElement>('input[name="payment"][value="paypal"]');
      if (paypal) paypal.checked = true;
    }
  };
  if (countryEl) {
    countryEl.addEventListener('change', codRule);
    codRule();
  }

  const status = (state: string | null, text?: string) => {
    if (!statusEl) return;
    statusEl.className = `co__msg${state ? ` co__msg--${state}` : ''}`;
    statusEl.textContent = text || '';
    statusEl.hidden = !text;
  };
  const fieldErr = (input: HTMLInputElement | HTMLSelectElement, text: string) => {
    const holder = input.closest('label') || input.parentElement!;
    let el = holder.querySelector<HTMLElement>('.co__ferr');
    if (!el) {
      el = document.createElement('small');
      el.className = 'co__ferr';
      el.id = `co-err-${input.name}`;
      holder.appendChild(el);
      input.setAttribute('aria-describedby', el.id);
      input.addEventListener('input', () => {
        el!.textContent = '';
        input.removeAttribute('aria-invalid');
      });
    }
    el.textContent = text;
    if (text) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  };
  const error = params.get('error');
  if (error) status('err', error);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    status(null);
    if (form.getAttribute('aria-busy') === 'true') return;
    if (!cart.length) {
      status('err', 'Your order is empty. Choose a product first.');
      return;
    }
    const bad: HTMLElement[] = [];
    for (const field of form.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[required]')) {
      const value = String(field.value || '').trim();
      const ok = Boolean(value) && (field.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value));
      const label = field.closest('label')?.querySelector('span');
      if (!ok) {
        fieldErr(
          field,
          field.type === 'email' && value
            ? 'Enter an email address like name@example.com.'
            : `Enter your ${label ? label.textContent!.toLowerCase() : 'details'}.`,
        );
        bad.push(field);
      } else fieldErr(field, '');
    }
    if (bad.length) {
      status('err', 'Please fill in the highlighted fields.');
      bad[0]!.focus();
      return;
    }

    const data = new FormData(form);
    data.set('items', JSON.stringify(cart));
    data.set('submitted_at', String(LOADED));
    data.set('source_url', window.location.href);
    const total = cart.reduce((sum, line) => sum + line.qty * (C.catalog[line.slug]?.unit || 0), 0);
    const label = button.textContent || 'Place order';
    button.disabled = true;
    button.textContent = 'Placing your order…';
    form.setAttribute('aria-busy', 'true');
    status('sending', 'Placing your order…');
    window.gtag?.('event', 'begin_checkout', { currency: 'USD', value: Math.round(total * 100) / 100 });

    fetch('/api/order/', { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      .then((response) => response.json().catch(() => ({ ok: false, error: 'We could not place the order just now' })))
      .then((result: { ok?: boolean; error?: string; ref?: string; total?: number; payment?: string }) => {
        if (!result || !result.ok) throw new Error((result && result.error) || 'We could not place the order just now');
        window.gtag?.('event', 'purchase', { transaction_id: result.ref, currency: 'USD', value: result.total });
        try {
          localStorage.removeItem(KEY);
        } catch {
          /* ignore */
        }
        window.location.assign(`/order-confirmed/?ref=${encodeURIComponent(result.ref || '')}&pay=${encodeURIComponent(result.payment || 'paypal')}`);
      })
      .catch((err: Error) => {
        status('err', `${(err.message || 'We could not place the order just now').replace(/\.$/, '')}. Please try again, or call ${C.phone}.`);
        button.disabled = false;
        button.textContent = label;
        form.removeAttribute('aria-busy');
      });
  });
}

export {};
