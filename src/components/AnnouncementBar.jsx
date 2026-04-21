import React from 'react';
import { motion } from 'framer-motion';

const AnnouncementBar = ({ announcements = [] }) => {
  if (!announcements.length) return null;

  // Duplicate the announcements array to create a seamless loop
  const displayAnnouncements = [...announcements, ...announcements, ...announcements];

  return (
    <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white overflow-hidden py-3 shadow-md relative group">
      {/* 
        This wrapper is slightly tricky. We use framer-motion to continuously scroll the content. 
        Using purely CSS keyframes is also an option, but with framer-motion we can easily add hover states to pause.
      */}
      <div className="flex w-full overflow-hidden">
        <motion.div
          className="flex whitespace-nowrap min-w-max items-center gap-12 px-6"
          animate={{ x: [0, -1000] }} // Very basic fallback
          initial={{ x: 0 }}
          style={{
            // CSS Fallback for infinite scroll if framer-motion approach proves clunky
            animation: 'scroll-left 25s linear infinite',
          }}
        >
          {displayAnnouncements.map((announcement, index) => (
            <div key={index} className="flex items-center gap-3 font-medium text-sm md:text-base cursor-default hover:text-cyan-100 transition-colors">
              <span className="text-xl">📢</span>
              <span>{announcement}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <style dangerouslySetInnerHTML={{__html:`
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .group:hover .flex > motion\\.div,
        .group:hover div[style*="scroll-left"] {
          animation-play-state: paused !important;
        }
      `}} />
    </div>
  );
};

export default AnnouncementBar;
