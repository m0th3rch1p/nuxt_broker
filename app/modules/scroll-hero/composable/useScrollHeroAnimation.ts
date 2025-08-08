import { ref, type Ref } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface UseScrollHeroAnimationOptions {
  heroSection: Ref<HTMLElement | undefined>
  primaryTextGroup: Ref<HTMLElement | undefined>
  secondaryTextGroup: Ref<HTMLElement | undefined>
  secondaryTitle: Ref<HTMLElement | undefined>
  secondarySubtitle: Ref<HTMLElement | undefined>
  customContent?: Ref<HTMLElement | undefined>
  scrollSpeed?: number
  enablePin?: boolean
  customAnimation?: boolean
  animationOptions?: Record<string, any>
}

export const useScrollHeroAnimation = (options: UseScrollHeroAnimationOptions) => {
  const {
    heroSection,
    primaryTextGroup,
    secondaryTextGroup,
    secondaryTitle,
    secondarySubtitle,
    customContent,
    scrollSpeed = 2,
    enablePin = false,
    customAnimation = false,
    animationOptions = {}
  } = options

  let mainTimeline: gsap.core.Timeline | null = null
  let secondaryTimeline: gsap.core.Timeline | null = null

  const initializeAnimation = () => {
    if (!heroSection.value) return

    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger)

    // Set initial states
    if (primaryTextGroup.value) {
      gsap.set(primaryTextGroup.value, { opacity: 1 })
    }

    if (secondaryTitle.value && secondarySubtitle.value) {
      gsap.set([secondaryTitle.value, secondarySubtitle.value], {
        opacity: 0,
        y: 30
      })
    }

    // Custom animation override
    if (customAnimation && animationOptions.customInit) {
      animationOptions.customInit({
        heroSection: heroSection.value,
        primaryTextGroup: primaryTextGroup.value,
        secondaryTextGroup: secondaryTextGroup.value,
        secondaryTitle: secondaryTitle.value,
        secondarySubtitle: secondarySubtitle.value,
        customContent: customContent?.value
      })
      return
    }

    // Create main timeline
    mainTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: heroSection.value,
        start: "top top",
        end: "bottom bottom",
        scrub: scrollSpeed,
        pin: enablePin,
        onUpdate: (self) => {
          if (animationOptions.onScrollUpdate) {
            animationOptions.onScrollUpdate(self.progress, self)
          }
        }
      }
    })

    // Animation sequence
    if (primaryTextGroup.value) {
      mainTimeline
        .to(primaryTextGroup.value, {
          opacity: 1,
          duration: 0.3,
          ease: "power2.out"
        })
        .to(primaryTextGroup.value, {
          opacity: 0,
          y: -30,
          duration: 0.5,
          ease: "power2.out"
        }, 0.3)
    }

    if (secondaryTitle.value && secondarySubtitle.value) {
      mainTimeline
        .to(secondaryTitle.value, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out"
        }, 0.5)
        .to(secondarySubtitle.value, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out"
        }, 0.6)
    }

    // Custom content animation
    if (customContent?.value && animationOptions.customContentAnimation) {
      animationOptions.customContentAnimation(mainTimeline, customContent.value)
    }

    // Secondary timeline for fine control
    if (animationOptions.enableSecondaryTimeline !== false) {
      secondaryTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: heroSection.value,
          start: "50% top",
          end: "bottom bottom",
          scrub: 1.5,
          onUpdate: (self) => {
            const progress = self.progress
            if (progress > 0.5 && secondaryTitle.value && secondarySubtitle.value) {
              gsap.to([secondaryTitle.value, secondarySubtitle.value], {
                opacity: 1,
                y: 0,
                duration: 0.3,
                ease: "power2.out"
              })
            }
          }
        }
      })
    }
  }

  const destroyAnimation = () => {
    ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    if (mainTimeline) {
      mainTimeline.kill()
      mainTimeline = null
    }
    if (secondaryTimeline) {
      secondaryTimeline.kill()
      secondaryTimeline = null
    }
  }

  const updateAnimation = () => {
    destroyAnimation()
    setTimeout(() => {
      initializeAnimation()
    }, 100)
  }

  return {
    initializeAnimation,
    destroyAnimation,
    updateAnimation
  }
}

// modules/scroll-hero/types/index.ts
export interface LineConfig {
  text: string
  indent?: number
  classes?: string
  styles?: Record<string, any>
}

export interface TextElementConfig {
  tag?: string
  text?: string
  lines?: LineConfig[] | string[]
  fontSize?: string
  margin?: string
  classes?: string
  styles?: Record<string, any>
}

export interface PrimaryTextConfig extends TextElementConfig {
  lines: LineConfig[]
}

export interface SecondaryTextConfig {
  title?: TextElementConfig
  subtitle?: TextElementConfig & {
    lines?: string[]
  }
  margin?: string
}

export interface ScrollHeroConfig {
  primaryText?: PrimaryTextConfig
  secondaryText?: SecondaryTextConfig
  sectionClasses?: string
  sectionStyles?: Record<string, any>
}