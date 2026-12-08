const trim = (n) => Number(n.toFixed(2)).toString();

export function formatINR(value) {
  if (value >= 1e7) return `₹${trim(value / 1e7)} Cr`;
  if (value >= 1e5) return `₹${trim(value / 1e5)} L`;
  return `₹${value.toLocaleString('en-IN')}`;
}

export const isMonthly = (p) => p.deal !== 'Sale';
export const priceLabel = (p) => `${formatINR(p.price)}${isMonthly(p) ? ' /month' : ''}`;
