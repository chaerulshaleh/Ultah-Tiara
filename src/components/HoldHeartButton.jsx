import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Heart, Check } from 'lucide-react';

const HOLD_MS = 1400;      // lama menahan sampai penuh (ubah kalau mau lebih cepat/lambat)
const DRAIN_MS = 400;      // kecepatan turun kalau dilepas
const R = 44;
const C = 2 * Math.PI * R;

export default function HoldHeartButton({ onComplete, label, hint }) {
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const [done, setDone] = useState(false);

  const raf = useRef(null);
  const last = useRef(0);
  const prog = useRef(0);
  const holdRef = useRef(false);
  const doneRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const tick = useCallback((now) => {
    const dt = Math.min(now - last.current, 50);
    last.current = now;
    prog.current = holdRef.current
      ? Math.min(1, prog.current + dt / HOLD_MS)
      : Math.max(0, prog.current - dt / DRAIN_MS);
    setProgress(prog.current);

    if (prog.current >= 1 && !doneRef.current) {
      doneRef.current = true;
      holdRef.current = false;
      setHolding(false);
      setDone(true);
      raf.current = null;
      if (navigator.vibrate) navigator.vibrate(40);
      onCompleteRef.current && onCompleteRef.current();
      return;
    }
    if (holdRef.current || prog.current > 0) {
      raf.current = requestAnimationFrame(tick);
    } else {
      raf.current = null;
    }
  }, []);

  const start = () => {
    if (doneRef.current) return;
    holdRef.current = true;
    setHolding(true);
    last.current = performance.now();
    if (!raf.current) raf.current = requestAnimationFrame(tick);
  };

  const stop = () => {
    holdRef.current = false;
    setHolding(false);
  };

  useEffect(() => () => raf.current && cancelAnimationFrame(raf.current), []);

  return (
    <div className="flex flex-col items-center select-none">
      <div className="relative w-28 h-28">
        {/* gelombang saat ditahan */}
        {holding &&
          [0, 1].map((i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="absolute inset-3 rounded-full border-2 border-rose-400/60 pointer-events-none"
              initial={{ scale: 1, opacity: 0.7 }}
              animate={{ scale: 1.7, opacity: 0 }}
              transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.5, ease: 'easeOut' }}
            />
          ))}

        <motion.button
          type="button"
          aria-label={label}
          onPointerDown={start}
          onPointerUp={stop}
          onPointerLeave={stop}
          onPointerCancel={stop}
          onContextMenu={(e) => e.preventDefault()}
          onKeyDown={(e) => {
            if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
              e.preventDefault();
              start();
            }
          }}
          onKeyUp={(e) => (e.key === ' ' || e.key === 'Enter') && stop()}
          animate={holding ? { scale: [1, 1.07, 1] } : { scale: 1 }}
          transition={holding ? { duration: 0.45, repeat: Infinity } : { duration: 0.2 }}
          className="relative w-full h-full rounded-full touch-none outline-none focus-visible:ring-4 focus-visible:ring-rose-300 cursor-pointer"
          style={{ WebkitTouchCallout: 'none', WebkitUserSelect: 'none' }}
        >
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full -rotate-90">
            <circle cx="50" cy="50" r={R} fill="none" strokeWidth="6" className="stroke-rose-200" />
            <circle
              cx="50"
              cy="50"
              r={R}
              fill="none"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={C * (1 - progress)}
              className="stroke-rose-500"
            />
          </svg>
          <span
            className={`absolute inset-4 rounded-full flex items-center justify-center shadow-lg transition-colors ${
              done
                ? 'bg-gradient-to-br from-emerald-400 to-green-500'
                : 'bg-gradient-to-br from-rose-400 to-pink-500'
            }`}
            style={{ boxShadow: done ? undefined : '0 0 24px rgba(214,51,108,0.45)' }}
          >
            {done ? (
              <Check className="w-9 h-9 text-white" strokeWidth={3} />
            ) : (
              <Heart className="w-9 h-9 text-white fill-white" />
            )}
          </span>
        </motion.button>
      </div>

      <p className="mt-3 text-sm font-semibold text-rose-700">
        {done ? 'Yeay! ✨' : holding ? `${Math.round(progress * 100)}%` : label}
      </p>
      <p className="mt-0.5 text-[11px] text-rose-500/80">{done ? ' ' : hint}</p>
    </div>
  );
}