'use client';

import { motion } from 'framer-motion';
import type { Element } from '@/lib/data/elements';

interface StoryProps {
  element: Element;
}

const Story = ({ element }: StoryProps) => {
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
      <div className="max-w-4xl mx-auto">
        {/* Element Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p
            className="font-serif text-lg font-light tracking-widest uppercase mb-4"
            style={{ color: accentColor }}
          >
            ELEMENT {element.id === 'kim' ? 'I' : element.id === 'moc' ? 'II' : element.id === 'thuy' ? 'III' : element.id === 'hoa' ? 'IV' : 'V'}
          </p>
          <h1 className="font-serif text-6xl md:text-7xl font-light mb-6">
            {element.name}
          </h1>
          <h2 className="font-serif text-3xl md:text-4xl font-light" style={{ color: accentColor }}>
            {element.heading}
          </h2>
        </motion.div>

        {/* Story Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="prose prose-invert max-w-none"
        >
          <div className="space-y-8 text-center">
            {element.story.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="font-serif text-lg md:text-xl font-light leading-relaxed text-primary-text">
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Story;
