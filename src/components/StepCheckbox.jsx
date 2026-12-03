import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, ArrowLeft, Lock } from 'lucide-react';
import { triggerRealisticConfetti } from '../utils/confetti';

export default function StepCheckbox({
  label,
  sublabel,
  onNext,
  onPrev,
  prevTitle = "Kembali ke Halaman Sebelumnya",
  isLastStep = false,
  disabled = false,
}) {
  const [checked, setChecked] = useState(false);

  const handleCheck = () => {
    if (disabled || checked) return;
    setChecked(true);
    triggerRealisticConfetti();
    setTimeout(() => {
      if (onNext) onNext();
      setChecked(false);
    }, 450);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCheck();
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto mt-7 sm:mt-10 pt-5 sm:pt-6 border-t border-rose-200/60 flex flex-col items-center px-1">
      <motion.div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled}
        onKeyDown={handleKey}
        whileHover={disabled ? undefined : { scale: 1.02 }}
        whileTap={disabled ? undefined : { scale: 0.98 }}
        onClick={handleCheck}
        className={`w-full flex items-center justify-between gap-3 sm:gap-4 p-3.5 sm:p-5 rounded-2xl border-2 transition-all shadow-md select-none ${
          disabled
            ? 'cursor-not-allowed bg-white/60 text-gray-500 border-gray-200 shadow-none'
            : checked
              ? 'cursor-pointer bg-rose-500 text-white border-rose-400 glow-rose'
              : 'cursor-pointer bg-white/95 text-gray-800 border-rose-300/80 hover:border-rose-500 hover:bg-rose-50/70 glow-rose glow-rose-pulse'
        }`}
      >
        <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
          <div
            className={`w-7 h-7 sm:w-8 sm:h-8 shrink-0 rounded-xl flex items-center justify-center border-2 transition-all duration-300 ${
              disabled
                ? 'bg-gray-100 border-gray-300 text-gray-400'
                : checked
                  ? 'bg-white text-rose-500 border-white rotate-6 scale-110 shadow-sm'
                  : 'bg-rose-50 border-rose-300 text-transparent'
            }`}
          >
            {disabled ? <Lock className="w-4 h-4" /> : <Check className="w-5 h-5 stroke-[3]" />}
          </div>

          <div className="text-left min-w-0">
            <p className="text-sm sm:text-base font-bold leading-tight break-words">{label}</p>
            {sublabel && (
              <p
                className={`text-xs mt-0.5 leading-snug break-words ${
                  disabled ? 'text-gray-400' : checked ? 'text-white/90 font-medium' : 'text-rose-700/70'
                }`}
              >
                {sublabel}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className={`hidden sm:inline text-xs font-bold ${disabled ? 'text-gray-400' : 'text-rose-600'}`}>
            {isLastStep ? 'Ulangi' : 'Next'}
          </span>
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm ${
              disabled ? 'bg-gray-100 text-gray-400' : 'bg-rose-100 text-rose-600 glow-rose-soft'
            }`}
          >
            <ArrowRight className={`w-4 h-4 transition-transform ${checked ? 'translate-x-1' : ''}`} />
          </div>
        </div>
      </motion.div>

      {onPrev && (
        <div className="w-full mt-3 flex justify-start px-1">
          <motion.button
            onClick={onPrev}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 hover:text-rose-900 bg-white/85 hover:bg-white border border-rose-200 glow-rose-soft py-2 px-4 rounded-full transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{prevTitle}</span>
          </motion.button>
        </div>
      )}
    </div>
  );
}
