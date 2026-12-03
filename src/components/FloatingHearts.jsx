import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function FloatingHearts() {
  // Generate random ambient floating hearts
  const hearts = useMemo(() => {
    return Array.from({ length: 14 }).map((_, i) => ({
      id: i,
      x: Math.random() * 95, // horizontal percentage
      size: Math.floor(Math.random() * 16) + 12, // 12px to 28px
      duration: Math.random() * 8 + 12, // 12s to 20s
      delay: Math.random() * 10,
      opacity: Math.random() * 0.25 + 0.15,
      color: ['#f06595', '#d6336c', '#faa2c1', '#db3aa6', '#ee6fc0'][i % 5]
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[1]" aria-hidden="true">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: '110vh', x: `${heart.x}vw`, opacity: 0 }}
          animate={{
            y: '-10vh',
            x: [`${heart.x}vw`, `${heart.x + (heart.id % 2 === 0 ? 3 : -3)}vw`, `${heart.x}vw`],
            opacity: [0, heart.opacity, heart.opacity, 0],
            rotate: [0, heart.id % 2 === 0 ? 25 : -25, 0]
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "easeInOut"
          }}
          style={{
            position: 'absolute',
            color: heart.color,
            fontSize: `${heart.size}px`,
            textShadow: '0 0 10px rgba(214, 51, 108, 0.35)',
          }}
        >
          ❤
        </motion.div>
      ))}
    </div>
  );
}
