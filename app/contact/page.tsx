'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const Contact = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-primary-bg py-20 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-serif text-6xl md:text-7xl font-light mb-8"
        >
          Get in Touch
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-xl text-primary-gray mb-12"
        >
          We'd love to hear from you. Send us a message.
        </motion.p>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6 max-w-md mx-auto"
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full bg-black border border-gray-700 rounded-lg px-6 py-4 text-primary-text font-light placeholder-primary-gray/50 focus:outline-none focus:border-primary-gold/50 transition-colors"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full bg-black border border-gray-700 rounded-lg px-6 py-4 text-primary-text font-light placeholder-primary-gray/50 focus:outline-none focus:border-primary-gold/50 transition-colors"
          />

          <textarea
            placeholder="Your Message"
            rows={6}
            className="w-full bg-black border border-gray-700 rounded-lg px-6 py-4 text-primary-text font-light placeholder-primary-gray/50 focus:outline-none focus:border-primary-gold/50 transition-colors resize-none"
          />

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full px-8 py-3 border border-primary-gold text-primary-gold hover:bg-primary-gold hover:text-primary-bg transition-all duration-300 font-light uppercase tracking-wider text-sm rounded-lg"
          >
            Send Message
          </motion.button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 pt-16 border-t border-primary-gold/20"
        >
          <p className="text-primary-gray mb-6">Or reach us directly:</p>
          <a
            href="mailto:hello@amberlounge.com"
            className="text-primary-gold hover:text-primary-text transition-colors font-light text-lg"
          >
            hello@amberlounge.com
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
