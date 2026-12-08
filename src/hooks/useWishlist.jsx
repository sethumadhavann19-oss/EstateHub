import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { getProperty } from '../data/properties.js';
import { useToast } from './useToast.jsx';

const KEY = 'estatehub.wishlist';
const WishlistContext = createContext(null);

// Storage can be blocked or hold bad data, so always read defensively.
function readStored() {
  try {
    const value = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(value) ? [...new Set(value)].filter((id) => getProperty(id)) : [];
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(readStored);
  const showToast = useToast();

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(ids));
    } catch {
      /* private mode: keep working in memory */
    }
  }, [ids]);

  useEffect(() => {
    const sync = (e) => e.key === KEY && setIds(readStored());
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const toggle = useCallback((property) => {
    const saved = ids.includes(property.id);
    setIds(saved ? ids.filter((id) => id !== property.id) : [...ids, property.id]);
    showToast(`${property.title} ${saved ? 'removed from' : 'added to'} your wishlist`, saved ? 'info' : 'success');
  }, [ids, showToast]);

  const clear = useCallback(() => {
    setIds([]);
    showToast('Wishlist cleared', 'info');
  }, [showToast]);

  return (
    <WishlistContext.Provider value={{ ids, toggle, clear, has: (id) => ids.includes(id) }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
