'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: 'solid' | 'outline';
  className?: string;
}

const Button = ({
  href,
  onClick,
  children,
  variant = 'solid',
  className = '',
}: ButtonProps) => {
  const baseStyles =
    'px-8 py-3 text-sm font-light tracking-wider uppercase transition-all duration-300';

  const variants = {
    solid: 'bg-primary-gold text-primary-bg hover:bg-primary-text hover:text-primary-bg',
    outline:
      'border border-primary-gold text-primary-gold hover:bg-primary-gold hover:text-primary-bg',
  };

  const Component = (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );

  if (href) {
    return <Link href={href}>{Component}</Link>;
  }

  return Component;
};

export default Button;
