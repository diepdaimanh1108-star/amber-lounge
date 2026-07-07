'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { Element } from '@/lib/data/elements';

interface CrystalCardProps {
  element: Element;
  index: number;
}

const CrystalCard = ({ element, index }: CrystalCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const accentColors: Record<string, string> = {
    kim: '#F5F5F0',
    moc: '#2D5A4A',
    thuy: '#1A3A52',
    hoa: '#A83860',
    tho: '#B8860B',
  };

  const accentColor = accentColors[element.id.toLowerCase()];

  return (
    <Link href={`/${element.id.toLowerCase()}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative group cursor-pointer"
      >
        {/* Card background */}
        <motion.div
          className="relative w-full aspect-square rounded-lg overflow-hidden bg-black border border-gray-800"
          animate={{
            borderColor: isHovered ? accentColor : '#333333',
            boxShadow: isHovered
              ? `0 0 30px ${accentColor}40`
              : '0 0 0px transparent',
          }}
          transition={{ duration: 0.3 }}
        >
          {/* Crystal shape */}
          <motion.div
            className="w-full h-full flex items-center justify-center text-6xl"
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.3 }}
          >
            💎
          </motion.div>
        </motion.div>

        {/* Card content */}
        <div className="mt-6 space-y-2">
          <h3
            className="font-serif text-2xl font-light tracking-wider"
            style={{ color: accentColor }}
          >
            {element.name}
          </h3>
          <p className="text-primary-gray text-sm font-light">
            {element.heading}
          </p>
        </div>
      </motion.div>
    </Link>
  );
};

export default CrystalCard;
