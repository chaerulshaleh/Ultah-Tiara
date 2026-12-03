import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Gift, Sparkles } from 'lucide-react';
import { triggerRealisticConfetti } from '../utils/confetti';
import { birthdayAudio } from '../utils/birthdayAudio';
import { siteConfig } from '../data/config';
import { pages } from '../data/content';
import HoldHeartButton from './HoldHeartButton';

export default function BirthdayWelcome({ onNext }) {
  const content = pages.welcome;
  const [triggered, setTriggered] = useState(false);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const trigger = () => {
    if (triggered) return;
    setTriggered(true);
    birthdayAudio.play().catch(() => {});
    timers.current.push(setTimeout(triggerRealisticConfetti, 100));
    timers.current.push(setTimeout(() => onNext && onNext(), 700));
  };

  return (
    <section className="relative min-h-[calc(100dvh-6rem)] flex flex-col items-center justify-center px-3.5 sm:px-4 z-10 w-full">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="glass-card rounded-3xl max-w-sm w-full mx-auto px-5 sm:px-8 py-8 sm:py-10 text-center relative overflow-hidden"
      >
        {/* Sparkle dekoratif */}
        {[
          { top: '14px', left: '18px', d: 0 },
          { top: '30px', right: '22px', d: 0.8 },
          { bottom: '110px', left: '14px', d: 1.4 },
        ].map((s, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            className="absolute text-amber-400 pointer-events-none"
            style={{ top: s.top, left: s.left, right: s.right, bottom: s.bottom }}
            animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8], rotate: [0, 20, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: s.d }}
          >
            <Sparkles className="w-4 h-4" />
          </motion.span>
        ))}

        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5, type: 'spring', stiffness: 180 }}
          className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-rose-500 to-pink-500 flex items-center justify-center glow-rose mb-6"
        >
          <Gift className="w-9 h-9 text-white" strokeWidth={1.8} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="font-serif text-2xl sm:text-3xl font-bold text-gray-900 leading-snug mb-3"
        >
          {content.headlineTop}
          <br />
          <span className="font-script text-rose-600 text-[26px] sm:text-3xl font-normal inline-block break-words max-w-full leading-snug text-rose-glow">
            {siteConfig.girlfriendName}! 💕
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-sm text-gray-800 font-medium leading-relaxed mb-8 max-w-xs mx-auto"
        >
          {content.subtitle}
        </motion.p>

        {/* Tombol tahan hati (pengganti slider) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <HoldHeartButton
            onComplete={trigger}
            label={content.sliderLabel}
            hint={content.sliderHint}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}