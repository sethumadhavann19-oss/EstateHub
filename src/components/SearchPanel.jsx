import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import SearchInput from './SearchInput.jsx';
import { PROPERTY_TYPES, properties } from '../data/properties.js';

const TABS = ['Buy', 'Rent', 'Commercial'];
const BUDGETS = {
  Buy: [10000000, 20000000, 40000000, 80000000],
  Rent: [25000, 40000, 70000, 100000],
  Commercial: [200000, 300000, 30000000, 150000000],
};
const label = (n) => (n >= 1e7 ? `₹${n / 1e7} Cr` : n >= 1e5 ? `₹${n / 1e5} L` : `₹${n / 1000}K`);

export default function SearchPanel() {
  const navigate = useNavigate();
  const [category, setCategory] = useState('Buy');
  const [q, setQ] = useState('');
  const [type, setType] = useState('');
  const [max, setMax] = useState('');
  const types = PROPERTY_TYPES.filter((t) => properties.some((p) => p.category === category && p.type === t));

  const submit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(
      Object.entries({ category, q: q.trim(), type, max }).filter(([, v]) => v),
    );
    navigate(`/properties?${params}`);
  };

  return (
    <form className="search-panel" onSubmit={submit}>
      <div className="tabs" role="group" aria-label="Listing category">
        {TABS.map((tab) => (
          <button key={tab} type="button" aria-pressed={tab === category} onClick={() => { setCategory(tab); setType(''); setMax(''); }}>
            {tab === category && <motion.span layoutId="tab-pill" className="tab-pill" />}
            <span>{tab}</span>
          </button>
        ))}
      </div>
      <div className="search-row">
        <SearchInput value={q} onChange={setQ} />
        <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Property type">
          <option value="">Any property type</option>
          {types.map((t) => <option key={t}>{t}</option>)}
        </select>
        <select value={max} onChange={(e) => setMax(e.target.value)} aria-label="Maximum budget">
          <option value="">Any budget</option>
          {BUDGETS[category].map((n) => <option key={n} value={n}>Up to {label(n)}</option>)}
        </select>
        <button type="submit" className="btn btn-gold">Search</button>
      </div>
    </form>
  );
}
