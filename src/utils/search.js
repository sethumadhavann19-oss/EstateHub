import { CITIES, CITY_ALIASES, properties } from '../data/properties.js';

export const DEFAULT_FILTERS = {
  q: '', category: '', bhk: '', min: '', max: '', type: '', sort: 'featured',
};

const haystack = (p) =>
  `${p.title} ${p.area} ${p.city} ${CITY_ALIASES[p.city] ?? ''}`.toLowerCase();

const SORTERS = {
  featured: (a, b) => Number(b.featured) - Number(a.featured) || b.added.localeCompare(a.added),
  newest: (a, b) => b.added.localeCompare(a.added),
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  'area-desc': (a, b) => b.sqft - a.sqft,
};

export function filterProperties(filters, list = properties) {
  // Every word must match, so "whitefield bangalore" works.
  const words = filters.q.toLowerCase().split(/[\s,]+/).filter(Boolean);
  const min = filters.min === '' ? 0 : Number(filters.min);
  const max = filters.max === '' ? Infinity : Number(filters.max);

  return list
    .filter((p) => {
      const text = haystack(p);
      if (!words.every((w) => text.includes(w))) return false;
      if (filters.category && p.category !== filters.category) return false;
      if (filters.type && p.type !== filters.type) return false;
      if (filters.bhk) {
        if (!p.bhk) return false;
        if (filters.bhk === '5' ? p.bhk < 5 : p.bhk !== Number(filters.bhk)) return false;
      }
      return p.price >= min && p.price <= max;
    })
    .sort(SORTERS[filters.sort] ?? SORTERS.featured);
}

export function getSuggestions(query, limit = 6) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const all = [
    ...CITIES.map((c) => ({ label: c, kind: 'City', match: `${c} ${CITY_ALIASES[c] ?? ''}` })),
    ...[...new Map(properties.map((p) => [p.area, p])).values()].map((p) => ({ label: p.area, kind: 'Area', match: `${p.area} ${p.city}` })),
    ...properties.map((p) => ({ label: p.title, kind: 'Property', match: p.title })),
  ];
  return all.filter((s) => s.match.toLowerCase().includes(q)).slice(0, limit);
}

export function validateBudget(min, max) {
  if ((min !== '' && Number(min) < 0) || (max !== '' && Number(max) < 0)) return 'Budget cannot be negative.';
  if (min !== '' && max !== '' && Number(min) > Number(max)) return 'Minimum budget is higher than maximum.';
  return '';
}
