'use client';

import { useEffect } from 'react';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Collection from '@/components/Collection';

export default function Home() {
  useEffect(() => {
    // Initialize Lenis smooth scroll
    const Lenis = require('lenis').default;
    const lenis = new Lenis();

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  return (
    <main className="relative">
      <Hero />
      <About />
      <Collection />
    </main>
  );
}
