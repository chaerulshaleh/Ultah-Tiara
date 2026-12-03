import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FloatingHearts from './components/FloatingHearts';
import AudioPlayer from './components/AudioPlayer';
import HalamanPertama from './components/HalamanPertama';
import HalamanKeDUA, { CANDLE_COUNT } from './components/HalamanKeDUA';
import GaleriPhoto from './components/GaleriPhoto';
import HadiahTerakhir from './components/HadiahTerakhir';
import HalamanTerakhir from './components/HalamanTerakhir';
import { theme } from './data/theme';

export default function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [direction, setDirection] = useState(1);
  // State 23 lilin (true = menyala). Dipegang di sini agar tidak hilang saat pindah halaman.
  const [candles, setCandles] = useState(() => Array(CANDLE_COUNT).fill(true));

  const goToStep = (step) => {
    setDirection(step > currentStep ? 1 : -1);
    setCurrentStep(step);
    window.scrollTo(0, 0);
  };

  const nextStep = () => {
    if (currentStep >= 5) return;
    // Pengaman: halaman 2 tidak bisa dilewati selama masih ada lilin menyala
    if (currentStep === 2 && candles.some(Boolean)) return;
    goToStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) {
      goToStep(currentStep - 1);
    }
  };

  const restart = () => {
    setCandles(Array(CANDLE_COUNT).fill(true));
    goToStep(1);
  };

  // Silky-smooth hardware-accelerated transition variants
  const pageVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 35 : -35,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.28,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    exit: (dir) => ({
      x: dir > 0 ? -35 : 35,
      opacity: 0,
      transition: {
        duration: 0.18,
        ease: 'easeIn',
      },
    }),
  };

  return (
    <div className="relative min-h-screen min-h-[100dvh] bg-[#fff0f6] text-[#4A3B43] selection:bg-rose-200 selection:text-rose-900 overflow-x-clip flex flex-col justify-between">
      {/* Responsive Zero-Lag Background (Laptop & Mobile Optimized) */}
      <div
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
        style={{
          contain: 'paint',
          willChange: 'transform',
          transform: 'translateZ(0)',
        }}
        aria-hidden="true"
      >
        <img
          src={theme.mainBackground}
          alt="Couple Background"
          className="w-full h-full object-cover object-[center_28%] sm:object-[center_24%] transform-gpu"
          loading="eager"
          decoding="async"
          fetchpriority="high"
        />
        {/* Soft Romantic Veil Overlay: Menjaga kontras teks & kartu tetap tajam, 0 lag / 60-120fps */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#fff0f6]/80 via-[#fff0f6]/55 to-[#fff0f6]/80" />
        {/* Soft Deep-Rose Radial Glow Overlay (low opacity, does not cover image) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 18% 22%, rgba(214, 51, 108, 0.14) 0%, transparent 50%), radial-gradient(circle at 82% 76%, rgba(219, 58, 166, 0.12) 0%, transparent 52%)',
          }}
        />
      </div>

      {/* Ambient Floating Hearts Background */}
      <FloatingHearts />

      {/* Floating Audio Player (Top Right) */}
      <AudioPlayer />

      {/* Main Single Page View Container */}
      <main className="relative z-10 w-full flex-1 flex flex-col items-center justify-center pt-14 sm:pt-8 pb-8 sm:pb-12 overflow-x-clip">
        <AnimatePresence custom={direction} mode="wait">
          {currentStep === 1 && (
            <motion.div
              key="step-1"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full transform-gpu"
            >
              <HalamanPertama onNext={nextStep} isUnlocked={true} />
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              key="step-2"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full transform-gpu"
            >
              <HalamanKeDUA candles={candles} setCandles={setCandles} onNext={nextStep} onPrev={prevStep} />
            </motion.div>
          )}

          {currentStep === 3 && (
            <motion.div
              key="step-3"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full transform-gpu"
            >
              <GaleriPhoto onNext={nextStep} onPrev={prevStep} />
            </motion.div>
          )}

          {currentStep === 4 && (
            <motion.div
              key="step-4"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full transform-gpu"
            >
              <HadiahTerakhir onNext={nextStep} onPrev={prevStep} />
            </motion.div>
          )}

          {currentStep === 5 && (
            <motion.div
              key="step-5"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full transform-gpu"
            >
              <HalamanTerakhir onPrev={prevStep} onRestart={restart} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
