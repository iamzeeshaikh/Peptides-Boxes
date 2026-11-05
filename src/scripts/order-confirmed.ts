/** Shows the order number and the chosen payment method from the query string, then clears the cart. */
const payEl = document.getElementById('pay-cfg');
const pay = JSON.parse(payEl?.textContent || '{}') as Record<string, string>;
const params = new URLSearchParams(window.location.search);
const ref = params.get('ref');
const method = params.get('pay');
if (ref && /^[A-Z0-9-]{6,32}$/.test(ref)) {
  const holder = document.querySelector<HTMLElement>('[data-ref]');
  const value = holder?.querySelector<HTMLElement>('[data-ref-value]');
  if (holder && value) {
    value.textContent = ref;
    holder.hidden = false;
  }
}
if (method && pay[method]) {
  const target = document.querySelector<HTMLElement>('[data-pay]');
  if (target) target.textContent = pay[method]!;
}
try {
  localStorage.removeItem(payEl?.dataset.key || 'pep-order');
} catch {
  /* ignore */
}
export {};
