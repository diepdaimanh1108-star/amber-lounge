'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { Element } from '@/lib/data/elements';

interface JournalProps {
  element: Element;
}

const Journal = ({ element }: JournalProps) => {
  const [journalEntry, setJournalEntry] = useState('');
  const [savedEntries, setSavedEntries] = useState<Array<{ date: string; text: string }>>([]);

  const accentColors: Record<string, string> = {
    kim: '#F5F5F0',
    moc: '#2D5A4A',
    thuy: '#1A3A52',
    hoa: '#A83860',
    tho: '#B8860B',
  };

  const accentColor = accentColors[element.id.toLowerCase()];
  const today = new Date().toISOString().split('T')[0];
  const storageKey = `amber-journal-${element.id}-${today}`;
  const allEntriesKey = `amber-journal-${element.id}-all`;

  // Load entries from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) setJournalEntry(saved);

    const allEntries = localStorage.getItem(allEntriesKey);
    if (allEntries) setSavedEntries(JSON.parse(allEntries));
  }, [storageKey, allEntriesKey]);

  // Save entry to localStorage
  const handleSave = () => {
    localStorage.setItem(storageKey, journalEntry);

    // Add to all entries
    const newEntry = { date: today, text: journalEntry };
    const allEntries = savedEntries.filter((e) => e.date !== today);
    allEntries.unshift(newEntry);
    localStorage.setItem(allEntriesKey, JSON.stringify(allEntries));
    setSavedEntries(allEntries);
  };

  const handleClear = () => {
    setJournalEntry('');
    localStorage.removeItem(storageKey);
  };

  return (
    <section className="relative py-32 px-6 bg-primary-bg">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="font-serif text-4xl md:text-5xl font-light text-center mb-4"
        >
          Today's Reflection
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center text-primary-gray mb-12"
        >
          {today}
        </motion.p>

        {/* Journal Prompt */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <p
            className="font-serif text-2xl font-light text-center mb-8"
            style={{ color: accentColor }}
          >
            {element.journalPrompt}
          </p>
        </motion.div>

        {/* Textarea */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6"
        >
          <textarea
            value={journalEntry}
            onChange={(e) => setJournalEntry(e.target.value)}
            placeholder="Write your thoughts here..."
            className="w-full h-64 bg-black border border-gray-700 rounded-lg p-6 text-primary-text font-light placeholder-primary-gray/50 focus:outline-none focus:border-primary-gold/50 transition-colors"
            style={{
              borderColor: journalEntry ? accentColor : '#333333',
            }}
          />
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center gap-4 mb-16"
        >
          <button
            onClick={handleSave}
            className="px-8 py-3 border border-primary-gold text-primary-gold hover:bg-primary-gold hover:text-primary-bg transition-all duration-300 font-light uppercase tracking-wider text-sm"
          >
            Save Entry
          </button>
          <button
            onClick={handleClear}
            className="px-8 py-3 border border-primary-gray text-primary-gray hover:bg-primary-gray hover:text-primary-bg transition-all duration-300 font-light uppercase tracking-wider text-sm"
          >
            Clear
          </button>
        </motion.div>

        {/* Previous Entries */}
        {savedEntries.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="border-t border-primary-gold/10 pt-12"
          >
            <h3 className="font-serif text-2xl font-light mb-8 text-center">
              Previous Reflections
            </h3>
            <div className="space-y-6 max-h-96 overflow-y-auto">
              {savedEntries.map((entry, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="bg-black/50 border border-gray-700/50 rounded-lg p-6"
                >
                  <p className="text-sm text-primary-gray mb-3">{entry.date}</p>
                  <p className="font-light text-primary-text line-clamp-3">{entry.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Journal;
