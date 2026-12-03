import confetti from 'canvas-confetti';

/**
 * Triggers a romantic and joyful confetti burst
 */
export const triggerRealisticConfetti = () => {
  const count = 200;
  const defaults = {
    origin: { y: 0.7 },
    zIndex: 9999,
  };

  function fire(particleRatio, opts) {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio),
    });
  }

  fire(0.25, {
    spread: 26,
    startVelocity: 55,
    colors: ['#d6336c', '#db3aa6', '#ffd700', '#faa2c1']
  });
  fire(0.2, {
    spread: 60,
    colors: ['#f06595', '#fcc2d7', '#ffdeeb', '#be1e5a']
  });
  fire(0.35, {
    spread: 100,
    decay: 0.91,
    scalar: 0.8,
    colors: ['#c02088', '#ee6fc0', '#faa2c1', '#ffd700']
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    scalar: 1.2,
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 45,
  });
};

/**
 * Romantic Heart Confetti Burst using custom shapes / colors
 */
export const triggerHeartConfetti = () => {
  const end = Date.now() + 1.5 * 1000;
  const colors = ['#d6336c', '#db3aa6', '#f06595', '#faa2c1', '#ee6fc0'];

  (function frame() {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.8 },
      colors: colors,
      zIndex: 9999,
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.8 },
      colors: colors,
      zIndex: 9999,
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
};

/**
 * Sparkle burst when candles are blown
 */
export const triggerCandleBlownEffect = () => {
  confetti({
    particleCount: 80,
    spread: 70,
    origin: { y: 0.5 },
    colors: ['#ffd700', '#ffecb3', '#fff', '#faa2c1', '#d6336c'],
    zIndex: 9999,
  });
};
