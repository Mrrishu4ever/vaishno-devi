import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import imgRahul from '../assets/images/profile_rahul.jpg';
import imgYashu from '../assets/images/profile_yashu.jpg';
import imgHimanshu from '../assets/images/profile_himanshu.jpg';
import imgSonu from '../assets/images/profile_sonu.jpg';
import imgRohit from '../assets/images/profile_rohit.jpg';
import imgGaurav from '../assets/images/profile_gaurav.jpg';
import imgAditya from '../assets/images/profile_aditya.jpg';

export default function Gang() {
  const brothers = [
    {
      name: 'Rahul',
      role: 'The Boss 💪',
      desc: 'Leads the crew, solves all hurdles, and ensures the brotherhood stays unbreakable.',
      img: imgRahul,
      accent: '#3D6B4F',
    },
    {
      name: 'Yashu',
      role: 'The Vibe 🌊',
      desc: 'High energy, visual storyteller, and the non-stop humor machine of the journey.',
      img: imgYashu,
      accent: '#C49A3C',
    },
    {
      name: 'Himanshu',
      role: 'The Chill Guy 😄',
      desc: 'Calm, patient, never complaining, and the absolute chill pillar of the trip.',
      img: imgHimanshu,
      accent: '#E07A5F',
    },
    {
      name: 'Sonu',
      role: 'The Thinker 🤔',
      desc: 'Deep observer, composed, wise, and keeps the group aligned with his simple insights.',
      img: imgSonu,
      accent: '#59966D',
    },
    {
      name: 'Rohit',
      role: 'The Planner 📱',
      desc: 'Route specialist, coordinates details, and navigates us across the slopes.',
      img: imgRohit,
      accent: '#E8BA5A',
    },
    {
      name: 'Gaurav',
      role: 'The Catalyst ⚡',
      desc: 'Ignites the energy of the group, brings endless laughter, and keeps the spark alive through every high and low.',
      img: imgGaurav,
      accent: '#3C82C4',
    },
    {
      name: 'Aditya',
      role: 'The Soul 🌟',
      desc: 'Brings positive vibes, keeps everyone united, and captures the beauty of the journey with his perspective.',
      img: imgAditya,
      accent: '#BC5A94',
    }
  ];

  return (
    <section
      id="gang"
      style={{
        padding: '8rem 5rem',
        backgroundColor: 'var(--bg-card)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decorative orbs */}
      <motion.div
        className="glow-orb"
        style={{
          width: 400, height: 400,
          background: 'radial-gradient(circle, var(--green-glow) 0%, transparent 70%)',
          top: '-100px', right: '10%',
        }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.15, 0.08] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      {/* Section Header */}
      <motion.div
        style={{ maxWidth: '800px', margin: '0 auto 4rem', textAlign: 'center' }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="section-eyebrow" style={{ justifyContent: 'center' }}>The Gang</div>
        <h2 className="section-title">
          Milaye Humko <em>Pahad</em>
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: '1.8', maxWidth: 600, margin: '0 auto' }}>
          Saat yaaron ka caravan. Har ek ka andaz alag, har ek ki vibe alag — par dil ek hai. Vaishno Devi ki iss yatra ne humko aur bhi paas la diya.
        </p>
      </motion.div>

      {/* Cards Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2rem',
          justifyContent: 'center',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        {brothers.map((bro, idx) => (
          <GangCard key={bro.name} bro={bro} idx={idx} />
        ))}
      </div>

      {/* Mobile styles */}
      <style>{`
        @media (max-width: 768px) {
          #gang {
            padding: 4rem 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}

function GangCard({ bro, idx }) {
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-100, 100], [12, -12]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-12, 12]), { stiffness: 300, damping: 30 });

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
      style={{
        backgroundColor: 'var(--bg)',
        border: '1px solid var(--border)',
        borderRadius: '28px',
        padding: '2rem 1.5rem 2.5rem',
        textAlign: 'center',
        boxShadow: 'var(--shadow)',
        transformStyle: 'preserve-3d',
        perspective: '1000px',
        rotateX,
        rotateY,
        cursor: 'none',
        position: 'relative',
        overflow: 'hidden',
      }}
      whileHover={{
        boxShadow: 'var(--shadow-cinematic)',
        borderColor: `${bro.accent}33`,
      }}
      className="gang-card-wrapper"
    >
      {/* Accent Glow at top */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '60%',
          height: '2px',
          background: `linear-gradient(90deg, transparent, ${bro.accent}, transparent)`,
          borderRadius: '0 0 4px 4px',
        }}
      />

      {/* Profile Image */}
      <motion.div
        style={{
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          overflow: 'hidden',
          margin: '0 auto 1.5rem',
          border: `3px solid ${bro.accent}44`,
          boxShadow: `0 8px 32px ${bro.accent}22`,
          position: 'relative',
        }}
        whileHover={{ scale: 1.08 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <img
          src={bro.img}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'top',
          }}
          alt={bro.name}
        />
        {/* Subtle overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at 30% 30%, transparent 60%, ${bro.accent}15 100%)`,
          }}
        />
      </motion.div>

      {/* Name */}
      <h3
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: '1.3rem',
          fontWeight: 700,
          marginBottom: '0.4rem',
          color: 'var(--ink)',
        }}
      >
        {bro.name}
      </h3>

      {/* Role badge */}
      <div
        style={{
          display: 'inline-block',
          fontSize: '0.7rem',
          color: bro.accent,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          fontWeight: 700,
          marginBottom: '1rem',
          padding: '0.3rem 0.8rem',
          borderRadius: '100px',
          backgroundColor: `${bro.accent}12`,
          border: `1px solid ${bro.accent}20`,
        }}
      >
        {bro.role}
      </div>

      {/* Description */}
      <p
        style={{
          fontSize: '0.82rem',
          color: 'var(--muted)',
          lineHeight: '1.75',
        }}
      >
        {bro.desc}
      </p>
    </motion.div>
  );
}
