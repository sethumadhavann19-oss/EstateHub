import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bath, BedDouble, MapPin, Ruler } from 'lucide-react';
import SmartImage from './SmartImage.jsx';
import FavoriteButton from './FavoriteButton.jsx';
import { priceLabel } from '../utils/format.js';

export default function PropertyCard({ property: p }) {
  return (
    <motion.article className="card" whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }}>
      <div className="card-media">
        <Link to={`/properties/${p.id}`} tabIndex={-1} aria-hidden="true">
          <SmartImage src={p.images[0].replace('w=1200', 'w=700')} alt="" />
        </Link>
        <div className="badges">
          <span className={`badge badge-${p.category.toLowerCase()}`}>
            {p.category === 'Commercial' ? `Commercial ${p.deal}` : `For ${p.deal}`}
          </span>
          <span className="badge badge-light">{p.type}</span>
        </div>
        <FavoriteButton property={p} className="card-favorite" />
      </div>
      <div className="card-body">
        <p className="price">{priceLabel(p)}</p>
        <h3><Link to={`/properties/${p.id}`}>{p.title}</Link></h3>
        <p className="muted with-icon"><MapPin size={15} /> {p.area}, {p.city}</p>
        <ul className="specs">
          <li><BedDouble size={16} /> {p.bhk ? `${p.bhk} BHK` : 'BHK: N/A'}</li>
          <li><Bath size={16} /> {p.baths} Bath</li>
          <li><Ruler size={16} /> {p.sqft.toLocaleString('en-IN')} sq.ft</li>
        </ul>
        <Link to={`/properties/${p.id}`} className="btn btn-outline btn-block">View Details</Link>
      </div>
    </motion.article>
  );
}
