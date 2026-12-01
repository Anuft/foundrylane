"use client";

import confetti from "canvas-confetti";

export function triggerEmberBurst() {
  // Sound / tactile burst of molten embers
  const count = 120;
  const defaults = {
    origin: { y: 0.7 },
    colors: ["#C9A24B", "#F0D28B", "#FF9500", "#7A1F2B", "#FFF5D6"],
    disableForReducedMotion: true,
  };

  // Spark burst 1
  confetti({
    ...defaults,
    particleCount: Math.floor(count * 0.6),
    spread: 60,
    startVelocity: 45,
    scalar: 1.1,
    shapes: ["circle"],
  });

  // Spark burst 2 (wider gold sparks)
  setTimeout(() => {
    confetti({
      ...defaults,
      particleCount: Math.floor(count * 0.4),
      angle: 60,
      spread: 75,
      origin: { x: 0.3, y: 0.75 },
    });
  }, 120);

  setTimeout(() => {
    confetti({
      ...defaults,
      particleCount: Math.floor(count * 0.4),
      angle: 120,
      spread: 75,
      origin: { x: 0.7, y: 0.75 },
    });
  }, 240);
}
