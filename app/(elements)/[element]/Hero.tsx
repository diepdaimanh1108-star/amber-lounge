'use client';

import { motion } from 'framer-motion';
import type { Element } from '@/lib/data/elements';

interface HeroProps {
  element: Element;
}

const Hero = ({ element }: HeroProps) => {
  const accentColors: Record<string, string> = {
    kim: '#F5F5F0',
    moc: '#2D5A4A',
    thuy: '#1A3A52',
    hoa: '#A83860',
    tho: '#B8860B',
  };

  const backgroundGradients: Record<string, string> = {
    kim: 'linear-gradient(135deg, rgba(245, 245, 240, 0.05) 0%, rgba(0, 0, 0, 0.1) 100%)',
    moc: 'linear-gradient(135deg, rgba(45, 90, 74, 0.05) 0%, rgba(0, 0, 0, 0.1) 100%)',
    thuy: 'linear-gradient(135deg, rgba(26, 58, 82, 0.05) 0%, rgba(0, 0, 0, 0.1) 100%)',
    hoa: 'linear-gradient(135deg, rgba(168, 56, 96, 0.05) 0%, rgba(0, 0, 0, 0.1) 100%)',
    tho: 'linear-gradient(135deg, rgba(184, 134, 11, 0.05) 0%, rgba(0, 0, 0, 0.1) 100%)',
  };

  const accentColor = accentColors[element.id.toLowerCase()];
  const bgGradient = backgroundGradients[element.id.toLowerCase()];

  return (
    <section
      className="relative min-h-screen flex items-center justify-center bg-primary-bg overflow-hidden pt-20"
      style={{ backgroundImage: bgGradient }}
    >
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at center, ${accentColor}10 0%, transparent 70%)`,
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 text-center px-6 max-w-3xl mx-auto"
      >
        <div className="mb-12">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="inline-block"
          >
            <div
              className="w-40 h-40 rounded-full border-2 flex items-center justify-center text-7xl"
              style={{
                borderColor: accentColor,
                boxShadow: `0 0 50px ${accentColor}30`,
              }}
            >
              💎
            </div>
          </motion.div>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-serif text-7xl md:text-8xl font-light mb-6 tracking-wider"
        >
          {element.name}
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-serif text-3xl md:text-4xl font-light"
          style={{ color: accentColor }}
        >
          {element.heading}
        </motion.h2>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="text-center text-primary-gray text-sm">
          <p>Scroll to discover</p>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
