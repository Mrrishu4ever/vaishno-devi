import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Gang from './components/Gang';
import Timeline from './components/Timeline';
import Gallery from './components/Gallery';
import Memories from './components/Memories';
import './App.css';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* Premium custom cursor */}
      <CustomCursor />

      {/* Cinematic Loader */}
      <AnimatePresence mode="wait">
        {loading && (
          <Loader onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Content with stagger reveal */}
      <AnimatePresence>
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
          >
            <Navbar />

            <main style={{ flexGrow: 1 }}>
              <Hero />
              <Gang />
              <Timeline />
              <Gallery />
              <Memories />
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
