import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useWishlist } from '../hooks/useWishlist.jsx';

export default function FavoriteButton({ property, className = '' }) {
  const { has, toggle } = useWishlist();
  const saved = has(property.id);
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.8 }}
      className={`favorite ${saved ? 'is-saved' : ''} ${className}`}
      onClick={() => toggle(property)}
      aria-pressed={saved}
      aria-label={`${saved ? 'Remove' : 'Save'} ${property.title} ${saved ? 'from' : 'to'} wishlist`}
    >
      <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
    </motion.button>
  );
}
