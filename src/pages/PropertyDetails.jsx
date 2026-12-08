import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, ExternalLink, House, MapPin, Phone, Share2 } from 'lucide-react';
import Gallery from '../components/Gallery.jsx';
import Modal from '../components/Modal.jsx';
import EnquiryForm from '../components/EnquiryForm.jsx';
import FavoriteButton from '../components/FavoriteButton.jsx';
import PropertyGrid from '../components/PropertyGrid.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Reveal from '../components/Reveal.jsx';
import { getProperty, properties } from '../data/properties.js';
import { priceLabel, isMonthly } from '../utils/format.js';
import { useDocumentTitle } from '../hooks/usePage.js';
import { useToast } from '../hooks/useToast.jsx';

// Same category first, then same city and type.
function similarTo(p) {
  const score = (x) => (x.category === p.category ? 4 : 0) + (x.city === p.city ? 2 : 0) + (x.type === p.type ? 1 : 0);
  return properties.filter((x) => x.id !== p.id).sort((a, b) => score(b) - score(a)).slice(0, 3);
}

export default function PropertyDetails() {
  const { id } = useParams();
  const property = getProperty(id);
  const [contactOpen, setContactOpen] = useState(false);
  const showToast = useToast();
  useDocumentTitle(property?.title ?? 'Property not found');

  if (!property) {
    return (
      <div className="container page">
        <EmptyState icon={House} title="Property not found" action={<Link to="/properties" className="btn btn-gold">Browse properties</Link>}>
          This listing does not exist.
        </EmptyState>
      </div>
    );
  }

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Property link copied');
    } catch {
      showToast('Could not copy. Please copy the address bar link.', 'info');
    }
  };

  const specs = [
    ['Bedrooms', property.bhk ? `${property.bhk} BHK` : 'Not applicable'],
    ['Bathrooms', property.baths],
    ['Area', `${property.sqft.toLocaleString('en-IN')} sq.ft`],
    ['Type', property.type],
    ['Furnishing', property.furnishing],
    ['Status', property.status],
    [isMonthly(property) ? 'Rent per sq.ft' : 'Price per sq.ft', `₹${Math.round(property.price / property.sqft).toLocaleString('en-IN')}`],
    ['Listing ID', `EH-${String(property.id).padStart(4, '0')}`],
  ];
  const mapQuery = encodeURIComponent(`${property.area}, ${property.city}, India`);

  return (
    <div className="container page">
      <Link to={`/properties?category=${property.category}`} className="text-link"><ArrowLeft size={16} /> Back to listings</Link>

      <div className="detail-head">
        <div>
          <span className={`badge badge-${property.category.toLowerCase()}`}>{property.category} · {property.deal}</span>
          <h1>{property.title}</h1>
          <p className="muted with-icon"><MapPin size={16} /> {property.area}, {property.city}</p>
        </div>
        <p className="price price-large">{priceLabel(property)}</p>
      </div>

      <div className="detail-layout">
        <div className="detail-main">
          <Gallery images={property.images} title={property.title} />

          <section>
            <h2>Specifications</h2>
            <dl className="spec-grid">
              {specs.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}
            </dl>
          </section>
          <section>
            <h2>Description</h2>
            <p>{property.description}</p>
          </section>
          <section>
            <h2>Amenities</h2>
            <ul className="amenities">
              {property.amenities.map((a) => <li key={a}><Check size={16} /> {a}</li>)}
            </ul>
          </section>
          <section>
            <h2>Location</h2>
            <div className="location-box">
              <MapPin size={28} />
              <div>
                <strong>{property.area}</strong>
                <p className="muted">{property.city}, India · locality only, as this is a sample listing</p>
              </div>
              <a className="btn btn-outline" href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noreferrer">
                Open in Google Maps <ExternalLink size={15} />
              </a>
            </div>
          </section>
        </div>

        <aside className="contact-card">
          <p className="muted">Listed by (sample owner)</p>
          <h3>{property.owner}</h3>
          <button type="button" className="btn btn-gold btn-block" onClick={() => setContactOpen(true)}><Phone size={16} /> Contact owner</button>
          <div className="contact-actions">
            <button type="button" className="btn btn-outline" onClick={share}><Share2 size={16} /> Share</button>
            <FavoriteButton property={property} />
          </div>
        </aside>
      </div>

      <Reveal>
        <h2 className="similar-title">Similar properties</h2>
        <PropertyGrid items={similarTo(property)} />
      </Reveal>

      {contactOpen && (
        <Modal title={`Contact ${property.owner}`} onClose={() => setContactOpen(false)}>
          <EnquiryForm
            defaultMessage={`Hi, I am interested in ${property.title} in ${property.area}. Please share more details.`}
            onDone={() => setContactOpen(false)}
          />
        </Modal>
      )}
    </div>
  );
}
