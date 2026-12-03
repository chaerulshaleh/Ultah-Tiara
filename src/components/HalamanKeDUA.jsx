import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Wind, Heart, RotateCcw } from 'lucide-react';
import { triggerRealisticConfetti, triggerCandleBlownEffect } from '../utils/confetti';
import { siteConfig } from '../data/config';
import { pages } from '../data/content';
import StepCheckbox from './StepCheckbox';

export const CANDLE_COUNT = 23;

/**
 * State lilin (`candles`) disimpan di App supaya tidak ter-reset kalau
 * pengguna kembali dari halaman berikutnya, dan baru di-reset saat "Ulangi dari Awal".
 */
export default function MakeAWish({ candles, setCandles, onNext, onPrev }) {
  const content = pages.wish;

  const litCount = candles.filter(Boolean).length;
  const blownCount = CANDLE_COUNT - litCount;
  const isAllBlown = litCount === 0;

  const handleBlowCandle = (index) => {
    if (!candles[index]) return;
    const next = [...candles];
    next[index] = false;
    setCandles(next);
    if (next.every((c) => !c)) {
      setTimeout(triggerRealisticConfetti, 250);
    } else {
      triggerCandleBlownEffect();
    }
  };

  const handleTurnOffAll = () => {
    if (isAllBlown) return;
    setCandles(Array(CANDLE_COUNT).fill(false));
    triggerRealisticConfetti();
  };

  const handleLightAll = () => {
    setCandles(Array(CANDLE_COUNT).fill(true));
  };

  return (
    <section className="relative min-h-[calc(100dvh-6rem)] flex flex-col items-center justify-center py-6 sm:py-12 px-3 sm:px-4 z-10 w-full max-w-4xl mx-auto">
      <div className="max-w-3xl w-full mx-auto text-center">
        <div className="mb-5 sm:mb-6">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold text-rose-700 bg-rose-100/80 border border-rose-300/80 glow-rose-soft mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>{content.tag}</span>
          </span>
          <h2 className="font-serif text-[26px] sm:text-5xl font-bold text-gray-900 tracking-tight leading-tight">
            {content.title}
          </h2>
          <p className="mt-2.5 sm:mt-3 text-gray-900 text-xs sm:text-base max-w-lg mx-auto font-semibold leading-relaxed">
            {content.description}
          </p>
        </div>

        <div className="relative glass-card rounded-3xl p-4 sm:p-10 max-w-xl mx-auto shadow-xl">
          {/* Indikator */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-rose-700 pb-3.5 sm:pb-4 border-b border-rose-100 mb-5 sm:mb-6">
            <span>Usia Spesial: {siteConfig.age}</span>
            <span
              aria-live="polite"
              className={`px-2.5 py-1 rounded-full transition-colors ${
                isAllBlown ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
              }`}
            >
              {blownCount}/{CANDLE_COUNT} {content.counterSuffix}
            </span>
          </div>

          {/* 23 lilin */}
          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2.5 max-w-md mx-auto mb-6">
            {candles.map((isLit, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleBlowCandle(idx)}
                aria-label={isLit ? `Padamkan lilin ke-${idx + 1}` : `Lilin ke-${idx + 1} sudah padam`}
                className={`relative flex flex-col items-center justify-end w-10 h-[74px] sm:w-11 sm:h-20 p-1 rounded-xl transition-all ${
                  isLit
                    ? 'bg-rose-50/80 hover:bg-rose-100/80 border border-rose-200/80 shadow-sm active:scale-95 cursor-pointer'
                    : 'bg-gray-50 border border-gray-200 opacity-60 cursor-default'
                }`}
              >
                <div className="h-8 flex items-center justify-center mb-1">
                  {isLit ? (
                    <div className="relative candle-flame">
                      <div className="w-3.5 h-6 bg-gradient-to-t from-amber-500 via-orange-400 to-yellow-200 rounded-full blur-[1px]"></div>
                      <div className="absolute inset-x-1 bottom-0.5 top-2 bg-white rounded-full opacity-80"></div>
                    </div>
                  ) : (
                    <div key="smoke" className="smoke-puff text-gray-400 font-bold text-xs select-none">💨</div>
                  )}
                </div>
                <div
                  className={`w-3.5 h-8 rounded-t-sm rounded-b-md ${
                    idx % 2 === 0
                      ? 'bg-gradient-to-b from-rose-300 via-pink-400 to-rose-400'
                      : 'bg-gradient-to-b from-amber-200 via-amber-300 to-amber-400'
                  } shadow-inner flex items-center justify-center text-[9px] font-bold text-white/90`}
                >
                  {idx + 1}
                </div>
              </button>
            ))}
          </div>

          {/* Kue */}
          <div className="relative mx-auto max-w-sm mt-4 select-none">
            <div className="min-h-[2.75rem] bg-gradient-to-r from-rose-200 via-pink-100 to-rose-200 rounded-t-2xl border-t-4 border-rose-300 flex items-center justify-center shadow-md relative overflow-hidden px-3 pt-1.5 pb-2.5">
              <span className="font-script text-rose-700 text-sm sm:text-base font-bold tracking-wide leading-tight text-center break-words text-rose-glow">
                Happy {siteConfig.age}rd Birthday {siteConfig.girlfriendName}
              </span>
              <div className="absolute -bottom-1 inset-x-0 flex justify-between px-2">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} className="w-4 h-3 bg-white rounded-full shadow-sm"></div>
                ))}
              </div>
            </div>
            <div className="h-11 sm:h-12 bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 flex items-center justify-center text-white text-[11px] sm:text-xs font-semibold tracking-widest shadow-inner px-2 text-center">
              ✨ {siteConfig.birthDateLabel} ✨
            </div>
            <div className="min-h-[3.25rem] sm:h-14 bg-gradient-to-r from-rose-300 via-rose-200 to-rose-300 rounded-b-xl border-b-4 border-rose-400 flex items-center justify-center relative px-2 py-1.5">
              <div className="flex gap-1.5 sm:gap-2 items-center justify-center">
                <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-rose-600 fill-rose-600 animate-pulse" />
                <span className="text-[11px] sm:text-xs font-medium text-rose-900 leading-tight text-center">Untuk wanita paling manis dan lucu</span>
                <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-rose-600 fill-rose-600 animate-pulse" />
              </div>
            </div>
            <div className="h-3 w-4/5 mx-auto bg-gradient-to-r from-amber-200 via-white to-amber-200 rounded-full shadow-md mt-1 border border-amber-300"></div>
          </div>

          {/* Tombol Turn Off All / Light All Again (dua-duanya selalu ada) */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <motion.button
              type="button"
              onClick={handleTurnOffAll}
              disabled={isAllBlown}
              whileHover={isAllBlown ? undefined : { scale: 1.04 }}
              whileTap={isAllBlown ? undefined : { scale: 0.96 }}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-rose-700 bg-rose-100 hover:bg-rose-200/80 border border-rose-300 transition-all shadow-sm cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-rose-100 ${
                isAllBlown ? '' : 'glow-rose-soft'
              }`}
            >
              <Wind className="w-4 h-4" />
              <span>{content.turnOffAll}</span>
            </motion.button>
            <motion.button
              type="button"
              onClick={handleLightAll}
              disabled={litCount === CANDLE_COUNT}
              whileHover={litCount === CANDLE_COUNT ? undefined : { scale: 1.04 }}
              whileTap={litCount === CANDLE_COUNT ? undefined : { scale: 0.96 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 border border-gray-300 transition-all shadow-sm cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{content.lightAll}</span>
            </motion.button>
          </div>

          {/* Pesan khusus saat 23/23 */}
          <AnimatePresence>
            {isAllBlown && (
              <motion.div
                key="wish-done"
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
                className="mt-8 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-rose-50 via-pink-50 to-rose-50 border border-rose-200 shadow-md text-center"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-rose-500 text-white mb-2 glow-rose">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-gray-900">{content.doneTitle}</h3>
                <p className="mt-2 text-xs sm:text-sm text-rose-800 leading-relaxed">{content.doneText}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Tombol lanjut: terkunci sampai 23/23 */}
        <StepCheckbox
          label={content.nextLabel}
          sublabel={isAllBlown ? content.nextSublabel : content.lockedHint}
          onNext={onNext}
          onPrev={onPrev}
          prevTitle={content.prevLabel}
          disabled={!isAllBlown}
        />
      </div>
    </section>
  );
}
