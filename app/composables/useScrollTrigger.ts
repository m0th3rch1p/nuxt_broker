/* eslint-disable @typescript-eslint/no-explicit-any */
import { ref, onMounted, onUnmounted } from "vue";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const useScrollTrigger = () => {
  const isInitialized = ref(false);

  const initGSAP = () => {
    if (import.meta.client && !isInitialized.value) {
      gsap.registerPlugin(ScrollTrigger);
      isInitialized.value = true;
    }
  };

  const createScrollTrigger = (element: HTMLElement, options: any) => {
    if (!isInitialized.value) return null;

    return ScrollTrigger.create({
      trigger: element,
      ...options,
    });
  };

  const refreshScrollTrigger = () => {
    if (isInitialized.value) {
      ScrollTrigger.refresh();
    }
  };

  const killScrollTriggers = (trigger?: ScrollTrigger) => {
    if (trigger) {
      trigger.kill();
    } else {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    }
  };

  onMounted(() => {
    initGSAP();
  });

  onUnmounted(() => {
    killScrollTriggers();
  });

  return {
    isInitialized,
    initGSAP,
    createScrollTrigger,
    refreshScrollTrigger,
    killScrollTriggers,
  };
};
