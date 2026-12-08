import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import EmptyState from '../components/EmptyState.jsx';
import { useDocumentTitle } from '../hooks/usePage.js';

export default function NotFound() {
  useDocumentTitle('Page not found');
  return (
    <div className="container page">
      <EmptyState icon={Compass} title="Page not found" action={<Link to="/" className="btn btn-gold">Back to home</Link>}>
        The address you opened does not exist.
      </EmptyState>
    </div>
  );
}
