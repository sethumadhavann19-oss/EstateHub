import { AnimatePresence, motion } from 'framer-motion';
import PropertyCard from './PropertyCard.jsx';

export function SkeletonGrid({ count = 6 }) {
  return (
    <div className="grid" aria-busy="true" aria-label="Loading properties">
      {Array.from({ length: count }, (_, i) => (
        <div className="card skeleton-card" key={i}>
          <div className="skeleton sk-media" />
          <div className="card-body">
            <div className="skeleton sk-line short" />
            <div className="skeleton sk-line" />
            <div className="skeleton sk-line" />
            <div className="skeleton sk-button" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function PropertyGrid({ items }) {
  return (
    <div className="grid">
      <AnimatePresence mode="popLayout">
        {items.map((p) => (
          <motion.div
            key={p.id}
            layout
            className="grid-item"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
          >
            <PropertyCard property={p} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
