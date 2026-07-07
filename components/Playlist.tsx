'use client';

import { motion } from 'framer-motion';

interface PlaylistProps {
  elementId: string;
  elementName: string;
}

const Playlist = ({ elementId, elementName }: PlaylistProps) => {
  // Spotify embed IDs for playlists (placeholder - replace with actual IDs)
  const playlistIds: Record<string, string> = {
    kim: '37i9dQZF1DX7xIcUVz9yYO', // Example playlist
    moc: '37i9dQZF1DXc3u9SJ96Xoa',
    thuy: '37i9dQZF1DX3YZ87ndXNWM',
    hoa: '37i9dQZF1DX1vqPO5e0z4U',
    tho: '37i9dQZF1EIaRjXeZfAVeb',
  };

  const playlistId = playlistIds[elementId.toLowerCase()] || playlistIds.kim;

  return (
    <section className="relative py-32 px-6 bg-primary-bg border-y border-primary-gold/10">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="font-serif text-4xl md:text-5xl font-light text-center mb-4"
        >
          Soundtrack
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center text-primary-gray mb-12"
        >
          Carefully curated for {elementName}
        </motion.p>

        {/* Spotify Embed */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <iframe
            src={`https://open.spotify.com/embed/playlist/${playlistId}?utm_source=generator`}
            width="100%"
            height="352"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="rounded-lg border border-gray-800 max-w-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Playlist;
