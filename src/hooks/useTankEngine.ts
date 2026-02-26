import {useEffect, useRef} from 'react';

import {useNaluStore} from '../store/useNaluStore';

export const useTankEngine = () => {
  const lastFrameRef = useRef<number>(Date.now());
  const accumulatorRef = useRef<number>(0);

  useEffect(() => {
    let mounted = true;
    let frameId = 0;
    let lastFocusTick = Date.now();
    const targetFrameMs = 1000 / 30;

    const loop = () => {
      if (!mounted) {
        return;
      }

      const now = Date.now();
      const elapsedMs = now - lastFrameRef.current;
      lastFrameRef.current = now;
      accumulatorRef.current += elapsedMs;

      if (accumulatorRef.current >= targetFrameMs) {
        const delta = Math.min(accumulatorRef.current / 1000, 0.05);
        useNaluStore.getState().updateFishPositions(delta);
        accumulatorRef.current = 0;
      }

      if (now - lastFocusTick >= 1000) {
        useNaluStore.getState().tickFocus();
        lastFocusTick = now;
      }

      frameId = requestAnimationFrame(loop);
    };

    frameId = requestAnimationFrame(loop);

    return () => {
      mounted = false;
      cancelAnimationFrame(frameId);
    };
  }, []);
};
