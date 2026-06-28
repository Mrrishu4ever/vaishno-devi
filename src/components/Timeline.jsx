import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import img1 from '../assets/images/23_katra_station.jpg';
import img2 from '../assets/images/15_group_temple.jpg';
import img3 from '../assets/images/02_mountain_viewpoint.jpg';
import img4 from '../assets/images/06_group_selfie.jpg';
import img5 from '../assets/images/05_brothers_walking.jpg';
import img6 from '../assets/images/18_night_lights.jpg';
import img7 from '../assets/images/19_friends_rest.jpg';

export default function Timeline() {
  const timelineItems = [
    {
      tag: 'Day 1 — Safar Shuru',
      title: 'Bus Mein Bandhe Sapne 🚌',
      desc: 'Safar tab hi shuru ho jata hai jab dost saath hon. Bus ki khidki se baahar dekhte hue, hassi aur baatein — yeh woh pal tha jab sab kuch feel hua.',
      names: ['Sonu', 'Rahul', 'Himanshu'],
      img: img1,
      emoji: '🚌',
    },
    {
      tag: 'Day 1 — Katra Pahunch Gaye',
      title: 'Puri Gang Ek Saath 🙌',
      desc: 'Katra ke patthar pe baithe, sab saath the. Hanste hue, mazak karte hue — yeh woh moment tha jab laga ki sach mein kuch khaas hone wala hai.',
      names: ['Yashu', 'Sonu', 'Rohit', 'Rahul', 'Himanshu'],
      img: img2,
      emoji: '🙌',
    },
    {
      tag: 'Day 2 — Pahad Pe Chadhe',
      title: 'Aasman Chhune Ka Iraada ⛰️',
      desc: 'Neele aasman ke neeche, pahadon ki goad mein khade the. Har ek ka chehre pe ek alag hi roshni thi — ik josh, ik sukoon.',
      names: ['Himanshu', 'Yashu', 'Rahul', 'Sonu'],
      img: img3,
      emoji: '⛰️',
    },
    {
      tag: 'Day 2 — Dopahar Ki Dhoop',
      title: 'Teen Ka Selfie Game Strong 📸',
      desc: 'Camera aage aaya toh pose toh banta tha. Pahadon ki wadi mein teen yaar — ek frame mein captured ek zindagi bhar ki yaad.',
      names: ['Rohit', 'Yashu', 'Himanshu'],
      img: img4,
      emoji: '📸',
    },
    {
      tag: 'Day 2 — Shaam Ko',
      title: 'Dost Ka Kandha 🤝',
      desc: 'Raste pe chalte hue, ek ne dusre ka kandha thama. Yeh ek pal — bina kisi baat ke — sab kuch bol gaya. Yahi dosti hai.',
      names: ['Sonu', 'Rohit'],
      img: img5,
      emoji: '🤝',
    },
    {
      tag: 'Day 2 — Katra Ki Raat',
      title: 'Raat Roshan Thi Yaaron Ke Saath 🌃',
      desc: 'Katra ki raat mein roshan imarat ke saamne — dono ne woh moment jeya jo camera mein aayi toh sona hua.',
      names: ['Rahul', 'Rohit'],
      img: img6,
      emoji: '🌃',
    },
    {
      tag: 'Raat Ko Hotel Mein',
      title: 'Neend Aane Tak Ki Baatein 🛏️',
      desc: 'Din ki thakaan ke baad hotel ke kamre mein — teen dost lete hue, hassi aur baaton ka silsila khatam hone ka naam nahi le raha tha.',
      names: ['Yashu', 'Rohit', 'Himanshu'],
      img: img7,
      emoji: '🛏️',
    }
  ];

  return (
    <section
      id="journey"
      style={{
        padding: '8rem 5rem',
        backgroundColor: 'var(--bg)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient Orbs */}
      <motion.div
        className="glow-orb"
        style={{
          width: 500, height: 500,
          background: 'radial-gradient(circle, var(--gold-glow) 0%, transparent 70%)',
          top: '20%', right: '-10%',
        }}
        animate={{ y: [0, 30, 0], opacity: [0.06, 0.12, 0.06] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      {/* Section Header */}
      <motion.div
        style={{ maxWidth: '800px', margin: '0 auto 5rem', textAlign: 'center' }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="section-eyebrow" style={{ justifyContent: 'center' }}>The Journey</div>
        <h2 className="section-title">
          Ek Ek <em>Pal</em> Ki Daastaan
        </h2>
      </motion.div>

      {/* Timeline Container */}
      <div
        style={{
          position: 'relative',
          maxWidth: '900px',
          margin: '0 auto',
          paddingLeft: '3.5rem',
        }}
        className="timeline-track"
      >
        {/* Animated Vertical Line */}
        <motion.div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: '2px',
            borderRadius: '2px',
            background: 'linear-gradient(to bottom, var(--green), var(--gold), rgba(89, 150, 109, 0.1))',
            originY: 0,
          }}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Timeline Items */}
        {timelineItems.map((item, idx) => (
          <TimelineRow key={item.title} item={item} idx={idx} isLast={idx === timelineItems.length - 1} />
        ))}
      </div>

      {/* Mobile styles */}
      <style>{`
        @media (max-width: 768px) {
          #journey {
            padding: 4rem 1.5rem !important;
          }
          .timeline-track {
            padding-left: 2rem !important;
          }
          .timeline-row {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
          .timeline-bullet {
            left: -2.25rem !important;
          }
        }
      `}</style>
    </section>
  );
}

function TimelineRow({ item, idx, isLast }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      style={{
        display: 'grid',
        gridTemplateColumns: '240px 1fr',
        gap: '3rem',
        marginBottom: isLast ? 0 : '5rem',
        position: 'relative',
      }}
      className="timeline-row"
    >
      {/* Animated Bullet */}
      <div className="timeline-bullet" style={{ position: 'absolute', left: '-3.85rem', top: '0.5rem', zIndex: 2 }}>
        <motion.div
          style={{
            width: '14px',
            height: '14px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--green), var(--gold))',
            border: '3px solid var(--bg)',
            boxShadow: '0 0 0 3px rgba(89, 150, 109, 0.2), 0 0 20px var(--green-glow)',
          }}
          whileInView={{
            boxShadow: [
              '0 0 0 3px rgba(89, 150, 109, 0.2), 0 0 20px var(--green-glow)',
              '0 0 0 6px rgba(89, 150, 109, 0.1), 0 0 40px var(--green-glow)',
              '0 0 0 3px rgba(89, 150, 109, 0.2), 0 0 20px var(--green-glow)',
            ]
          }}
          viewport={{ once: true }}
          transition={{ duration: 2, repeat: 2 }}
        />
      </div>

      {/* Image */}
      <motion.div
        style={{
          borderRadius: '24px',
          overflow: 'hidden',
          height: '220px',
          width: '100%',
          boxShadow: 'var(--shadow-cinematic)',
          border: '1px solid var(--border)',
          position: 'relative',
        }}
        whileHover={{ scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <motion.img
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          src={item.img}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'top',
          }}
          alt={item.title}
        />
        {/* Gradient overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(transparent 60%, rgba(6, 10, 20, 0.5) 100%)',
            pointerEvents: 'none',
          }}
        />
        {/* Emoji sticker on image */}
        <motion.div
          style={{
            position: 'absolute',
            bottom: '0.8rem',
            right: '0.8rem',
            fontSize: '1.2rem',
            backgroundColor: 'var(--glass)',
            backdropFilter: 'blur(8px)',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          {item.emoji}
        </motion.div>
      </motion.div>

      {/* Text Content */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <motion.div
          style={{
            fontSize: '0.7rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--green)',
            fontWeight: 700,
            marginBottom: '0.5rem',
          }}
        >
          {item.tag}
        </motion.div>

        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.5rem',
            fontWeight: 700,
            marginBottom: '0.8rem',
            color: 'var(--ink)',
            lineHeight: 1.25,
          }}
        >
          {item.title}
        </h3>

        <p
          style={{
            fontSize: '0.88rem',
            color: 'var(--muted)',
            lineHeight: '1.85',
            marginBottom: '1.2rem',
          }}
        >
          {item.desc}
        </p>

        {/* Name Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {item.names.map((name, i) => (
            <motion.span
              key={name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.06, duration: 0.4 }}
              whileHover={{ scale: 1.1, y: -2 }}
              style={{
                padding: '0.3rem 0.9rem',
                backgroundColor: 'rgba(89, 150, 109, 0.08)',
                borderRadius: '100px',
                fontSize: '0.72rem',
                color: 'var(--green)',
                border: '1px solid rgba(89, 150, 109, 0.15)',
                fontWeight: 600,
                cursor: 'none',
                transition: 'background-color 0.3s ease',
              }}
            >
              {name}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
