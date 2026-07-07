'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import Button from './Button';
import FloatingLight from './FloatingLight';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP animation for hero text
    const heroText = heroRef.current?.querySelectorAll('.hero-text-line');
    if (heroText) {
      gsap.fromTo(
        heroText,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power2.out',
        }
      );
    }
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center bg-primary-bg overflow-hidden pt-20"
    >
      {/* Floating lights background */}
      <div className="absolute inset-0 overflow-hidden">
        <FloatingLight delay={0} position={{ x: '20%', y: '30%' }} />
        <FloatingLight delay={0.5} position={{ x: '80%', y: '70%' }} />
        <FloatingLight delay={1} position={{ x: '50%', y: '20%' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-12"
        >
          <div className="w-32 h-32 mx-auto mb-8">
            {/* Crystal candle icon - SVG placeholder */}
            <div className="w-full h-full border border-primary-gold rounded-lg flex items-center justify-center">
              <span className="text-4xl">🔥</span>
            </div>
          </div>
        </motion.div>

        <div className="space-y-6 mb-12">
          <h1 className="hero-text-line font-serif text-5xl md:text-7xl font-light tracking-wider">
            Không phải mọi ánh sáng
          </h1>
          <h1 className="hero-text-line font-serif text-5xl md:text-7xl font-light tracking-wider">
            đều chỉ để thắp sáng căn phòng.
          </h1>
          <p className="hero-text-line font-serif text-2xl md:text-3xl font-light text-primary-gold">
            Có những ánh sáng được tạo ra để làm đẹp một khoảnh khắc.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Button href="/#collection" variant="outline">
            Khám phá bộ sưu tập
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="text-center text-primary-gray text-sm">
          <p>Scroll to explore</p>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
