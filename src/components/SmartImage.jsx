import { useState } from 'react';
import fallback from '../assets/fallback-home.svg';

// Shimmer while loading; falls back to a local illustration if a photo fails.
function Img({ src, alt, className = '', eager }) {
  const [state, setState] = useState('loading');
  return (
    <span className={`smart-image ${state === 'loading' ? 'is-loading' : ''} ${className}`}>
      <img
        src={state === 'error' ? fallback : src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setState((s) => (s === 'error' ? s : 'done'))}
        onError={() => setState('error')}
      />
    </span>
  );
}

export default function SmartImage(props) {
  return <Img key={props.src} {...props} />;
}
