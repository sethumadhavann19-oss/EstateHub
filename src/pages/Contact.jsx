import { Building2, Info, MapPin } from 'lucide-react';
import EnquiryForm from '../components/EnquiryForm.jsx';
import { CITIES } from '../data/properties.js';
import { useDocumentTitle } from '../hooks/usePage.js';

export default function Contact() {
  useDocumentTitle('Contact');
  return (
    <div className="container page contact-layout">
      <div>
        <p className="eyebrow">Get in touch</p>
        <h1>Tell us what you are looking for</h1>
        <p>EstateHub is a frontend demonstration. The form shows validation and feedback, but no message leaves your browser.</p>
        <ul className="contact-points">
          <li><MapPin size={18} /> Sample coverage: {CITIES.join(', ')}</li>
          <li><Building2 size={18} /> Buy, rent and commercial listings</li>
          <li><Info size={18} /> No real agents, owners or properties are connected</li>
        </ul>
      </div>
      <div className="panel"><EnquiryForm /></div>
    </div>
  );
}
