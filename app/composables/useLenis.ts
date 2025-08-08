/* eslint-disable @typescript-eslint/no-explicit-any */
import { ref, onMounted, onUnmounted } from "vue";
import Lenis from "lenis";

export const useLenis = () => {
  const lenis = ref<Lenis | null>(null);
  const isInitialized = ref(false);

  const initLenis = () => {
    if (import.meta.client && !isInitialized.value) {
      lenis.value = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1,
        syncTouch: false,
        touchMultiplier: 2,
        infinite: false,
      });

      const raf = (time: number) => {
        lenis.value?.raf(time);
        requestAnimationFrame(raf);
      };

      requestAnimationFrame(raf);
      isInitialized.value = true;
    }
  };

  const scrollTo = (target: string | number, options?: any) => {
    lenis.value?.scrollTo(target, options);
  };

  const stop = () => {
    lenis.value?.stop();
  };

  const start = () => {
    lenis.value?.start();
  };

  onMounted(() => {
    initLenis();
  });

  onUnmounted(() => {
    lenis.value?.destroy();
  });

  return {
    lenis,
    isInitialized,
    scrollTo,
    stop,
    start,
  };
};
