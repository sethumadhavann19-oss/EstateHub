import { Link } from 'react-router-dom';
import { House } from 'lucide-react';

export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="EstateHub home">
      <span className="logo-mark"><House size={20} /></span>
      <span>Estate<strong>Hub</strong></span>
    </Link>
  );
}
