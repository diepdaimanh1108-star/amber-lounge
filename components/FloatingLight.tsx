'use client';

import { motion } from 'framer-motion';

interface FloatingLightProps {
  delay: number;
  position: { x: string; y: string };
}

const FloatingLight = ({ delay, position }: FloatingLightProps) => {
  return (
    <motion.div
      className="absolute w-96 h-96 rounded-full blur-3xl opacity-20"
      style={{
        background: 'radial-gradient(circle, #C8A86B 0%, transparent 70%)',
        left: position.x,
        top: position.y,
      }}
      animate={{
        y: [0, -30, 0],
        x: [0, 15, 0],
      }}
      transition={{
        duration: 6,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
};

export default FloatingLight;
