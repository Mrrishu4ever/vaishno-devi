import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { MapPin, Users, Calendar, ArrowRight, Mountain, Sparkles } from 'lucide-react';
import starryTemple from '../assets/images/31_starry_temple.jpg';

export default function Hero() {
  const containerRef = useRef(null);
  const tiltRef = useRef(null);

  // Parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  // 3D Tilt on image
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 200, damping: 30 });
  const springRotateY = useSpring(rotateY, { stiffness: 200, damping: 30 });

  const handleMouseMove = (e) => {
    const card = tiltRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    rotateX.set(-(y / (rect.height / 2)) * 15);
    rotateY.set((x / (rect.width / 2)) * 15);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  // Stagger variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0, filter: 'blur(10px)' },
    show: { 
      y: 0, 
      opacity: 1, 
      filter: 'blur(0px)',
      transition: { type: 'spring', stiffness: 80, damping: 20 } 
    },
  };

  // Cinematic title word animation
  const titleWords = ['Brothers.', 'Mountains.', 'Memories.'];
  const titleWordVariants = {
    hidden: { y: '110%', rotateX: -40 },
    show: (i) => ({
      y: 0,
      rotateX: 0,
      transition: { 
        duration: 1, 
        ease: [0.16, 1, 0.3, 1],
        delay: i * 0.12,
      }
    }),
  };

  return (
    <section
      ref={containerRef}
      style={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '1.2fr 0.8fr',
        alignItems: 'center',
        padding: '8rem 5rem 4rem',
        gap: '4rem',
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, var(--bg) 0%, var(--bg-card) 50%, var(--bg) 100%)',
      }}
      className="hero-container"
    >
      {/* ── Animated Ambient Orbs ── */}
      <motion.div
        className="glow-orb"
        style={{
          width: 600, height: 600,
          background: 'radial-gradient(circle, var(--green-glow) 0%, transparent 70%)',
          top: '-200px', right: '-150px',
        }}
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="glow-orb"
        style={{
          width: 500, height: 500,
          background: 'radial-gradient(circle, var(--gold-glow) 0%, transparent 70%)',
          bottom: '-150px', left: '-100px',
        }}
        animate={{
          x: [0, -20, 0],
          y: [0, 20, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="glow-orb"
        style={{
          width: 300, height: 300,
          background: 'radial-gradient(circle, var(--saffron-glow) 0%, transparent 70%)',
          top: '40%', left: '50%',
        }}
        animate={{
          x: [0, 40, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* ── Floating Decorative Elements ── */}
      <motion.div
        style={{
          position: 'absolute', top: '15%', right: '20%',
          fontSize: '2rem', opacity: 0.06, userSelect: 'none',
        }}
        animate={{ y: [-8, 8, -8], rotate: [-5, 5, -5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        🏔️
      </motion.div>
      <motion.div
        style={{
          position: 'absolute', bottom: '25%', left: '8%',
          fontSize: '1.5rem', opacity: 0.05, userSelect: 'none',
        }}
        animate={{ y: [5, -5, 5], rotate: [3, -3, 3] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        🙏
      </motion.div>

      {/* ═══ Hero Left Content ═══ */}
      <motion.div
        style={{ y: textY, zIndex: 2 }}
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {/* Eyebrow with sparkle */}
        <motion.div variants={itemVariants}>
          <div className="section-eyebrow" style={{ marginBottom: '1.5rem' }}>
            <Sparkles size={14} style={{ opacity: 0.7 }} />
            February 2025 · Katra, Jammu & Kashmir
          </div>
        </motion.div>

        {/* ── Cinematic Title ── */}
        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(3rem, 6vw, 6rem)',
            fontWeight: 900,
            lineHeight: 1.0,
            marginBottom: '1.8rem',
            color: 'var(--ink)',
            perspective: '600px',
          }}
        >
          {titleWords.map((word, idx) => (
            <div
              key={idx}
              style={{ overflow: 'hidden', display: 'block', height: '1.15em' }}
            >
              <motion.span
                custom={idx}
                variants={titleWordVariants}
                initial="hidden"
                animate="show"
                style={{
                  display: 'inline-block',
                  transformOrigin: 'bottom left',
                  color: idx === 2 ? 'var(--green)' : 'inherit',
                  fontStyle: idx === 2 ? 'italic' : 'normal',
                  fontFamily: idx === 2 ? 'var(--font-italic)' : 'var(--font-serif)',
                  textShadow: idx === 2 ? '0 0 60px var(--green-glow)' : 'none',
                }}
              >
                {word}
              </motion.span>
            </div>
          ))}
        </h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          style={{
            fontSize: '1.02rem',
            color: 'var(--muted)',
            lineHeight: 1.9,
            maxWidth: 500,
            marginBottom: '2.2rem',
          }}
        >
          Paanch dost, ek sapna, ek safar. Vaishno Devi ki yatra sirf ek tirth nahi thi — yeh ek dosti ki kahani thi jo pahadon ne sunni.
        </motion.p>

        {/* Animated Badges */}
        <motion.div
          variants={itemVariants}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '2.5rem',
          }}
        >
          {[
            { icon: <MapPin size={15} />, label: 'Katra, J&K' },
            { icon: <Users size={15} />, label: '5 Brothers' },
            { icon: <Calendar size={15} />, label: 'Feb 2025' },
          ].map((badge, i) => (
            <motion.div
              key={badge.label}
              whileHover={{ 
                scale: 1.08, 
                y: -3,
                boxShadow: '0 8px 24px var(--green-glow)',
              }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.82rem',
                color: 'var(--muted)',
                backgroundColor: 'var(--glass)',
                backdropFilter: 'blur(12px)',
                padding: '0.55rem 1.2rem',
                borderRadius: '100px',
                border: '1px solid var(--border)',
                cursor: 'none',
              }}
            >
              <span style={{ color: 'var(--green)' }}>{badge.icon}</span>
              <span>{badge.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div variants={itemVariants}>
          <motion.a
            href="#journey"
            className="btn-premium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Dekho Hamari Kahani
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowRight size={16} />
            </motion.span>
          </motion.a>
        </motion.div>
      </motion.div>

      {/* ═══ Hero Right — 3D Tilt Image ═══ */}
      <motion.div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 2,
          perspective: '1200px',
        }}
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
      >
        <div style={{ position: 'relative' }}>
          {/* Glow behind the image */}
          <motion.div
            style={{
              position: 'absolute',
              inset: '-20px',
              borderRadius: '220px 220px 180px 180px',
              background: 'linear-gradient(135deg, var(--green-glow), var(--gold-glow))',
              filter: 'blur(40px)',
              opacity: 0.4,
              zIndex: -1,
            }}
            animate={{
              opacity: [0.3, 0.5, 0.3],
              scale: [0.95, 1.05, 0.95],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Rotating border decoration */}
          <motion.div
            style={{
              position: 'absolute',
              inset: '-8px',
              borderRadius: '210px 210px 170px 170px',
              border: '1px solid transparent',
              backgroundImage: 'linear-gradient(var(--bg), var(--bg)), linear-gradient(135deg, var(--green), var(--gold), var(--saffron), var(--green))',
              backgroundOrigin: 'border-box',
              backgroundClip: 'padding-box, border-box',
              zIndex: 0,
            }}
            animate={{
              rotate: [0, 360],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          />

          <motion.div
            ref={tiltRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              position: 'relative',
              width: '330px',
              height: '470px',
              borderRadius: '200px 200px 160px 160px',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-cinematic)',
              border: '2px solid var(--border)',
              rotateX: springRotateX,
              rotateY: springRotateY,
              transformStyle: 'preserve-3d',
              zIndex: 1,
            }}
          >
            <motion.img
              src={starryTemple}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'top',
                scale: bgScale,
              }}
              alt="Starry Vaishno Devi Temple"
            />

            {/* Inner light overlay */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, transparent 50%, rgba(6, 10, 20, 0.4) 100%)',
                pointerEvents: 'none',
              }}
            />

            {/* Praying sticker */}
            <motion.div
              style={{
                position: 'absolute',
                bottom: '1.4rem',
                right: '1.4rem',
                fontSize: '1.5rem',
                backgroundColor: 'var(--glass)',
                backdropFilter: 'blur(12px)',
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
                border: '1px solid var(--border)',
              }}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              🙏
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* ═══ Scroll Indicator ═══ */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          color: 'var(--muted)',
          fontSize: '0.6rem',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          pointerEvents: 'none',
        }}
      >
        <motion.span
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Scroll
        </motion.span>
        <div style={{
          width: '1px', height: 50,
          background: 'linear-gradient(to bottom, var(--green), transparent)',
          position: 'relative', overflow: 'hidden',
          borderRadius: '2px',
        }}>
          <motion.div
            style={{
              position: 'absolute',
              width: '100%',
              height: '40%',
              background: 'linear-gradient(to bottom, var(--gold), transparent)',
              top: '-40%',
            }}
            animate={{ top: ['-40%', '120%'] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>

      {/* Mobile Responsive */}
      <style>{`
        @media (max-width: 768px) {
          .hero-container {
            grid-template-columns: 1fr !important;
            padding: 7rem 1.5rem 3rem !important;
            text-align: center !important;
            gap: 2.5rem !important;
          }
          .hero-container > div:nth-child(4) {
            order: -1 !important;
          }
          .section-eyebrow {
            justify-content: center !important;
          }
        }
      `}</style>
    </section>
  );
}
