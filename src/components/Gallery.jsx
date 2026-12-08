import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import SmartImage from './SmartImage.jsx';
import Modal from './Modal.jsx';

export default function Gallery({ images, title }) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const move = (step) => setIndex((i) => (i + step + images.length) % images.length);

  const stage = (
    <div className="gallery-stage" onKeyDown={(e) => { if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1); }}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={index} className="gallery-frame" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
          <SmartImage src={images[index]} alt={`${title}, photo ${index + 1} of ${images.length}`} eager />
        </motion.div>
      </AnimatePresence>
      <button type="button" className="gallery-nav prev" onClick={() => move(-1)} aria-label="Previous photo"><ChevronLeft /></button>
      <button type="button" className="gallery-nav next" onClick={() => move(1)} aria-label="Next photo"><ChevronRight /></button>
      <span className="gallery-count">{index + 1} / {images.length}</span>
    </div>
  );

  return (
    <div className="gallery">
      <div className="gallery-main">
        {stage}
        <button type="button" className="gallery-expand" onClick={() => setZoom(true)}><Expand size={15} /> Enlarge</button>
      </div>
      <div className="thumbs">
        {images.map((src, i) => (
          <button type="button" key={src} onClick={() => setIndex(i)} aria-label={`Show photo ${i + 1}`} aria-current={i === index}>
            <SmartImage src={src.replace('w=1200', 'w=240')} alt="" />
          </button>
        ))}
      </div>
      <p className="muted small">Representative stock photography, not photos of an actual property.</p>
      {zoom && <Modal title={title} onClose={() => setZoom(false)} className="modal-wide">{stage}</Modal>}
    </div>
  );
}
