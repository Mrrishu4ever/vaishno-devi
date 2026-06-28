import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MusicBell() {
  const [ripples, setRipples] = useState([]);
  const [isGlowing, setIsGlowing] = useState(false);

  const playBellSound = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const now = ctx.currentTime;

      // D5 note (587.33 Hz) — divine temple bell
      const baseFreq = 587.33;
      const partials = [
        { ratio: 1.0, gain: 0.4, decay: 3.5 },
        { ratio: 1.5, gain: 0.25, decay: 2.5 },
        { ratio: 2.0, gain: 0.2, decay: 1.8 },
        { ratio: 2.6, gain: 0.15, decay: 1.2 },
        { ratio: 3.2, gain: 0.1, decay: 0.8 },
        { ratio: 4.2, gain: 0.05, decay: 0.5 },
      ];

      partials.forEach((p) => {
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(baseFreq * p.ratio, now);

        gainNode.gain.setValueAtTime(p.gain, now);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);

        osc.connect(gainNode);
        gainNode.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + p.decay);
      });
    } catch (err) {
      console.warn("Audio Context blocked or unsupported:", err);
    }
  };

  const handleClick = () => {
    playBellSound();
    setIsGlowing(true);
    setTimeout(() => setIsGlowing(false), 1500);

    const id = Date.now();
    setRipples((prev) => [...prev, id]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((rId) => rId !== id));
    }, 1200);
  };

  return (
    <motion.button
      onClick={handleClick}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.85 }}
      style={{
        position: 'relative',
        background: 'var(--glass)',
        backdropFilter: 'blur(8px)',
        border: '1px solid var(--border)',
        outline: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 40,
        height: 40,
        borderRadius: '50%',
        color: 'var(--gold)',
        fontSize: '1.3rem',
        cursor: 'none',
        overflow: 'visible',
        boxShadow: isGlowing ? '0 0 20px var(--gold-glow)' : 'none',
        transition: 'box-shadow 0.4s ease, border-color 0.3s ease',
        borderColor: isGlowing ? 'var(--gold)' : 'var(--border)',
      }}
      title="Tap for a divine blessing chime"
    >
      <motion.div
        animate={{
          rotate: [0, -12, 12, -12, 12, 0],
        }}
        transition={{
          repeat: Infinity,
          repeatDelay: 5,
          duration: 0.8,
        }}
      >
        🔔
      </motion.div>

      {/* Ripple Rings */}
      <AnimatePresence>
        {ripples.map((id) => (
          <motion.span
            key={id}
            initial={{ scale: 0.6, opacity: 0.9 }}
            animate={{ scale: 2.8, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              border: '1.5px solid var(--gold)',
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />
        ))}
      </AnimatePresence>
    </motion.button>
  );
}
