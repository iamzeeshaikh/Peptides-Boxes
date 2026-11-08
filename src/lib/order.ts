/**
 * One set of selling facts for every surface that takes an order: the product-page
 * order box, /checkout/, /order-confirmed/ and /api/order/, which re-prices every
 * line from here and never trusts the browser.
 *
 * Every figure is one the site already states (2026-11-05): the starting-from unit
 * price per category is the Product Offer price in src/lib/schema.ts (vial-size and
 * box-style cartons $0.45, kits $0.85, inserts $0.20, labels $0.05), sold online in
 * a minimum order (MOQ) of 100 units, up to 5,000 per product. Delivery is to business and residential
 * addresses across the United States (shipping policy); lead time is quoted per job
 * and confirmed with the proof, so no production or transit days are promised here.
 * Payment is a PayPal invoice or a bank transfer invoice sent after the digital
 * proof is approved, or cash on delivery for a US address. Problems with a
 * delivered order follow the refund and revision policy.
 */
import { startingPriceFor } from './schema';
import { products } from '../data/products';

export const CURRENCY = 'USD';
export const PACK_QTY = 100;
export const MIN_QTY = PACK_QTY;
export const MAX_QTY = PACK_QTY * 50; // 5,000
export const DEFAULT_QTY = 500;
export const ORDER_PREFIX = 'PEP';
export const CART_KEY = 'pep-order';
export const UNIT_WORD = 'unit';
export const QTY_WORD = 'units';
export const SHIP_COUNTRIES = [{ code: 'US', name: 'United States' }] as const;
export const COD_COUNTRIES = ['US'];

export const money = (n: number) =>
  `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const num = (n: number) => Number(n).toLocaleString('en-US');

/** Every quantity the order box and the checkout offer: 100, 200 … 5,000. */
export const QUANTITIES = Array.from({ length: MAX_QTY / PACK_QTY }, (_, i) => (i + 1) * PACK_QTY);

/** Snaps any number to a pack: a multiple of 100 between 100 and 5,000, or 0 if unusable. */
export const normalizeQty = (raw: unknown) => {
  const n = Math.round(Number(raw));
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.min(MAX_QTY, Math.max(MIN_QTY, Math.round(n / PACK_QTY) * PACK_QTY));
};

/** slug → { name, unit price } for every product, priced from its category's Offer price. */
export const CATALOG: Record<string, { name: string; unit: number }> = Object.fromEntries(
  products.map((p) => [p.slug, { name: p.name, unit: Number(startingPriceFor(p.category)) }]),
);
export const unitPriceFor = (slug: string) => CATALOG[slug]?.unit ?? 0;
export const lineTotal = (slug: string, qty: number) => Math.round(qty * unitPriceFor(slug) * 100) / 100;

export type PaymentMethod = { id: 'paypal' | 'bank' | 'cod'; name: string; detail: string };
export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'paypal',
    name: 'PayPal invoice',
    detail:
      'Once you approve your digital proof we email a PayPal invoice. Pay with your PayPal balance or by card through PayPal. Production starts when it is paid.',
  },
  {
    id: 'bank',
    name: 'Bank transfer',
    detail:
      'Once you approve your digital proof we email an invoice with our bank details. Production starts when the transfer arrives.',
  },
  {
    id: 'cod',
    name: 'Cash on delivery',
    detail: 'Nothing is paid up front. You pay the order total when the packaging is delivered to your US address.',
  },
];
export const PAYMENT_LINE =
  'Pay by PayPal invoice or bank transfer after you approve your digital proof, or choose cash on delivery.';
export const paymentById = (id: string) => PAYMENT_METHODS.find((m) => m.id === id) ?? PAYMENT_METHODS[0]!;

/** Order number PEP-YYMMDD-XXXX; the tail avoids look-alike characters. */
export function orderRef(): string {
  const now = new Date();
  const ymd = `${String(now.getUTCFullYear()).slice(2)}${String(now.getUTCMonth() + 1).padStart(2, '0')}${String(now.getUTCDate()).padStart(2, '0')}`;
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let tail = '';
  for (const b of crypto.getRandomValues(new Uint8Array(4))) tail += alphabet[b % alphabet.length];
  return `${ORDER_PREFIX}-${ymd}-${tail}`;
}
