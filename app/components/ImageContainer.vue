<template>
  <div
    class="image-container"
    :class="containerClasses"
    :style="containerStyles"
  >
    <div class="image-wrapper" :style="wrapperStyles">
      <img
        :src="src"
        :alt="alt"
        class="container-image"
        :class="imageClasses"
        @load="onImageLoad"
      />
      <div v-if="caption" class="image-caption" :class="captionClasses">
        {{ caption }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

interface Props {
  src: string;
  alt?: string;
  caption?: string;
  width?: string | number;
  height?: string | number;
  fit?: "cover" | "contain" | "fill";
  position?: string;
  rounded?: boolean;
  shadow?: boolean;
  border?: boolean;
  aspectRatio?: string;
  stepId?: string;
  sceneKey?: string;
}

const props = withDefaults(defineProps<Props>(), {
  alt: "",
  fit: "cover",
  position: "center",
  rounded: false,
  shadow: false,
  border: false,
});

const isLoaded = ref(false);

const containerClasses = computed(() => ({
  "rounded-lg": props.rounded,
  "shadow-lg": props.shadow,
  "border border-gray-200": props.border,
}));

const containerStyles = computed(() => ({
  width: typeof props.width === "number" ? `${props.width}px` : props.width,
  height: typeof props.height === "number" ? `${props.height}px` : props.height,
  aspectRatio: props.aspectRatio,
}));

const wrapperStyles = computed(() => ({
  position: "relative" as const,
}));

const imageClasses = computed(() => ({
  "object-cover": props.fit === "cover",
  "object-contain": props.fit === "contain",
  "object-fill": props.fit === "fill",
  "opacity-100": isLoaded.value,
  "opacity-0": !isLoaded.value,
}));

const captionClasses = computed(() => ["text-sm", "text-gray-600", "mt-2"]);

const onImageLoad = () => {
  isLoaded.value = true;
};
</script>

<style scoped>
@import "tailwindcss";
@config "../../tailwind.config.js";

@import "tailwindcss";
@config "../../tailwind.config.js";
.image-container {
  @apply relative overflow-hidden;
}

.image-wrapper {
  @apply h-full w-full;
}

.container-image {
  @apply h-full w-full transition-opacity duration-300;
}

.image-caption {
  @apply text-center italic;
}
</style>
