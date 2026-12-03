import React, { useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { pages } from '../data/content';
import { siteConfig } from '../data/config';
import { triggerHeartConfetti, triggerRealisticConfetti } from '../utils/confetti';
import StepCheckbox from './StepCheckbox';

export default function FinalMoment({ onPrev, onRestart }) {
  const content = pages.finale;

  // Confetti hati saat halaman penutup muncul
  useEffect(() => {
    const id = setTimeout(triggerHeartConfetti, 500);
    return () => clearTimeout(id);
  }, []);

  const stars = useMemo(
    () =>
      Array.from({ length: 10 }).map((_, i) => ({
        id: i,
        left: `${6 + ((i * 37) % 88)}%`,
        top: `${4 + ((i * 53) % 90)}%`,
        size: 12 + ((i * 7) % 14),
        delay: (i % 5) * 0.6,
      })),
    []
  );

  return (
    <section className="relative min-h-[calc(100dvh-6rem)] flex flex-col items-center justify-center py-6 sm:py-12 px-3.5 sm:px-4 z-10 w-full max-w-3xl mx-auto text-center overflow-hidden">
      {stars.map((s) => (
        <motion.span
          key={s.id}
          aria-hidden="true"
          className="absolute text-amber-400 pointer-events-none"
          style={{ left: s.left, top: s.top }}
          animate={{ opacity: [0.15, 0.9, 0.15], scale: [0.8, 1.25, 0.8], rotate: [0, 25, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, delay: s.delay }}
        >
          <Sparkles style={{ width: s.size, height: s.size }} />
        </motion.span>
      ))}

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-6">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold text-rose-700 bg-rose-100/80 border border-rose-300/80 glow-rose-soft mb-3">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>{content.tag}</span>
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="glass-card rounded-3xl p-6 sm:p-12 max-w-lg w-full relative overflow-hidden"
      >
        <div className="absolute -top-16 -left-16 w-48 h-48 bg-rose-400/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-pink-400/25 rounded-full blur-3xl pointer-events-none" />

        <motion.div
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-16 h-16 mx-auto rounded-full bg-gradient-to-tr from-rose-500 to-pink-500 text-white flex items-center justify-center glow-rose mb-5"
        >
          <Heart className="w-8 h-8 fill-white" />
        </motion.div>

        <h2 className="font-serif text-[26px] sm:text-4xl font-bold text-gray-900 mb-1 leading-tight">{content.title}</h2>
        <p className="font-script text-xl sm:text-2xl text-rose-600 mb-5 leading-snug break-words text-rose-glow">{siteConfig.girlfriendName}</p>

        <div className="space-y-3 text-sm sm:text-base text-gray-700 leading-relaxed">
          {content.lines.map((l, i) => (
            <p key={i}>{l}</p>
          ))}
        </div>

        <p className="mt-6 font-serif italic text-rose-700 text-base sm:text-lg text-rose-glow">{content.closingLine}</p>

        <button
          type="button"
          onClick={() => {
            triggerHeartConfetti();
            triggerRealisticConfetti();
          }}
          className="mt-6 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-rose-700 bg-rose-100/80 hover:bg-rose-100 border border-rose-300 glow-rose-soft transition-colors"
        >
          <Heart className="w-3.5 h-3.5 fill-rose-600 text-rose-600" />
          <span>{content.moreHearts}</span>
        </button>
      </motion.div>

      <StepCheckbox
        label={content.restartLabel}
        sublabel={content.restartSublabel}
        isLastStep={true}
        onNext={onRestart}
        onPrev={onPrev}
        prevTitle={content.prevLabel}
      />
    </section>
  );
}
