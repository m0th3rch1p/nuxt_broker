<template>
  <div class="story-page">
    <StoryContainer :story-data="minorityVotersStory" />
  </div>
</template>

<script setup lang="ts">
import { minorityVotersStory } from "~/data/stories/minority-voters";

useHead({
  title: "Minority Voters - Story Reels",
});
</script>

<style scoped>
@import "tailwindcss";
@config "../../tailwind.config.js";
.story-page {
  @apply relative;
}
</style>
