<template>
  <div class="story-container">
    <StoryScene
      v-for="scene in storyData.scenes"
      :key="scene.key"
      :scene="scene"
      @scene-enter="onSceneEnter"
      @scene-exit="onSceneExit"
    />
  </div>
</template>

<script setup lang="ts">
import type { StoryData } from "~/types";
import { useLenis } from "~/composables/useLenis";

interface Props {
  storyData: StoryData;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const props = defineProps<Props>();

// Initialize smooth scrolling
const { lenis } = useLenis();

const onSceneEnter = (sceneKey: string) => {
  console.log("Scene entered:", sceneKey);
};

const onSceneExit = (sceneKey: string) => {
  console.log("Scene exited:", sceneKey);
};

onMounted(lenis);
</script>

<style scoped>
@import "tailwindcss";
@config "../../tailwind.config.js";
.story-container {
  @apply relative min-h-screen;
}
</style>
