import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn, Expand } from 'lucide-react';

// Vite Glob Import
const imageModules = import.meta.glob('../assets/images/*.jpg', { eager: true });
const allImages = Object.keys(imageModules)
  .sort()
  .map((key) => {
    const filename = key.split('/').pop();
    const formattedTitle = filename
      .replace(/^\d+_/, '')
      .replace('.jpg', '')
      .replace(/_/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());

    return {
      src: imageModules[key].default,
      filename,
      title: formattedTitle,
    };
  });

export default function Gallery() {
  const [activeImageIdx, setActiveImageIdx] = useState(null);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeImageIdx === null) return;
      if (e.key === 'Escape') setActiveImageIdx(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeImageIdx]);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (activeImageIdx !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [activeImageIdx]);

  const handleNext = () => {
    setActiveImageIdx((prev) => (prev + 1) % allImages.length);
  };

  const handlePrev = () => {
    setActiveImageIdx((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  return (
    <section
      id="gallery"
      style={{
        padding: '8rem 5rem',
        backgroundColor: 'var(--bg-card)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient orbs */}
      <motion.div
        className="glow-orb"
        style={{
          width: 500, height: 500,
          background: 'radial-gradient(circle, var(--saffron-glow) 0%, transparent 70%)',
          bottom: '-10%', left: '-5%',
        }}
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* Section Header */}
      <motion.div
        style={{ maxWidth: '800px', margin: '0 auto 4rem', textAlign: 'center' }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="section-eyebrow" style={{ justifyContent: 'center' }}>Gallery</div>
        <h2 className="section-title">
          Har Photo Ek <em>Kahani</em>
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>
          Hamari yatra ke {allImages.length} sunahre moments. Click on any picture to open it full size.
        </p>
      </motion.div>

      {/* ═══ Infinite Marquee Strip ═══ */}
      <div
        style={{
          width: '100vw',
          position: 'relative',
          left: '50%',
          right: '50%',
          marginLeft: '-50vw',
          marginRight: '-50vw',
          overflow: 'hidden',
          padding: '2.5rem 0',
          background: 'linear-gradient(90deg, var(--bg-card) 0%, rgba(0,0,0,0.04) 20%, rgba(0,0,0,0.04) 80%, var(--bg-card) 100%)',
          marginBottom: '4rem',
          display: 'flex',
        }}
      >
        {/* Fade edges */}
        <div style={{
          position: 'absolute', left: 0, top: 0, bottom: 0, width: '80px',
          background: 'linear-gradient(90deg, var(--bg-card), transparent)',
          zIndex: 2, pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', right: 0, top: 0, bottom: 0, width: '80px',
          background: 'linear-gradient(-90deg, var(--bg-card), transparent)',
          zIndex: 2, pointerEvents: 'none',
        }} />

        <div className="marquee-track">
          {[...allImages.slice(0, 12), ...allImages.slice(0, 12)].map((img, idx) => (
            <div
              key={idx}
              style={{
                width: '180px',
                height: '240px',
                borderRadius: '20px',
                overflow: 'hidden',
                marginRight: '1.2rem',
                flexShrink: 0,
                boxShadow: 'var(--shadow)',
                border: '1px solid var(--border)',
                transition: 'transform 0.4s ease',
              }}
            >
              <img
                src={img.src}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.5s ease',
                }}
                alt="Marquee thumbnail"
                onMouseEnter={(e) => { e.target.style.transform = 'scale(1.1)'; }}
                onMouseLeave={(e) => { e.target.style.transform = 'scale(1)'; }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ═══ Masonry Grid ═══ */}
      <div className="masonry-grid" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {allImages.map((img, idx) => (
          <motion.div
            key={img.filename}
            onClick={() => setActiveImageIdx(idx)}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: (idx % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            style={{
              breakInside: 'avoid',
              marginBottom: '1.5rem',
              borderRadius: '22px',
              overflow: 'hidden',
              position: 'relative',
              boxShadow: 'var(--shadow)',
              cursor: 'none',
              border: '1px solid var(--border)',
            }}
            whileHover={{
              y: -6,
              boxShadow: 'var(--shadow-cinematic)',
            }}
            className="mi-card"
          >
            <motion.img
              src={img.src}
              alt={img.title}
              style={{ width: '100%', display: 'block' }}
              whileHover={{ scale: 1.06 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            />

            {/* Hover overlay */}
            <div className="mi-overlay">
              <div className="mi-info">
                <motion.div
                  style={{
                    width: 40, height: 40,
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255,255,255,0.15)',
                    backdropFilter: 'blur(8px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '0.6rem',
                  }}
                >
                  <Expand size={18} color="white" />
                </motion.div>
                <h4 style={{
                  color: 'white',
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1rem',
                  fontWeight: 700,
                }}>
                  {img.title}
                </h4>
                <p style={{
                  color: 'rgba(255, 255, 255, 0.6)',
                  fontSize: '0.7rem',
                  marginTop: '0.3rem',
                  letterSpacing: '0.1em',
                }}>
                  {idx + 1} / {allImages.length}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ═══ Lightbox ═══ */}
      <AnimatePresence>
        {activeImageIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(6, 10, 20, 0.97)',
              zIndex: 10000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backdropFilter: 'blur(24px)',
            }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveImageIdx(null);
            }}
          >
            {/* Close */}
            <motion.button
              onClick={() => setActiveImageIdx(null)}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              style={{
                position: 'absolute',
                top: '2rem', right: '2rem',
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: 'white',
                width: 52, height: 52,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'none',
                zIndex: 10010,
              }}
            >
              <X size={22} />
            </motion.button>

            {/* Prev */}
            <motion.button
              onClick={handlePrev}
              whileHover={{ scale: 1.1, x: -3 }}
              whileTap={{ scale: 0.9 }}
              style={{
                ...navBtnStyle,
                left: '2rem',
              }}
            >
              <ChevronLeft size={22} />
            </motion.button>

            {/* Image */}
            <div style={{ position: 'relative', textAlign: 'center', maxWidth: '88vw', maxHeight: '85vh' }}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImageIdx}
                  initial={{ opacity: 0, scale: 0.92, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 0.92, filter: 'blur(10px)' }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  src={allImages[activeImageIdx].src}
                  style={{
                    maxWidth: '100%',
                    maxHeight: '75vh',
                    objectFit: 'contain',
                    borderRadius: '16px',
                    boxShadow: '0 0 80px rgba(0,0,0,0.6)',
                  }}
                  alt="Full size view"
                />
              </AnimatePresence>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                style={{ marginTop: '1.5rem', color: '#F7F3EE' }}
              >
                <h4 style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.2rem',
                  fontWeight: 700,
                }}>
                  {allImages[activeImageIdx].title}
                </h4>
                <p style={{
                  color: 'rgba(255,255,255,0.4)',
                  fontSize: '0.78rem',
                  marginTop: '0.3rem',
                  letterSpacing: '0.1em',
                }}>
                  {activeImageIdx + 1} / {allImages.length}
                </p>
              </motion.div>
            </div>

            {/* Next */}
            <motion.button
              onClick={handleNext}
              whileHover={{ scale: 1.1, x: 3 }}
              whileTap={{ scale: 0.9 }}
              style={{
                ...navBtnStyle,
                right: '2rem',
              }}
            >
              <ChevronRight size={22} />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Responsive */}
      <style>{`
        @media (max-width: 1024px) {
          #gallery {
            padding: 4rem 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}

const navBtnStyle = {
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  background: 'rgba(255, 255, 255, 0.08)',
  backdropFilter: 'blur(8px)',
  border: '1px solid rgba(255,255,255,0.08)',
  color: 'white',
  width: 52,
  height: 52,
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'none',
  zIndex: 10010,
};
