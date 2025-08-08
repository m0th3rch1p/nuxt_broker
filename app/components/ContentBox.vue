<template>
  <div class="content-box" :class="boxClasses" :style="boxStyles">
    <div class="box-content" :class="contentClasses">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface Props {
  bgColor?: string;
  textColor?: string;
  padding?: string;
  margin?: string;
  maxWidth?: string;
  align?: "left" | "center" | "right";
  rounded?: boolean;
  shadow?: boolean;
  border?: boolean;
  borderColor?: string;
  minHeight?: string;
  stepId?: string;
  sceneKey?: string;
}

const props = withDefaults(defineProps<Props>(), {
  bgColor: "transparent",
  textColor: "#121212",
  padding: "2rem",
  margin: "0",
  maxWidth: "600px",
  align: "center",
  rounded: false,
  shadow: false,
  border: false,
  borderColor: "#e5e7eb",
});

const boxClasses = computed(() => ({
  "rounded-lg": props.rounded,
  "shadow-md": props.shadow,
  border: props.border,
  "text-left": props.align === "left",
  "text-center": props.align === "center",
  "text-right": props.align === "right",
}));

const boxStyles = computed(() => ({
  backgroundColor: props.bgColor,
  color: props.textColor,
  padding: props.padding,
  margin: props.margin,
  maxWidth: props.maxWidth,
  minHeight: props.minHeight,
  borderColor: props.border ? props.borderColor : undefined,
}));

const contentClasses = computed(() => ({
  "mx-auto": props.align === "center",
}));
</script>

<style scoped>
@import "tailwindcss";
@config "../../tailwind.config.js";

@import "tailwindcss";
@config "../../tailwind.config.js";
.content-box {
  @apply relative;
}

.box-content {
  @apply w-full;
}
</style>
