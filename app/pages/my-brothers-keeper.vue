<template>
  <div>
    <ScrollHeroSection
      :config="heroConfig"
      background-image="https://images.pexels.com/photos/31211049/pexels-photo-31211049.jpeg"
      :scroll-speed="2"
      height="200vh"
    >
      <!-- Custom content can be added via slot -->
      <div class="custom-overlay">
        <p>Lorem ipsum dolor sit amet.</p>
      </div>
    </ScrollHeroSection>
  </div>
</template>

<script setup lang="ts">
import { useScrollHeroConfig } from '../modules/scroll-hero/composable/useScrollHeroConfig.ts'
import ScrollHeroSection from "../modules/scroll-hero/components/ScrollHeroSection.vue";

const { createConfig } = useScrollHeroConfig()

const heroConfig = createConfig({
  primaryText: {
    lines: [
      { text: 'Three weeks after my mother died,', indent: 0 },
      { text: 'my brother moved in with me.', indent: 2.4 },
      { text: 'In our grief I emerged, oddly enough,', indent: 1 },
      { text: 'as a kind of father.', indent: 2.4 }
    ]
  },
  secondaryText: {
    title: {
      text: 'Opinion'
    },
    subtitle: {
      lines: ['My', 'Brother\'s', 'Keeper']
    }
  }
})
</script>
