'use client';

import { motion } from 'framer-motion';
import type { Element } from '@/lib/data/elements';

interface ReminderProps {
  element: Element;
}

const Reminder = ({ element }: ReminderProps) => {
  const accentColors: Record<string, string> = {
    kim: '#F5F5F0',
    moc: '#2D5A4A',
    thuy: '#1A3A52',
    hoa: '#A83860',
    tho: '#B8860B',
  };

  const accentColor = accentColors[element.id.toLowerCase()];

  return (
    <section className="relative py-32 px-6 bg-primary-bg border-t border-primary-gold/10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div
            className="inline-block px-8 py-12 border border-gray-700 rounded-lg mb-8"
            style={{
              borderColor: accentColor,
              boxShadow: `inset 0 0 30px ${accentColor}10`,
            }}
          >
            <p className="font-serif text-2xl md:text-3xl font-light" style={{ color: accentColor }}>
              {element.reminder}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Reminder;
