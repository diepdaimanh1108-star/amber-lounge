'use client';

import { elements } from '@/lib/data/elements';
import CrystalCard from './CrystalCard';

const Collection = () => {
  return (
    <section id="collection" className="relative py-32 px-6 bg-primary-bg">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="font-serif text-5xl md:text-6xl font-light tracking-wider mb-4">
            THE FIVE ELEMENTS
          </h2>
          <p className="font-serif text-xl md:text-2xl font-light text-primary-gold">
            Hôm nay bạn đang cần điều gì?
          </p>
        </div>

        {/* Crystal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {elements.map((element, idx) => (
            <CrystalCard key={element.id} element={element} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collection;
