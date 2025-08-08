<template>
  <div class="home-page">
    <div class="story-nav">
      <h1 class="nav-title">Story Reels Library</h1>
      <div class="nav-links">
        <NuxtLink to="/my-brothers-keeper" class="nav-link">
          My Brother's Keeper
        </NuxtLink>
        <!-- <NuxtLink to="/ai-illustrator" class="nav-link">
          AI Illustrator
        </NuxtLink>
        <NuxtLink to="/minority-voters" class="nav-link">
          Minority Voters
        </NuxtLink> -->
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: "Story Reels Library - Vue 3",
});
</script>

<style scoped>
@import "tailwindcss";
@config "../../tailwind.config.js";

.home-page {
  @apply flex min-h-screen items-center justify-center bg-gray-50;
}

.story-nav {
  @apply space-y-8 text-center;
}

.nav-title {
  @apply font-nyt text-4xl font-bold text-nyt-black;
}

.nav-links {
  @apply space-y-4;
}

.nav-link {
  @apply block text-xl text-blue-600 transition-colors duration-200 hover:text-blue-800;
  @apply hover:underline;
}
</style>
