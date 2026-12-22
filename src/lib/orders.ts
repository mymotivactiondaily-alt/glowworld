// Mise en forme des commandes, partagée entre la page admin et l'export CSV du serveur.
import { PRODUCTS } from '../constants.js';
import type { Order } from '../types.js';

type OrderItem = Order['items'][number];

// Le webhook n'enregistre que {id, qty, price} : le nom vient du catalogue.
// Les anciennes commandes peuvent porter leur propre nom (texte ou {fr, en, es}).
export function orderItemName(item: OrderItem): string {
  const product = PRODUCTS.find((p) => p.id === item.id);
  if (product) return product.name.fr;
  const { name } = item;
  const stored = typeof name === 'string' ? name : name?.fr || name?.en || name?.es;
  return stored || item.id || 'Produit inconnu';
}

export function formatItems(items: OrderItem[] | undefined, separator: string): string {
  if (!Array.isArray(items)) return '';
  return items.map((item) => `${orderItemName(item)} (x${item.qty})`).join(separator);
}

// Timestamp Firestore côté serveur (toDate) ou une fois passé en JSON ({_seconds}).
export function orderDate(createdAt: any): Date | null {
  if (!createdAt) return null;
  if (typeof createdAt.toDate === 'function') return createdAt.toDate();
  const seconds = createdAt._seconds ?? createdAt.seconds;
  const date = new Date(typeof seconds === 'number' ? seconds * 1000 : createdAt);
  return Number.isNaN(date.getTime()) ? null : date;
}

// Une valeur commençant par = + - @, tabulation ou retour chariot serait lue
// comme une formule par un tableur : l'apostrophe la garde en texte.
function csvCell(value: unknown): string {
  const text = String(value);
  const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function buildOrdersCsv(orders: any[]): string {
  const headers = ['Order ID', 'Email', 'Amount', 'Currency', 'Status', 'Items', 'Shipping Name', 'Address', 'City', 'Postal Code', 'Country', 'Date'];
  const rows = orders.map((order) => [
    order.orderId || '',
    order.email || '',
    order.amount || 0,
    order.currency || 'eur',
    order.status || 'paid',
    formatItems(order.items, '; '),
    order.shipping?.name || '',
    order.shipping?.address?.line1 || '',
    order.shipping?.address?.city || '',
    order.shipping?.address?.postal_code || '',
    order.shipping?.address?.country || '',
    orderDate(order.createdAt)?.toISOString() ?? '',
  ].map(csvCell).join(','));
  return [headers.join(','), ...rows].join('\n');
}
