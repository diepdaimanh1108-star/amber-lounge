'use client';

import { motion } from 'framer-motion';

const About = () => {
  return (
    <main className="relative bg-primary-bg">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h1 className="font-serif text-7xl md:text-8xl font-light mb-8">
            About Amber Lounge
          </h1>
          <p className="font-serif text-2xl text-primary-gray font-light">
            A sanctuary for light, fragrance, and stillness.
          </p>
        </motion.div>
      </section>

      {/* Story */}
      <section className="relative py-32 px-6 bg-primary-bg">
        <div className="max-w-4xl mx-auto space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-light mb-8">Our Mission</h2>
            <p className="font-serif text-xl text-primary-gray font-light leading-relaxed mb-8">
              Amber Lounge creates premium crystal candles that transform living spaces into sanctuaries
              of peace. We believe that light, fragrance, and stillness are the essential materials of
              a beautiful life.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-12"
          >
            {[
              {
                title: 'Curated',
                description: 'Each candle is carefully crafted using the finest materials and inspired by nature.',
              },
              {
                title: 'Mindful',
                description: 'We believe in slow living and creating moments of stillness in our everyday lives.',
              },
              {
                title: 'Timeless',
                description: 'Inspired by the five elements, our designs celebrate the beauty of simplicity.',
              },
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="text-center"
              >
                <h3 className="font-serif text-2xl font-light mb-4 text-primary-gold">
                  {item.title}
                </h3>
                <p className="text-primary-gray font-light leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="relative py-32 px-6 bg-primary-bg border-t border-primary-gold/10">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl md:text-5xl font-light text-center mb-16"
          >
            Our Values
          </motion.h2>

          <div className="space-y-12">
            {[
              {
                title: 'Quality',
                description:
                  'We use only premium materials and sustainable practices in our production process.',
              },
              {
                title: 'Simplicity',
                description:
                  'Beauty lies in simplicity. Every design choice is intentional and minimal.',
              },
              {
                title: 'Sustainability',
                description:
                  'We are committed to protecting the environment and creating products that last.',
              },
            ].map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="flex gap-8 items-start"
              >
                <div className="text-primary-gold text-3xl flex-shrink-0">✨</div>
                <div>
                  <h3 className="font-serif text-2xl font-light mb-2">{value.title}</h3>
                  <p className="text-primary-gray font-light leading-relaxed">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
