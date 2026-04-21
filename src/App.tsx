/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { EducationAndCerts } from './components/Education';
import { Footer } from './components/Footer';
import { SplashLoader } from './components/SplashLoader';
import { AnimatedBackground } from './components/AnimatedBackground';
import { WhatsAppButton } from './components/WhatsAppButton';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="relative min-h-screen text-slate-100 selection:bg-blue-500/30 font-sans">
      <AnimatePresence>
        {loading && (
          <SplashLoader onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative z-10"
        >
          <AnimatedBackground />
          <WhatsAppButton />
          <Navbar />
          <Hero />
          <Experience />
          <Skills />
          <EducationAndCerts />
          <Footer />
        </motion.div>
      )}
    </div>
  );
}
