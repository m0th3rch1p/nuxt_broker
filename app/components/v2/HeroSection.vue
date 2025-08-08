<template>
  <div>
    <section
      ref="heroSection"
      class="relative h-[200vh] bg-fixed bg-[url('https://images.pexels.com/photos/31211049/pexels-photo-31211049.jpeg')] bg-no-repeat bg-cover"
    >
       <div class="sticky top-0 h-screen flex items-end justify-start ml-3 pb-20">
        <div class="text-white z-10 px-4 w-full">
          <div ref="firstTextGroup" class="text-group">
            <p style="margin: 100px; font-size: 36px" class="text-xl px-4 md:text-2xl font-bold ml-4 mb-6">
              <span style="display: block" class="line1">Three weeks after my mother died,</span>
              <span style="display: block; text-indent: 2.4em" class="ml-3 line2"> my brother moved in with me.</span>
              <span style="display: block; text-indent: 1em" class="line3"> In our grief I emerged, oddly enough,</span>
              <span style="display: block; text-indent: 2.4em" class="line4"> as a kind of father.</span>
            </p>
          </div>

          <div ref="secondTextGroup" class="text-group absolute inset-0 flex items-end justify-start ml-3 pb-20">
            <div class="text-white z-10 px-4 w-full">
              <div style="margin: 100px">
                <p style="font-size: 17px" ref="secondaryTitle" class="text-lg md:text-xl opacity-0">
                  Opinion
                </p>
                <h2 style="font-size: 124px" ref="secondarySubtitle" class="text-white text-6xl md:text-8xl font-bold mb-4 opacity-0">
                  My <br>Brother's <br> Keeper
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Template refs
const heroSection = ref(null)
const firstTextGroup = ref(null)
const secondTextGroup = ref(null)
const secondaryTitle = ref(null)
const secondarySubtitle = ref(null)

// Animation timeline
let tl

onMounted(() => {
  // Register ScrollTrigger plugin
  gsap.registerPlugin(ScrollTrigger)

  // Set initial states
  gsap.set(firstTextGroup.value, { opacity: 1 })
  gsap.set([secondaryTitle.value, secondarySubtitle.value], { opacity: 0, y: 30 })

  // Create main timeline
  tl = gsap.timeline({
    scrollTrigger: {
      trigger: heroSection.value,
      start: "top top",
      end: "bottom bottom",
      scrub: 2, // Slower scrub for smoother animation
      pin: false,
      onUpdate: (self) => {
        console.log("Scroll progress:", self.progress)
      }
    }
  })

  // Animation sequence with slower, ease-out transitions
  tl
    // Keep first text visible for the first 30% of scroll
    .to(firstTextGroup.value, {
      opacity: 1,
      duration: 0.3,
      ease: "power2.out"
    })

    // Fade out first text group
    .to(firstTextGroup.value, {
      opacity: 0,
      y: -30,
      duration: 0.5,
      ease: "power2.out"
    }, 0.3)

    // Fade in secondary text elements with stagger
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

  // Create a separate timeline for better control over individual elements
  const secondaryTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: heroSection.value,
      start: "50% top",
      end: "bottom bottom",
      scrub: 1.5,
      onUpdate: (self) => {
        // Additional control for fine-tuning animations
        const progress = self.progress
        if (progress > 0.5) {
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
})

onUnmounted(() => {
  // Clean up ScrollTrigger instances
  ScrollTrigger.getAll().forEach(trigger => trigger.kill())
  if (tl) tl.kill()
})
</script>

<style scoped>
/* Custom styles for better text rendering */
h1, h2 {
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
  letter-spacing: -0.02em;
}

p {
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
  letter-spacing: -0.02em;
}

/* Position text groups properly */
.text-group {
  width: 100%;
}

/* Ensure smooth scrolling */
html {
  scroll-behavior: smooth;
}

/* Custom animation for scroll indicator */
@keyframes bounce {
  0%, 20%, 53%, 80%, 100% {
    transform: translate3d(0, 0, 0);
  }
  40%, 43% {
    transform: translate3d(0, -8px, 0);
  }
  70% {
    transform: translate3d(0, -4px, 0);
  }
  90% {
    transform: translate3d(0, -2px, 0);
  }
}

/* Better responsive handling */
@media (max-width: 768px) {
  .text-group h2 {
    font-size: 60px !important;
  }
}</style>
