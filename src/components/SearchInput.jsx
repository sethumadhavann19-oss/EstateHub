import { useId, useState } from 'react';
import { Search } from 'lucide-react';
import { getSuggestions } from '../utils/search.js';

// Accessible combobox: arrow keys, Enter and Escape are supported.
export default function SearchInput({ value, onChange, onSelect, placeholder = 'City, area or property name' }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const listId = useId();
  const suggestions = getSuggestions(value);
  const show = open && suggestions.length > 0;

  const choose = (label) => {
    onChange(label);
    onSelect?.(label);
    setOpen(false);
    setActive(-1);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape') return setOpen(false);
    if (!show) return undefined;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const step = e.key === 'ArrowDown' ? 1 : -1;
      setActive((i) => (i < 0 && step < 0 ? suggestions.length - 1 : (i + step + suggestions.length) % suggestions.length));
    } else if (e.key === 'Enter' && suggestions[active]) {
      e.preventDefault();
      choose(suggestions[active].label);
    }
    return undefined;
  };

  return (
    <div className="search-input">
      <Search size={18} aria-hidden="true" />
      <input
        type="text"
        role="combobox"
        aria-label="Search by city, area or property name"
        aria-expanded={show}
        aria-controls={listId}
        aria-autocomplete="list"
        autoComplete="off"
        value={value}
        placeholder={placeholder}
        onChange={(e) => { onChange(e.target.value); setOpen(true); setActive(-1); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
      />
      {show && (
        <ul className="suggestions" id={listId} role="listbox">
          {suggestions.map((s, i) => (
            <li
              key={`${s.kind}-${s.label}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => { e.preventDefault(); choose(s.label); }}
            >
              <span>{s.label}</span><small>{s.kind}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
