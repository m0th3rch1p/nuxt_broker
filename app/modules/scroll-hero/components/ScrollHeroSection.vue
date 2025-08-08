<template>
  <section
    ref="heroSection"
    :class="sectionClasses"
    :style="sectionStyles"
  >
    <div :class="containerClasses">
      <div class="text-white z-10 px-4 w-full">
        <!-- Primary Text Group -->
        <div
          v-if="config.primaryText"
          ref="primaryTextGroup"
          :class="primaryTextClasses"
        >
          <component
            :is="config.primaryText.tag || 'p'"
            :style="primaryTextStyles"
            :class="config.primaryText.classes"
          >
            <span
              v-for="(line, index) in config.primaryText.lines"
              :key="index"
              :style="getLineStyle(line.indent, index)"
              :class="line.classes"
              class="block"
            >
              {{ line.text }}
            </span>
          </component>
        </div>

        <!-- Secondary Text Group -->
        <div
          v-if="config.secondaryText"
          ref="secondaryTextGroup"
          :class="secondaryContainerClasses"
        >
          <div class="text-white z-10 px-4 w-full">
            <div :style="secondaryWrapperStyles">
              <!-- Secondary Title -->
              <component
                v-if="config.secondaryText.title"
                :is="config.secondaryText.title.tag || 'p'"
                ref="secondaryTitle"
                :class="config.secondaryText.title.classes"
                :style="secondaryTitleStyles"
                class="opacity-0"
              >
                {{ config.secondaryText.title.text }}
              </component>

              <!-- Secondary Subtitle -->
              <component
                v-if="config.secondaryText.subtitle"
                :is="config.secondaryText.subtitle.tag || 'h2'"
                ref="secondarySubtitle"
                :class="config.secondaryText.subtitle.classes"
                :style="secondarySubtitleStyles"
                class="text-white font-bold mb-4 opacity-0"
              >
                <span
                  v-for="(line, index) in config.secondaryText.subtitle.lines"
                  :key="index"
                  class="block leading-[1.21em]"
                >
                  {{ line }}
                </span>
              </component>
            </div>
          </div>
        </div>

        <!-- Custom Slot Content -->
        <div v-if="$slots.default" ref="customContent" class="custom-content">
          <slot />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useScrollHeroAnimation } from '../composable/useScrollHeroAnimation.ts'
import type { ScrollHeroConfig } from '../types'

interface Props {
  config: ScrollHeroConfig
  height?: string
  backgroundImage?: string
  backgroundAttachment?: 'fixed' | 'scroll'
  backgroundSize?: 'cover' | 'contain' | 'auto'
  backgroundPosition?: string
  scrollSpeed?: number
  enablePin?: boolean
  containerClasses?: string
  primaryTextClasses?: string
  secondaryContainerClasses?: string
  customAnimation?: boolean
  animationOptions?: Record<string, any>
}

const props = withDefaults(defineProps<Props>(), {
  height: '200vh',
  backgroundAttachment: 'fixed',
  backgroundSize: 'cover',
  scrollSpeed: 2,
  enablePin: false,
  containerClasses: 'sticky top-0 h-screen flex items-end justify-start ml-3 pb-20',
  primaryTextClasses: 'text-group',
  secondaryContainerClasses: 'text-group absolute inset-0 flex items-end justify-start ml-3 pb-20',
  customAnimation: false
})

// Template refs
const heroSection = ref<HTMLElement>()
const primaryTextGroup = ref<HTMLElement>()
const secondaryTextGroup = ref<HTMLElement>()
const secondaryTitle = ref<HTMLElement>()
const secondarySubtitle = ref<HTMLElement>()
const customContent = ref<HTMLElement>()

// Computed styles and classes
const sectionClasses = computed(() => [
  'relative',
  `bg-${props.backgroundAttachment}`,
  'bg-no-repeat',
  `bg-${props.backgroundSize}`,
  props.config.sectionClasses
])

const sectionStyles = computed(() => ({
  height: props.height,
  backgroundImage: props.backgroundImage ? `url('${props.backgroundImage}')` : undefined,
  backgroundPosition: props.backgroundPosition,
  ...props.config.sectionStyles
}))

const containerClasses = computed(() => props.containerClasses)

const primaryTextStyles = computed(() => ({
  margin: props.config.primaryText?.margin || '100px',
  fontSize: props.config.primaryText?.fontSize || '36px',
  ...props.config.primaryText?.styles
}))

const secondaryWrapperStyles = computed(() => ({
  margin: props.config.secondaryText?.margin || '100px'
}))

const secondaryTitleStyles = computed(() => ({
  fontSize: props.config.secondaryText?.title?.fontSize || '17px',
  ...props.config.secondaryText?.title?.styles
}))

const secondarySubtitleStyles = computed(() => ({
  fontSize: props.config.secondaryText?.subtitle?.fontSize || '100px',
  ...props.config.secondaryText?.subtitle?.styles
}))

// Helper function for line indentation
const getLineStyle = (indent?: number, index?: number) => ({
  textIndent: indent ? `${indent}em` : undefined,
  ...props.config.primaryText?.lines?.[index || 0]?.styles
})

// Use the scroll hero animation composable
const {
  initializeAnimation,
  destroyAnimation,
  updateAnimation
} = useScrollHeroAnimation({
  heroSection,
  primaryTextGroup,
  secondaryTextGroup,
  secondaryTitle,
  secondarySubtitle,
  customContent,
  scrollSpeed: props.scrollSpeed,
  enablePin: props.enablePin,
  customAnimation: props.customAnimation,
  animationOptions: props.animationOptions
})

// Lifecycle hooks
onMounted(() => {
  initializeAnimation()
})

onUnmounted(() => {
  destroyAnimation()
})

// Watch for config changes
watch(() => props.config, () => {
  updateAnimation()
}, { deep: true })
</script>