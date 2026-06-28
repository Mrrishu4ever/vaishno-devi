import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [trail, setTrail] = useState([]);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 35, stiffness: 350, mass: 0.3 };
  const ringSpringX = useSpring(cursorX, springConfig);
  const ringSpringY = useSpring(cursorY, springConfig);

  // Slower outer ring for layered effect
  const outerConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const outerSpringX = useSpring(cursorX, outerConfig);
  const outerSpringY = useSpring(cursorY, outerConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.interactive') ||
        target.closest('.gang-card-wrapper') ||
        target.closest('.mi-card') ||
        target.closest('.tl-item') ||
        target.closest('.nav-link');

      setHovered(!!isInteractive);
    };

    const handleMouseDown = () => setClicked(true);
    const handleMouseUp = () => setClicked(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Core Dot */}
      <motion.div
        style={{
          position: 'fixed',
          left: cursorX,
          top: cursorY,
          width: hovered ? 6 : 8,
          height: hovered ? 6 : 8,
          borderRadius: '50%',
          backgroundColor: 'var(--green)',
          pointerEvents: 'none',
          zIndex: 99999,
          transform: 'translate(-50%, -50%)',
          mixBlendMode: 'difference',
        }}
        animate={{
          scale: clicked ? 0.6 : 1,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 25 }}
      />

      {/* Inner Ring */}
      <motion.div
        style={{
          position: 'fixed',
          left: ringSpringX,
          top: ringSpringY,
          borderRadius: '50%',
          borderStyle: 'solid',
          pointerEvents: 'none',
          zIndex: 99998,
          transform: 'translate(-50%, -50%)',
        }}
        animate={{
          width: hovered ? 60 : clicked ? 22 : 32,
          height: hovered ? 60 : clicked ? 22 : 32,
          opacity: hovered ? 0.5 : 0.8,
          borderWidth: hovered ? '2px' : '1.5px',
          borderColor: hovered ? 'var(--gold)' : 'var(--green)',
          backgroundColor: hovered ? 'rgba(196, 154, 60, 0.06)' : 'transparent',
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      />
    </>
  );
}
