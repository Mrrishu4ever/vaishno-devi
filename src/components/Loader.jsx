import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function Loader({ onComplete }) {
  const canvasRef = useRef(null);
  const [typedText, setTypedText] = useState('');
  const [showSub, setShowSub] = useState(false);
  const [progressWidth, setProgressWidth] = useState(0);
  const [phase, setPhase] = useState(0); // 0=typing, 1=glow, 2=exit

  const fullText = "Vaishno Devi 2025";

  // Typewriter effect
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, index + 1));
      index++;
      if (index >= fullText.length) {
        clearInterval(interval);
        setTimeout(() => {
          setShowSub(true);
          setProgressWidth(100);
          setPhase(1);
        }, 300);
      }
    }, 85);

    return () => clearInterval(interval);
  }, []);

  // Falling particles (cinematic version)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const colors = ['#3D6B4F', '#4E8A65', '#C49A3C', '#E07A5F', '#D4B896', '#59966D', '#E8BA5A'];
    const particles = Array.from({ length: 150 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: Math.random() * 1.2 + 0.3,
      size: Math.random() * 3.5 + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: Math.random() * 0.7 + 0.3,
      pulseSpeed: Math.random() * 0.02 + 0.01,
      pulsePhase: Math.random() * Math.PI * 2,
    }));

    let time = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.016;

      particles.forEach((p) => {
        p.x += p.vx + Math.sin(time * 0.5 + p.pulsePhase) * 0.3;
        p.y += p.vy;
        const pulse = Math.sin(time * p.pulseSpeed * 60 + p.pulsePhase) * 0.3 + 0.7;

        if (p.y > canvas.height + 10) {
          p.y = -10;
          p.x = Math.random() * canvas.width;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha * pulse;
        
        // Add glow effect
        ctx.shadowBlur = p.size * 3;
        ctx.shadowColor = p.color;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    const timeout = setTimeout(() => {
      setPhase(2);
      setTimeout(onComplete, 800);
    }, 4000);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      clearTimeout(timeout);
    };
  }, [onComplete]);

  return (
    <motion.div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: '#060A14',
        zIndex: 9990,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
      exit={{ 
        clipPath: 'circle(0% at 50% 50%)',
        opacity: 0,
      }}
      transition={{ duration: 1, ease: [0.77, 0, 0.175, 1] }}
    >
      {/* Background Canvas */}
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      />

      {/* Central Glow Orb */}
      <motion.div
        style={{
          position: 'absolute',
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(61, 107, 79, 0.15) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Om Symbol floating */}
      <motion.div
        style={{
          position: 'absolute',
          fontSize: '6rem',
          opacity: 0.04,
          zIndex: 0,
          userSelect: 'none',
        }}
        animate={{
          y: [-10, 10, -10],
          rotate: [-2, 2, -2],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        🕉️
      </motion.div>

      {/* Mountain silhouette SVG decoration */}
      <motion.svg
        viewBox="0 0 1440 200"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '200px',
          opacity: 0.06,
        }}
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 0.06 }}
        transition={{ duration: 2, delay: 0.5 }}
      >
        <path
          d="M0,200 L120,120 L240,160 L360,80 L480,140 L600,40 L720,100 L840,20 L960,90 L1080,50 L1200,110 L1320,60 L1440,130 L1440,200 Z"
          fill="rgba(89, 150, 109, 0.3)"
        />
        <path
          d="M0,200 L180,140 L300,170 L420,100 L540,150 L660,70 L780,120 L900,50 L1020,110 L1140,80 L1260,130 L1380,90 L1440,160 L1440,200 Z"
          fill="rgba(196, 154, 60, 0.2)"
        />
      </motion.svg>

      {/* Main Title — Cinematic Reveal */}
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
        <motion.h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.2rem, 6vw, 4.2rem)',
            fontWeight: 900,
            color: '#F7F3EE',
            letterSpacing: '0.06em',
            minHeight: '1.4em',
            textShadow: '0 0 60px rgba(61, 107, 79, 0.3)',
          }}
          animate={phase >= 1 ? {
            textShadow: [
              '0 0 60px rgba(61, 107, 79, 0.3)',
              '0 0 120px rgba(196, 154, 60, 0.4)',
              '0 0 60px rgba(61, 107, 79, 0.3)',
            ]
          } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {typedText}
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.6, repeat: Infinity }}
            style={{ color: 'var(--gold, #C49A3C)' }}
          >
            |
          </motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
          animate={showSub ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'var(--font-italic)',
            fontStyle: 'italic',
            fontSize: 'clamp(0.9rem, 2.5vw, 1.25rem)',
            color: '#C49A3C',
            marginTop: '0.8rem',
            letterSpacing: '0.15em',
          }}
        >
          ✦ Katra · Jammu & Kashmir · Feb 2025 ✦
        </motion.div>

        {/* Tag Line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={showSub ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.75rem',
            color: 'rgba(247, 243, 238, 0.35)',
            marginTop: '1.5rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
          }}
        >
          Brothers on a Sacred Mission
        </motion.div>
      </div>

      {/* Animated Progress Line */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: '4rem',
          width: 200,
          height: 2,
          backgroundColor: 'rgba(255, 255, 255, 0.06)',
          borderRadius: 10,
          overflow: 'hidden',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <motion.div
          style={{
            height: '100%',
            background: 'linear-gradient(90deg, transparent, #C49A3C, #3D6B4F, transparent)',
            borderRadius: 10,
          }}
          initial={{ width: '0%' }}
          animate={{ width: `${progressWidth}%` }}
          transition={{ duration: 3.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </motion.div>
    </motion.div>
  );
}
