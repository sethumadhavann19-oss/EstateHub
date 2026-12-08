import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Building2, Heart, House, KeyRound, Quote, SlidersHorizontal, Smartphone, IndianRupee } from 'lucide-react';
import SearchPanel from '../components/SearchPanel.jsx';
import PropertyGrid, { SkeletonGrid } from '../components/PropertyGrid.jsx';
import Reveal from '../components/Reveal.jsx';
import SmartImage from '../components/SmartImage.jsx';
import { properties } from '../data/properties.js';
import { LOCATION_CARDS, TESTIMONIALS } from '../data/content.js';
import { photo } from '../data/images.js';
import { useDocumentTitle, useSimulatedLoading } from '../hooks/usePage.js';

const CATEGORIES = [
  { name: 'Buy', icon: House, text: 'Apartments, villas and penthouses to call your own.' },
  { name: 'Rent', icon: KeyRound, text: 'Studios to family homes, with monthly rent up front.' },
  { name: 'Commercial', icon: Building2, text: 'Offices, shops and warehouses for sale or lease.' },
];

const REASONS = [
  { icon: SlidersHorizontal, title: 'Precise filters', text: 'Narrow by city, category, BHK, budget and type, then sort your way.' },
  { icon: IndianRupee, title: 'Clear pricing', text: 'Prices in lakh and crore, with monthly figures marked on every card.' },
  { icon: Heart, title: 'Keep a shortlist', text: 'Save favourites in your browser and come back to them any time.' },
  { icon: Smartphone, title: 'Works everywhere', text: 'A layout that adapts comfortably to phone, tablet and desktop.' },
];

const rise = (delay) => ({ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay } });

function Heading({ eyebrow, title, to, link }) {
  return (
    <div className="section-head">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {to && <Link to={to} className="text-link">{link} <ArrowRight size={16} /></Link>}
    </div>
  );
}

export default function Home() {
  useDocumentTitle('');
  const loading = useSimulatedLoading('home');
  const featured = properties.filter((p) => p.featured).slice(0, 6);

  return (
    <>
      <section className="hero">
        <div className="hero-bg">
          <motion.div className="hero-zoom" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease: 'easeOut' }}>
            <SmartImage src={photo('villaDusk', 1800)} alt="" eager />
          </motion.div>
        </div>
        <div className="container hero-content">
          <motion.p className="eyebrow" {...rise(0.05)}>Homes and workspaces across six cities</motion.p>
          <motion.h1 {...rise(0.15)}>Find Your Place. <em>Live Your Dream.</em></motion.h1>
          <motion.p className="hero-sub" {...rise(0.25)}>
            Explore {properties.length} sample properties in Bangalore, Mysore, Hyderabad, Chennai, Pune and Mumbai.
          </motion.p>
          <motion.div className="hero-search" {...rise(0.35)}><SearchPanel /></motion.div>
        </div>
      </section>

      <section className="section container">
        <div className="categories">
          {CATEGORIES.map(({ name, icon: Icon, text }, i) => (
            <Reveal key={name} delay={i * 0.08}>
              <Link to={`/properties?category=${name}`} className="category">
                <span className="icon-tile"><Icon size={24} /></span>
                <h3>{name}</h3>
                <p>{text}</p>
                <span className="text-link">{properties.filter((p) => p.category === name).length} listings <ArrowRight size={16} /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section container">
        <Heading eyebrow="Handpicked" title="Featured properties" to="/properties" link="View all properties" />
        {loading ? <SkeletonGrid count={6} /> : <PropertyGrid items={featured} />}
      </section>

      <section className="section section-tint">
        <div className="container">
          <Heading eyebrow="Where to look" title="Popular locations" />
          <div className="locations">
            {LOCATION_CARDS.map(({ city, tag, image }, i) => (
              <Reveal key={city} delay={(i % 3) * 0.08}>
                <Link to={`/properties?q=${city}`} className="location">
                  <SmartImage src={image} alt="" />
                  <span className="location-info">
                    <strong>{city}</strong>
                    <span>{tag} · {properties.filter((p) => p.city === city).length} properties</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <Heading eyebrow="Our difference" title="Why choose EstateHub" />
        <div className="reasons">
          {REASONS.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.08} className="reason">
              <span className="icon-tile"><Icon size={22} /></span>
              <h3>{title}</h3>
              <p className="muted">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section-navy">
        <div className="container">
          <Heading eyebrow="Sample testimonials · illustrative only" title="What a good search feels like" />
          <div className="testimonials">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1} className="testimonial">
                <Quote size={26} />
                <blockquote>{t.quote}</blockquote>
                <p><strong>{t.name}</strong> · {t.city}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
