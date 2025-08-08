<template>
  <div class="article-copy" :class="copyClasses" :style="copyStyles">
    <div class="copy-content" :class="contentClasses">
      <h1 v-if="title" class="copy-title" :class="titleClasses">
        {{ title }}
      </h1>
      <h2 v-if="subtitle" class="copy-subtitle" :class="subtitleClasses">
        {{ subtitle }}
      </h2>
      <div
        v-if="content"
        class="copy-text"
        :class="textClasses"
        v-html="content"
      />
      <div v-if="byline" class="copy-byline" :class="bylineClasses">
        {{ byline }}
      </div>
      <div v-if="date" class="copy-date" :class="dateClasses">
        {{ formatDate(date) }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface Props {
  title?: string;
  subtitle?: string;
  content?: string;
  byline?: string;
  date?: string | Date;
  align?: "left" | "center" | "right";
  bgColor?: string;
  textColor?: string;
  fontSize?: "sm" | "md" | "lg" | "xl" | "2xl";
  fontWeight?: "normal" | "medium" | "semibold" | "bold";
  padding?: string;
  maxWidth?: string;
  lineHeight?: "tight" | "snug" | "normal" | "relaxed" | "loose";
  stepId?: string;
  sceneKey?: string;
}

const props = withDefaults(defineProps<Props>(), {
  align: "left",
  bgColor: "transparent",
  textColor: "#121212",
  fontSize: "md",
  fontWeight: "normal",
  padding: "2rem",
  maxWidth: "600px",
  lineHeight: "relaxed",
});

const copyClasses = computed(() => ({
  "text-left": props.align === "left",
  "text-center": props.align === "center",
  "text-right": props.align === "right",
}));

const copyStyles = computed(() => ({
  backgroundColor: props.bgColor,
  color: props.textColor,
  padding: props.padding,
  maxWidth: props.maxWidth,
}));

const contentClasses = computed(() => ({
  "mx-auto": props.align === "center",
}));

const titleClasses = computed(() => ({
  "text-2xl": props.fontSize === "sm",
  "text-3xl": props.fontSize === "md",
  "text-4xl": props.fontSize === "lg",
  "text-5xl": props.fontSize === "xl",
  "text-6xl": props.fontSize === "2xl",
  "font-normal": props.fontWeight === "normal",
  "font-medium": props.fontWeight === "medium",
  "font-semibold": props.fontWeight === "semibold",
  "font-bold": props.fontWeight === "bold",
  "leading-tight": props.lineHeight === "tight",
  "leading-snug": props.lineHeight === "snug",
  "leading-normal": props.lineHeight === "normal",
  "leading-relaxed": props.lineHeight === "relaxed",
  "leading-loose": props.lineHeight === "loose",
}));

const subtitleClasses = computed(() => ({
  "text-lg": props.fontSize === "sm",
  "text-xl": props.fontSize === "md",
  "text-2xl": props.fontSize === "lg",
  "text-3xl": props.fontSize === "xl",
  "text-4xl": props.fontSize === "2xl",
}));

const textClasses = computed(() => ({
  "text-sm": props.fontSize === "sm",
  "text-base": props.fontSize === "md",
  "text-lg": props.fontSize === "lg",
  "text-xl": props.fontSize === "xl",
  "text-2xl": props.fontSize === "2xl",
  "leading-tight": props.lineHeight === "tight",
  "leading-snug": props.lineHeight === "snug",
  "leading-normal": props.lineHeight === "normal",
  "leading-relaxed": props.lineHeight === "relaxed",
  "leading-loose": props.lineHeight === "loose",
}));

const bylineClasses = computed(() => [
  "text-sm",
  "font-medium",
  "text-gray-600",
]);
const dateClasses = computed(() => ["text-sm", "text-gray-500"]);

const formatDate = (date: string | Date) => {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};
</script>

<style scoped>
@import "tailwindcss";
@config "../../tailwind.config.js";

@import "tailwindcss";
@config "../../tailwind.config.js";
.article-copy {
  @apply relative;
}

.copy-content {
  @apply space-y-4;
}

.copy-title {
  @apply font-nyt;
  line-height: 1.1;
}

.copy-subtitle {
  @apply font-nyt text-gray-700;
  line-height: 1.2;
}

.copy-text {
  @apply prose prose-lg;
}

.copy-byline {
  @apply mt-6;
}

.copy-date {
  @apply mt-2;
}
</style>
