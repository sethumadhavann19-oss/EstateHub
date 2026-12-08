import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import { CITIES } from '../data/properties.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p>A property discovery experience for homes and workspaces across India.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/properties?category=Buy">Buy</Link>
          <Link to="/properties?category=Rent">Rent</Link>
          <Link to="/properties?category=Commercial">Commercial</Link>
          <Link to="/wishlist">Wishlist</Link>
        </div>
        <div>
          <h4>Cities</h4>
          {CITIES.map((c) => <Link key={c} to={`/properties?q=${c}`}>{c}</Link>)}
        </div>
        <div>
          <h4>Company</h4>
          <Link to="/">Home</Link>
          <Link to="/properties">All properties</Link>
          <Link to="/contact">Contact us</Link>
        </div>
      </div>
      <div className="container footer-note">
        © {new Date().getFullYear()} EstateHub. Demonstration project: all listings, prices, people and testimonials are sample data.
      </div>
    </footer>
  );
}
