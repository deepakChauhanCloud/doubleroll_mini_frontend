import { useState, useCallback, type RefObject } from "react";

// Segment angles
const SEGMENT_ANGLES: { [key: number]: number } = {
  1: 137,
  9: 107,
  5: 77,
  4: 47,
  10: 17,
  6: 347,
  12: 317,
  2: 287,
  8: 257,
  7: 227,
  3: 197,
  11: 167,
};

const DURATION = 5000;
const MIN_SPINS = 6;

// Faster start + smooth end
// 🚀 Fast start (20–30%) + buttery smooth end
const easeFastStartSmoothEnd = (t: number): number => {
  if (t < 0.2) {
    return 1 - Math.pow(1 - t, 3);
  }
  return 1 - Math.pow(1 - t, 4);
};

// const easeFastStartSmoothEnd = (t: number): number => {
//   // Ease in-out quint (smooth slow-fast-slow)
//   return t < 0.5
//     ? 16 * t * t * t * t * t // first half: slow start, accelerate
//     : 1 - Math.pow(-2 * t + 2, 5) / 2; // second half: decelerate smoothly
// };

export const useSpinLogic = (wheelRef: RefObject<HTMLDivElement>) => {
  const [isSpinning, setIsSpinning] = useState(false);

  const getCurrentRotation = (): number => {
    if (!wheelRef.current) return 0;

    const match = wheelRef.current.style.transform.match(
      /rotate\(([-\d.]+)deg\)/
    );

    return match ? parseFloat(match[1]) : 0;
  };

  const spinWheel = useCallback(
    (targetNumber: number) => {
      if (isSpinning) return;

      const stopAngle = SEGMENT_ANGLES[targetNumber];
      if (stopAngle === undefined) return;

      setIsSpinning(true);

      const initialAngle = getCurrentRotation();

      const normalizedCurrent = ((initialAngle % 360) + 360) % 360;

      let requiredRotation = stopAngle - normalizedCurrent;
      if (requiredRotation < 0) requiredRotation += 360;

      const finalAngle = initialAngle + MIN_SPINS * 360 + requiredRotation;

      let startTime: number | null = null;

      const animate = (time: number) => {
        if (!startTime) startTime = time;

        const elapsed = time - startTime;
        const progress = Math.min(elapsed / DURATION, 1);
        const eased = easeFastStartSmoothEnd(progress);

        const currentAngle = initialAngle + (finalAngle - initialAngle) * eased;

        if (wheelRef.current) {
          wheelRef.current.style.transform = `rotate(${currentAngle}deg)`;
        }

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setIsSpinning(false);
        }
      };

      requestAnimationFrame(animate);
    },
    [isSpinning, wheelRef]
  );

  return { isSpinning, spinWheel };
};
