'use client';

import { motion } from 'framer-motion';
import type { Element } from '@/lib/data/elements';

interface MoodProps {
  element: Element;
}

const Mood = ({ element }: MoodProps) => {
  const accentColors: Record<string, string> = {
    kim: '#F5F5F0',
    moc: '#2D5A4A',
    thuy: '#1A3A52',
    hoa: '#A83860',
    tho: '#B8860B',
  };

  const accentColor = accentColors[element.id.toLowerCase()];

  return (
    <section className="relative py-32 px-6 bg-primary-bg border-y border-primary-gold/10">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="font-serif text-4xl md:text-5xl font-light text-center mb-16"
        >
          The Mood
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {element.mood.map((mood, idx) => (
            <motion.div
              key={mood}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="text-center"
            >
              <div
                className="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center border border-gray-700"
                style={{
                  borderColor: accentColor,
                  boxShadow: `0 0 20px ${accentColor}20`,
                }}
              >
                <span className="text-2xl">✨</span>
              </div>
              <p className="font-serif text-xl font-light" style={{ color: accentColor }}>
                {mood}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Mood;
