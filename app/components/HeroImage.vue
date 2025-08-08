<!-- eslint-disable vue/require-default-prop -->
<template>
  <div class="hero-image-container" :class="containerClasses">
    <div class="hero-image-wrapper" :style="wrapperStyles">
      <img
        :src="src"
        :alt="alt"
        class="hero-image"
        :class="imageClasses"
        :style="imageStyles"
        @load="onImageLoad"
      />
      <div v-if="overlay" class="hero-overlay" :style="overlayStyles">
        <slot name="overlay" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

interface Props {
  src: string;
  alt?: string;
  fit?: "cover" | "contain" | "fill" | "none";
  position?: string;
  width?: string | number;
  height?: string | number;
  overlay?: boolean;
  overlayOpacity?: number;
  overlayColor?: string;
  rounded?: boolean;
  shadow?: boolean;
  stepId?: string;
  sceneKey?: string;
}

const props = withDefaults(defineProps<Props>(), {
  alt: "",
  fit: "cover",
  position: "center",
  overlayOpacity: 0.3,
  overlayColor: "rgba(0, 0, 0, 0.5)",
  rounded: false,
  shadow: false,
});

const isLoaded = ref(false);

const containerClasses = computed(() => ({
  "rounded-lg": props.rounded,
  "shadow-2xl": props.shadow,
}));

const wrapperStyles = computed(() => ({
  width: typeof props.width === "number" ? `${props.width}px` : props.width,
  height: typeof props.height === "number" ? `${props.height}px` : props.height,
}));

const imageClasses = computed(() => ({
  "object-cover": props.fit === "cover",
  "object-contain": props.fit === "contain",
  "object-fill": props.fit === "fill",
  "object-none": props.fit === "none",
  "opacity-100": isLoaded.value,
  "opacity-0": !isLoaded.value,
}));

const imageStyles = computed(() => ({
  objectPosition: props.position,
  transition: "opacity 0.3s ease-in-out",
}));

const overlayStyles = computed(() => ({
  backgroundColor: props.overlayColor,
  opacity: props.overlayOpacity,
}));

const onImageLoad = () => {
  isLoaded.value = true;
};
</script>

<style scoped>
@import "tailwindcss";
@config "../../tailwind.config.js";

@import "tailwindcss";
@config "../../tailwind.config.js";
.hero-image-container {
  @apply relative h-full w-full overflow-hidden;
}

.hero-image-wrapper {
  @apply relative h-full w-full;
}

.hero-image {
  @apply h-full w-full transition-all duration-300;
}

.hero-overlay {
  @apply absolute inset-0 flex items-center justify-center;
}
</style>
