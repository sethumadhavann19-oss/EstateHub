import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, X } from 'lucide-react';
import Logo from './Logo.jsx';
import { useWishlist } from '../hooks/useWishlist.jsx';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/properties?category=Buy', label: 'Buy' },
  { to: '/properties?category=Rent', label: 'Rent' },
  { to: '/properties?category=Commercial', label: 'Commercial' },
  { to: '/properties', label: 'All Properties' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname, search } = useLocation();
  const { ids } = useWishlist();
  const category = new URLSearchParams(search).get('category');

  const isActive = (to) => {
    const [path, query] = to.split('?');
    if (path !== pathname) return false;
    return (new URLSearchParams(query).get('category') ?? null) === (path === '/properties' ? category : null);
  };

  useEffect(() => setOpen(false), [pathname, search]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const links = LINKS.map(({ to, label }) => (
    <Link key={label} to={to} className={isActive(to) ? 'active' : ''} aria-current={isActive(to) ? 'page' : undefined} onClick={() => setOpen(false)}>
      {label}
    </Link>
  ));

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Logo />
        <nav className="nav-links" aria-label="Main">{links}</nav>
        <div className="nav-actions">
          <Link to="/wishlist" className="wishlist-link" aria-label={`Wishlist, ${ids.length} saved`}>
            <Heart size={19} />
            <span className="wishlist-text">Wishlist</span>
            {ids.length > 0 && <span className="count">{ids.length}</span>}
          </Link>
          <button type="button" className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-menu"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <div className="container">
              {links}
              <Link to="/wishlist" className={pathname === '/wishlist' ? 'active' : ''}>Wishlist ({ids.length})</Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
