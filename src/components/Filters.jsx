import { useEffect, useRef, useState } from 'react';
import SearchInput from './SearchInput.jsx';
import { PROPERTY_TYPES } from '../data/properties.js';
import { validateBudget } from '../utils/search.js';
import { formatINR } from '../utils/format.js';

export default function Filters({ filters, setFilters, clearFilters }) {
  // Budget is drafted locally and only applied when the range is valid.
  const [budget, setBudget] = useState({ min: filters.min, max: filters.max });
  useEffect(() => setBudget({ min: filters.min, max: filters.max }), [filters.min, filters.max]);
  const error = validateBudget(budget.min, budget.max);

  // The search box owns its text so typing never waits on the URL update.
  const [query, setQuery] = useState(filters.q);
  const written = useRef(filters.q);
  useEffect(() => {
    if (filters.q !== written.current) {
      written.current = filters.q;
      setQuery(filters.q);
    }
  }, [filters.q]);

  // Write to the URL once typing pauses, so older values never overwrite newer text.
  useEffect(() => {
    if (query === written.current) return undefined;
    const timer = setTimeout(() => {
      written.current = query;
      setFilters({ q: query });
    }, 250);
    return () => clearTimeout(timer);
  }, [query, setFilters]);

  const applyBudget = (e) => {
    e.preventDefault();
    if (!error) setFilters(budget);
  };

  const clear = () => {
    setBudget({ min: '', max: '' });
    setQuery('');
    written.current = '';
    clearFilters();
  };

  const budgetField = (key, text) => (
    <label>
      {text}
      <input
        type="number"
        min="0"
        inputMode="numeric"
        placeholder="Any"
        value={budget[key]}
        aria-invalid={Boolean(error)}
        onChange={(e) => setBudget({ ...budget, [key]: e.target.value })}
      />
      <small className="muted">{budget[key] > 0 ? formatINR(Number(budget[key])) : ' '}</small>
    </label>
  );

  return (
    <div className="filters">
      <div className="field">
        <span className="field-label">Search</span>
        <SearchInput value={query} onChange={setQuery} />
      </div>

      <div className="field">
        <span className="field-label">Looking to</span>
        <div className="chips">
          {['', 'Buy', 'Rent', 'Commercial'].map((c) => (
            <button type="button" key={c || 'All'} aria-pressed={filters.category === c} onClick={() => setFilters({ category: c })}>
              {c || 'All'}
            </button>
          ))}
        </div>
      </div>

      <div className="field">
        <span className="field-label">BHK</span>
        <div className="chips">
          {['', '1', '2', '3', '4', '5'].map((b) => (
            <button type="button" key={b || 'Any'} aria-pressed={filters.bhk === b} onClick={() => setFilters({ bhk: b })}>
              {b === '' ? 'Any' : b === '5' ? '5+' : b}
            </button>
          ))}
        </div>
      </div>

      <label className="field">
        <span className="field-label">Property type</span>
        <select value={filters.type} onChange={(e) => setFilters({ type: e.target.value })}>
          <option value="">All types</option>
          {PROPERTY_TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>

      <form className="field" onSubmit={applyBudget} noValidate>
        <span className="field-label">Budget in ₹ (monthly for rent and lease)</span>
        <div className="budget">
          {budgetField('min', 'Minimum')}
          {budgetField('max', 'Maximum')}
        </div>
        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit" className="btn btn-navy btn-block" disabled={Boolean(error)}>Apply budget</button>
      </form>

      <button type="button" className="btn btn-outline btn-block" onClick={clear}>Clear filters</button>
    </div>
  );
}
