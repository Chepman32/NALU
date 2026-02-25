import {useEffect, useRef} from 'react';

import {useNaluStore} from '../store/useNaluStore';

export const useTankEngine = () => {
  const lastFrameRef = useRef<number>(Date.now());

  useEffect(() => {
    let mounted = true;
    let frameId = 0;
    let lastFocusTick = Date.now();

    const loop = () => {
      if (!mounted) {
        return;
      }

      const now = Date.now();
      const delta = Math.min((now - lastFrameRef.current) / 1000, 0.032);
      lastFrameRef.current = now;

      useNaluStore.getState().updateFishPositions(delta);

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
