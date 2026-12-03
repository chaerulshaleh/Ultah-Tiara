import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, ChevronLeft, ChevronRight, Calendar, Heart } from 'lucide-react';
import { photoGallery } from '../data/photos';
import { pages } from '../data/content';
import StepCheckbox from './StepCheckbox';

export default function OurMemories({ onNext, onPrev }) {
  const content = pages.memories;
  const [selected, setSelected] = useState(null);
  const trackRef = useRef(null);
  const active = selected !== null ? photoGallery[selected] : null;

  const prevPhoto = useCallback(
    () => setSelected((i) => (i === null ? i : (i - 1 + photoGallery.length) % photoGallery.length)),
    []
  );
  const nextPhoto = useCallback(
    () => setSelected((i) => (i === null ? i : (i + 1) % photoGallery.length)),
    []
  );

  // Keyboard + kunci scroll halaman saat modal terbuka (posisi carousel tidak disentuh)
  useEffect(() => {
    if (selected === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
      if (e.key === 'ArrowRight') nextPhoto();
      if (e.key === 'ArrowLeft') prevPhoto();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [selected, nextPhoto, prevPhoto]);

  const scrollBy = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(240, el.clientWidth * 0.7), behavior: 'smooth' });
  };

  return (
    <section className="relative py-6 sm:py-14 z-10 w-full max-w-6xl mx-auto">
      <div className="w-full mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6 sm:mb-8 px-4"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold text-rose-700 bg-rose-100/80 border border-rose-300/80 glow-rose-soft mb-3">
            <Camera className="w-3.5 h-3.5 text-rose-600" />
            <span>{content.tag}</span>
          </span>
          <h2 className="font-serif text-[26px] sm:text-5xl font-bold text-gray-900 tracking-tight leading-tight">
            {content.title}
          </h2>
          <p className="mt-2 text-gray-900 text-xs sm:text-sm font-semibold">{content.hint}</p>
        </motion.div>

        {/* Horizontal carousel */}
        <div className="relative">
          <div
            ref={trackRef}
            className="no-scrollbar flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory px-6 sm:px-10 pt-2 pb-6 scroll-smooth"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {photoGallery.map((photo, index) => (
              <motion.button
                type="button"
                key={photo.id}
                initial={{ opacity: 0, y: 25, rotate: index % 2 === 0 ? -1.2 : 1.2 }}
                animate={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -1.2 : 1.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                onClick={() => setSelected(index)}
                className="group snap-center shrink-0 w-[72vw] max-w-[280px] sm:w-72 text-left bg-white rounded-2xl p-3 pb-4 shadow-md hover:shadow-[0_0_24px_rgba(214,51,108,0.28)] border border-rose-200/80 transition-shadow duration-300 cursor-pointer"
              >
                <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-rose-50 mb-3">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="lazy"
                    draggable="false"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    style={photo.objectPosition ? { objectPosition: photo.objectPosition } : undefined}
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-[11px] font-semibold text-rose-700 bg-white/90 backdrop-blur-md shadow-sm border border-rose-200/70">
                    {photo.category}
                  </span>
                </div>
                <div className="px-1">
                  {photo.date && (
                    <div className="flex items-center gap-1.5 text-[11px] text-rose-600 font-semibold mb-1">
                      <Calendar className="w-3 h-3" />
                      <span>{photo.date}</span>
                    </div>
                  )}
                  <h3 className="font-serif text-base sm:text-lg font-bold text-gray-900 leading-snug group-hover:text-rose-600 transition-colors">
                    {photo.title}
                  </h3>
                  <p className="mt-1 text-xs text-gray-600 line-clamp-2 leading-relaxed">{photo.caption}</p>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Panah carousel (desktop) */}
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label="Geser ke kiri"
            className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-rose-600 border border-rose-200 glow-rose-soft items-center justify-center hover:bg-rose-50"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label="Geser ke kanan"
            className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-rose-600 border border-rose-200 glow-rose-soft items-center justify-center hover:bg-rose-50"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4">
          <StepCheckbox
            label={content.nextLabel}
            sublabel={content.nextSublabel}
            onNext={onNext}
            onPrev={onPrev}
            prevTitle={content.prevLabel}
          />
        </div>
      </div>

      {/* Modal / overlay: halaman di belakang tetap terlihat (blur + transparan) */}
      <AnimatePresence>
        {active && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-rose-950/35 backdrop-blur-md"
            />

            <motion.div
              key="modal"
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: 'spring', damping: 26, stiffness: 300 }}
              className="relative w-full max-w-md max-h-[90dvh] bg-[#FFFBF7] rounded-3xl shadow-2xl glow-rose-soft z-10 flex flex-col overflow-hidden border border-rose-200"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-rose-700 glow-rose-soft flex items-center justify-center"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative bg-rose-50 flex items-center justify-center shrink-0">
                <img
                  src={active.image}
                  alt={active.title}
                  className="w-full max-h-[36dvh] sm:max-h-[42vh] object-contain"
                />
                <button
                  type="button"
                  onClick={prevPhoto}
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-gray-800 flex items-center justify-center shadow-md"
                  aria-label="Foto sebelumnya"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextPhoto}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-gray-800 flex items-center justify-center shadow-md"
                  aria-label="Foto berikutnya"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 sm:p-6 overflow-y-auto">
                <div className="flex items-center justify-between mb-2">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200">
                    {active.category}
                  </span>
                  <span className="text-xs font-bold text-gray-400">
                    {selected + 1} / {photoGallery.length}
                  </span>
                </div>
                <h3 className="font-serif text-lg sm:text-2xl font-bold text-gray-900 mb-1 break-words">{active.title}</h3>
                {active.date && (
                  <div className="flex items-center gap-1.5 text-xs text-rose-500 font-medium mb-3">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{active.date}</span>
                  </div>
                )}
                <p className="text-sm text-gray-700 leading-relaxed">{active.story || active.caption}</p>
                <div className="mt-5 pt-3 border-t border-rose-100 flex items-center gap-1.5 text-rose-500 text-xs font-medium">
                  <Heart className="w-4 h-4 fill-rose-500" />
                  <span>{content.modalFooter}</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
