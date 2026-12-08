import { useState } from 'react';
import { SearchX, SlidersHorizontal } from 'lucide-react';
import Filters from '../components/Filters.jsx';
import PropertyGrid, { SkeletonGrid } from '../components/PropertyGrid.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { useFilters } from '../hooks/useFilters.js';
import { useDocumentTitle, useSimulatedLoading } from '../hooks/usePage.js';
import { filterProperties } from '../utils/search.js';

const TITLES = { Buy: 'Properties for sale', Rent: 'Homes for rent', Commercial: 'Commercial spaces' };

export default function Listings() {
  const { filters, setFilters, clearFilters } = useFilters();
  const [panelOpen, setPanelOpen] = useState(false);
  const title = TITLES[filters.category] ?? 'All properties';
  useDocumentTitle(title);
  // Skeletons show on first visit and on category change, not on each keystroke.
  const loading = useSimulatedLoading(filters.category || 'all');
  const results = filterProperties(filters);

  return (
    <div className="container page">
      <h1>{title}</h1>
      <p className="muted">Sample listings for demonstration. Prices and availability are not real.</p>

      <div className="listing-layout">
        <aside className={`sidebar ${panelOpen ? 'is-open' : ''}`} id="filter-panel">
          <Filters filters={filters} setFilters={setFilters} clearFilters={clearFilters} />
        </aside>

        <section aria-label="Results">
          <div className="toolbar">
            <button type="button" className="btn btn-outline filter-toggle" aria-expanded={panelOpen} aria-controls="filter-panel" onClick={() => setPanelOpen(!panelOpen)}>
              <SlidersHorizontal size={16} /> {panelOpen ? 'Hide filters' : 'Filters'}
            </button>
            <p aria-live="polite"><strong>{results.length}</strong> {results.length === 1 ? 'property' : 'properties'} found</p>
            <label className="sort">
              Sort by
              <select value={filters.sort} onChange={(e) => setFilters({ sort: e.target.value })}>
                <option value="featured">Featured</option>
                <option value="newest">Newest first</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="area-desc">Largest area</option>
              </select>
            </label>
          </div>

          {loading && <SkeletonGrid />}
          {!loading && results.length > 0 && <PropertyGrid items={results} />}
          {!loading && results.length === 0 && (
            <EmptyState
              icon={SearchX}
              title="No matching properties"
              action={<button type="button" className="btn btn-gold" onClick={clearFilters}>Clear filters</button>}
            >
              Try a wider budget, a different city or fewer filters.
            </EmptyState>
          )}
        </section>
      </div>
    </div>
  );
}
