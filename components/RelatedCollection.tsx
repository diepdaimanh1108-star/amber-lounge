'use client';

import { motion } from 'framer-motion';
import { elements } from '@/lib/data/elements';
import CrystalCard from '@/components/CrystalCard';

interface RelatedCollectionProps {
  currentElementId: string;
}

const RelatedCollection = ({ currentElementId }: RelatedCollectionProps) => {
  const relatedElements = elements.filter((e) => e.id !== currentElementId);

  return (
    <section className="relative py-32 px-6 bg-primary-bg">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="font-serif text-4xl md:text-5xl font-light text-center mb-16"
        >
          Explore More
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {relatedElements.map((element, idx) => (
            <CrystalCard key={element.id} element={element} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedCollection;
