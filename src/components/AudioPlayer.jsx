import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { birthdayAudio } from '../utils/birthdayAudio';
import { siteConfig } from '../data/config';

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      birthdayAudio.init(siteConfig.audioUrl || '/audio.mp3', audioRef.current);
    } else {
      birthdayAudio.init(siteConfig.audioUrl || '/audio.mp3');
    }

    const unsubscribe = birthdayAudio.subscribe((state) => {
      setIsPlaying(state.isPlaying);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const handleToggle = () => {
    birthdayAudio.toggle();
  };

  return (
    <div className="fixed top-3.5 right-3.5 sm:top-5 sm:right-5 z-50 flex items-center">
      {/* Native HTML5 Audio Tag embedded directly in DOM with iOS Safari support */}
      <audio
        id="bg-music-player"
        ref={audioRef}
        src={siteConfig.audioUrl || '/audio.mp3'}
        preload="auto"
        loop
        playsInline
        webkit-playsinline="true"
      />

      <motion.button
        type="button"
        onClick={handleToggle}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className={`relative flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full shadow-lg border transition-all duration-300 cursor-pointer ${
          isPlaying
            ? 'bg-rose-500 text-white border-rose-300 glow-rose glow-rose-pulse'
            : 'bg-white/90 text-rose-600 border-rose-200 glow-rose-soft hover:bg-rose-50'
        }`}
        title={isPlaying ? "Jeda Musik" : "Putar Musik"}
        aria-label="Toggle Musik"
      >
        {isPlaying ? (
          <>
            <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 z-10" />
            <span className="absolute inset-0 rounded-full bg-rose-400 animate-ping opacity-25"></span>
          </>
        ) : (
          <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
        )}
      </motion.button>
    </div>
  );
}
