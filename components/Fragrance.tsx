'use client';

import { motion } from 'framer-motion';
import type { Element } from '@/lib/data/elements';

interface FragranceProps {
  element: Element;
}

const Fragrance = ({ element }: FragranceProps) => {
  const accentColors: Record<string, string> = {
    kim: '#F5F5F0',
    moc: '#2D5A4A',
    thuy: '#1A3A52',
    hoa: '#A83860',
    tho: '#B8860B',
  };

  const accentColor = accentColors[element.id.toLowerCase()];

  return (
    <section className="relative py-32 px-6 bg-primary-bg">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="font-serif text-4xl md:text-5xl font-light text-center mb-16"
        >
          Fragrance Notes
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {element.fragrance.map((note, idx) => (
            <motion.div
              key={note}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="flex items-start gap-4"
            >
              <div
                className="w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center border border-gray-700"
                style={{
                  borderColor: accentColor,
                  boxShadow: `0 0 15px ${accentColor}20`,
                }}
              >
                <span className="text-lg">🌿</span>
              </div>
              <div>
                <p className="font-serif text-xl font-light" style={{ color: accentColor }}>
                  {note}
                </p>
                <p className="text-primary-gray text-sm font-light mt-1">
                  Top note
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Fragrance;
