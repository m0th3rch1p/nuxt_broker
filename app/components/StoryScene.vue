<!-- eslint-disable @typescript-eslint/no-unused-vars -->
<!-- eslint-disable @typescript-eslint/no-explicit-any -->
<template>
  <div ref="sceneRef" class="story-scene" :class="sceneClasses">
    <div v-for="(step, index) in scene.steps" :key="step.id" class="story-step">
      <component
        :is="getComponent(step.view.component)"
        :ref="(el: any) => setStepRef(step.id, el)"
        v-bind="step.view.props"
        :step-id="step.id"
        :scene-key="scene.key"
        @step-enter="onStepEnter"
        @step-exit="onStepExit"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from "vue";
import { gsap } from "gsap";
import type { SceneSpec, StepSpec, AnimationSpec } from "~/types";
import { useScrollTrigger } from "~/composables/useScrollTrigger";

interface Props {
  scene: SceneSpec;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  sceneEnter: [sceneKey: string];
  sceneExit: [sceneKey: string];
}>();

const sceneRef = ref<HTMLElement>();
const stepRefs = ref<Map<string, HTMLElement>>(new Map());
const scrollTriggers = ref<ScrollTrigger[]>([]);

const { createScrollTrigger, killScrollTriggers, isInitialized } =
  useScrollTrigger();

const sceneClasses = computed(() => ({
  "pin-scene": props.scene.pin === true,
  "pin-custom": typeof props.scene.pin === "number",
}));

const setStepRef = (stepId: string, el: any) => {
  if (el) {
    stepRefs.value.set(stepId, el.$el || el);
  }
};

const getComponent = (componentName: string) => {
  // Dynamic component resolution
  const components = {
    HeroImage: resolveComponent("HeroImage"),
    ArticleCopy: resolveComponent("ArticleCopy"),
    ImageContainer: resolveComponent("ImageContainer"),
    ContentBox: resolveComponent("ContentBox"),
    ChartContainer: resolveComponent("ChartContainer"),
  };
  return components[componentName as keyof typeof components] || "div";
};

const executeAnimations = (
  animations: AnimationSpec[],
  element: HTMLElement,
) => {
  animations.forEach((anim) => {
    const target =
      anim.target === "self"
        ? element
        : element.querySelector(`[data-ref="${anim.target}"]`);
    if (target) {
      gsap.to(target, {
        ...anim.css,
        duration: anim.duration || 0.6,
        ease: anim.ease || "power2.out",
      });
    }
  });
};

const setupStepAnimations = (step: StepSpec) => {
  const element = stepRefs.value.get(step.id);
  if (!element || !isInitialized.value) return;

  // Set initial state
  gsap.set(element, { opacity: 0, y: 50 });

  const trigger = createScrollTrigger(element, {
    start: "top 80%",
    end: "bottom 20%",
    onEnter: () => {
      if (step.enter) {
        executeAnimations(step.enter, element);
      } else {
        gsap.to(element, { opacity: 1, y: 0, duration: 0.6 });
      }
    },
    onLeave: () => {
      if (step.exit) {
        executeAnimations(step.exit, element);
      }
    },
    onEnterBack: () => {
      if (step.enter) {
        executeAnimations(step.enter, element);
      }
    },
    onLeaveBack: () => {
      if (step.exit) {
        executeAnimations(step.exit, element);
      }
    },
    ...(step.progress && {
      scrub: true,
      onUpdate: (self: any) => {
        const progress = self.progress;
        // Interpolate progress animations
        step.progress?.forEach((anim) => {
          const target =
            anim.target === "self"
              ? element
              : element.querySelector(`[data-ref="${anim.target}"]`);
          if (target) {
            Object.entries(anim.css).forEach(([prop, value]) => {
              const numValue = parseFloat(value as string);
              if (!isNaN(numValue)) {
                gsap.set(target, { [prop]: numValue * progress });
              }
            });
          }
        });
      },
    }),
  });

  if (trigger) {
    scrollTriggers.value.push(trigger);
  }
};

const onStepEnter = (stepId: string) => {
  console.log("Step entered:", stepId);
};

const onStepExit = (stepId: string) => {
  console.log("Step exited:", stepId);
};

onMounted(async () => {
  await nextTick();

  // Setup scene-level animations
  if (sceneRef.value && isInitialized.value) {
    if (props.scene.pin) {
      const trigger = createScrollTrigger(sceneRef.value, {
        pin: true,
        start: "top top",
        end:
          typeof props.scene.pin === "number"
            ? `+=${props.scene.pin}`
            : "+=100%",
        pinSpacing: false,
      });

      if (trigger) {
        scrollTriggers.value.push(trigger);
      }
    }

    // Setup individual step animations
    props.scene.steps.forEach((step) => {
      setupStepAnimations(step);
    });
  }
});

onUnmounted(() => {
  scrollTriggers.value.forEach((trigger) => trigger.kill());
  scrollTriggers.value = [];
});
</script>

<style scoped>
@import "tailwindcss";
@config "../../tailwind.config.js";
.story-scene {
  @apply relative;
}

.pin-scene {
  @apply h-screen;
}

.story-step {
  @apply relative;
}
</style>
