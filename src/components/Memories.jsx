import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

function Counter({ value, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [displayVal, setDisplayVal] = useState(0);

  useEffect(() => {
    if (inView) {
      let startTime = null;
      const duration = 2200;

      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOutCubic = 1 - Math.pow(1 - progress, 3);

        setDisplayVal(Math.floor(easeOutCubic * value));

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setDisplayVal(value);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [inView, value]);

  return <span ref={ref}>{displayVal}{suffix}</span>;
}

export default function Memories() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  const quoteY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  const badges = [
    "🏔️ Vaishno Devi",
    "📍 Katra, J&K",
    "🗓️ February 2025",
    "👥 5 Brothers",
    "🙏 Jai Mata Di",
    "💚 Dosti Forever"
  ];

  const stats = [
    { value: 5, suffix: '', label: 'Dost', color: 'var(--green)' },
    { value: 31, suffix: '+', label: 'Photos', color: 'var(--gold)' },
    { value: 100, suffix: '+', label: 'Yaadein', color: 'var(--saffron)' },
    { value: 14, suffix: '', label: 'KM Chalke', color: 'var(--green)' },
  ];

  return (
    <section
      id="memories"
      ref={sectionRef}
      style={{
        padding: '0',
        backgroundColor: 'var(--bg)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient Orbs */}
      <motion.div
        className="glow-orb"
        style={{
          width: 600, height: 600,
          background: 'radial-gradient(circle, var(--green-glow) 0%, transparent 70%)',
          top: '10%', left: '-10%',
        }}
        animate={{ x: [0, 30, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      />
      <motion.div
        className="glow-orb"
        style={{
          width: 400, height: 400,
          background: 'radial-gradient(circle, var(--gold-glow) 0%, transparent 70%)',
          bottom: '20%', right: '-5%',
        }}
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* Memories content */}
      <div style={{ padding: '8rem 5rem 6rem', textAlign: 'center' }} className="memories-content">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-eyebrow"
          style={{ justifyContent: 'center', marginBottom: '1.5rem' }}
        >
          Memories
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="section-title"
          style={{ marginBottom: '3rem' }}
        >
          Yeh Safar <em>Sirf Safar</em> Nahi Tha
        </motion.h2>

        {/* ═══ Famous Quote — Parallax ═══ */}
        <motion.div
          style={{
            y: quoteY,
            fontFamily: 'var(--font-italic)',
            fontStyle: 'italic',
            fontSize: 'clamp(1.4rem, 3.5vw, 2.4rem)',
            color: 'var(--ink)',
            lineHeight: 1.7,
            maxWidth: '800px',
            margin: '0 auto 5rem',
            position: 'relative',
            padding: '2.5rem 3rem',
          }}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {/* Quote decorative background */}
          <div style={{
            position: 'absolute', inset: 0,
            borderRadius: '24px',
            background: 'var(--glass)',
            backdropFilter: 'blur(8px)',
            border: '1px solid var(--border)',
            zIndex: -1,
          }} />
          
          {/* Opening quote */}
          <motion.span
            style={{
              fontSize: '4rem',
              color: 'var(--green)',
              opacity: 0.15,
              position: 'absolute',
              left: '1rem', top: '0.5rem',
              fontFamily: 'var(--font-serif)',
              lineHeight: 1,
            }}
            animate={{ opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            "
          </motion.span>

          Kuch safar manzil ke liye nahi, dosto ke liye kiye jaate hain. Vaishno Devi ki yeh yatra ek teerth thi, ek dua thi, aur ek dosti ki manzil bhi.

          {/* Closing quote */}
          <motion.span
            style={{
              fontSize: '4rem',
              color: 'var(--green)',
              opacity: 0.15,
              position: 'absolute',
              right: '1rem', bottom: '-1rem',
              fontFamily: 'var(--font-serif)',
              lineHeight: 1,
            }}
            animate={{ opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
          >
            "
          </motion.span>
        </motion.div>

        {/* ═══ Stats Grid ═══ */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '4rem',
            margin: '4rem 0',
            flexWrap: 'wrap',
          }}
          className="stats-grid"
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12, duration: 0.6 }}
              whileHover={{ y: -5 }}
              style={{ textAlign: 'center', cursor: 'none' }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '3.5rem',
                  fontWeight: 900,
                  color: stat.color,
                  lineHeight: 1,
                  textShadow: `0 0 40px ${stat.color}33`,
                }}
              >
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--muted)',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  marginTop: '0.5rem',
                  fontWeight: 700,
                }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* ═══ Badges ═══ */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.8rem',
            justifyContent: 'center',
            maxWidth: '700px',
            margin: '3rem auto 0',
          }}
        >
          {badges.map((badge, idx) => (
            <motion.span
              key={badge}
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              whileHover={{
                scale: 1.1,
                y: -3,
                boxShadow: '0 8px 24px var(--green-glow)',
              }}
              style={{
                padding: '0.55rem 1.5rem',
                borderRadius: '100px',
                backgroundColor: 'rgba(89, 150, 109, 0.08)',
                border: '1px solid rgba(89, 150, 109, 0.2)',
                fontSize: '0.82rem',
                color: 'var(--green)',
                fontWeight: 600,
                cursor: 'none',
                transition: 'background-color 0.3s ease',
              }}
            >
              {badge}
            </motion.span>
          ))}
        </div>
      </div>

      {/* ═══ Premium Footer ═══ */}
      <footer
        style={{
          background: 'linear-gradient(180deg, #0A0F1A 0%, #060A14 100%)',
          color: 'rgba(247, 243, 238, 0.7)',
          padding: '5rem 5rem 3rem',
          borderTop: '1px solid rgba(255,255,255,0.04)',
          position: 'relative',
          overflow: 'hidden',
        }}
        className="app-footer"
      >
        {/* Footer ambient glow */}
        <div
          style={{
            position: 'absolute',
            width: '300px', height: '300px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(61, 107, 79, 0.08) 0%, transparent 70%)',
            bottom: '-100px', left: '20%',
            filter: 'blur(60px)',
            pointerEvents: 'none',
          }}
        />

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '2rem',
          maxWidth: '1200px',
          margin: '0 auto',
        }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '2rem',
                fontWeight: 900,
                marginBottom: '0.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <motion.span
                animate={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                🏔️
              </motion.span>
              <span className="text-shimmer">VD'25</span>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em' }}>
              Vaishno Devi Trip · February 2025
            </p>
          </motion.div>

          <motion.div
            style={{ textAlign: 'right' }}
            className="footer-right"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <p style={{ fontSize: '0.88rem', fontWeight: 500, color: '#F7F3EE', letterSpacing: '0.03em' }}>
              Rahul, Yashu, Himanshu, Sonu & Rohit
            </p>
            <motion.p
              style={{
                fontSize: '0.8rem',
                marginTop: '0.5rem',
                fontWeight: 700,
                letterSpacing: '0.05em',
              }}
              animate={{
                color: ['#E07A5F', '#C49A3C', '#E07A5F'],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              🙏 Jai Mata Di
            </motion.p>
          </motion.div>
        </div>

        {/* Footer bottom line */}
        <motion.div
          style={{
            marginTop: '3rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid rgba(255,255,255,0.05)',
            textAlign: 'center',
            fontSize: '0.7rem',
            color: 'rgba(255,255,255,0.2)',
            letterSpacing: '0.15em',
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Built with 💚 & memories that last forever
        </motion.div>
      </footer>

      {/* Mobile */}
      <style>{`
        @media (max-width: 768px) {
          .memories-content {
            padding: 4rem 1.5rem !important;
          }
          .stats-grid {
            gap: 2rem !important;
          }
          .app-footer {
            padding: 3rem 1.5rem !important;
            text-align: center !important;
          }
          .app-footer > div > div {
            flex-direction: column !important;
          }
          .footer-right {
            text-align: center !important;
          }
        }
      `}</style>
    </section>
  );
}
