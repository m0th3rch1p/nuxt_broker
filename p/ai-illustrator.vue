<template>
  <div class="story-page">
    <StoryContainer :story-data="aiIllustratorStory" />
  </div>
</template>

<script setup lang="ts">
import { aiIllustratorStory } from "~/data/stories/ai-illustrator";

useHead({
  title: "The AI Illustrator - Story Reels",
});
</script>

<style scoped>
@import "tailwindcss";
@config "../../tailwind.config.js";
.story-page {
  @apply relative;
}
</style>
