import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2 } from 'lucide-react';
import PropertyGrid from '../components/PropertyGrid.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Modal from '../components/Modal.jsx';
import { useWishlist } from '../hooks/useWishlist.jsx';
import { getProperty } from '../data/properties.js';
import { useDocumentTitle } from '../hooks/usePage.js';

export default function Wishlist() {
  useDocumentTitle('Your wishlist');
  const { ids, clear } = useWishlist();
  const [confirming, setConfirming] = useState(false);
  const saved = ids.map(getProperty);

  return (
    <div className="container page">
      <div className="section-head">
        <div>
          <h1>Your wishlist</h1>
          <p className="muted">{saved.length} saved in this browser</p>
        </div>
        {saved.length > 0 && (
          <button type="button" className="btn btn-outline" onClick={() => setConfirming(true)}><Trash2 size={16} /> Clear all</button>
        )}
      </div>

      {saved.length > 0 ? (
        <PropertyGrid items={saved} />
      ) : (
        <EmptyState icon={Heart} title="Your wishlist is empty" action={<Link to="/properties" className="btn btn-gold">Explore properties</Link>}>
          Tap the heart on any property to save it here.
        </EmptyState>
      )}

      {confirming && (
        <Modal title="Clear wishlist?" onClose={() => setConfirming(false)}>
          <p>This removes all {saved.length} saved properties.</p>
          <div className="modal-actions">
            <button type="button" className="btn btn-outline" onClick={() => setConfirming(false)}>Keep them</button>
            <button type="button" className="btn btn-navy" onClick={() => { clear(); setConfirming(false); }}>Yes, clear</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
