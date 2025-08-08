import { defineNuxtModule, createResolver, addComponentsDir, addImportsDir } from '@nuxt/kit'

export interface ModuleOptions {
  // Global default options
  defaultOptions?: {
    height?: string
    backgroundImage?: string
    backgroundAttachment?: 'fixed' | 'scroll'
    backgroundSize?: 'cover' | 'contain' | 'auto'
    backgroundPosition?: string
    scrollSpeed?: number
    enablePin?: boolean
    textShadow?: boolean
    responsiveBreakpoints?: {
      sm?: string
      md?: string
      lg?: string
      xl?: string
    }
  }
}

export default defineNuxtModule<ModuleOptions>({
  meta: {
    name: 'scroll-hero',
    configKey: 'scrollHero',
    compatibility: {
      nuxt: '^3.0.0'
    }
  },
  defaults: {
    defaultOptions: {
      height: '200vh',
      backgroundAttachment: 'fixed',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      scrollSpeed: 2,
      enablePin: false,
      textShadow: true,
      responsiveBreakpoints: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px'
      }
    }
  },
  setup(options, nuxt) {
    const resolver = createResolver(import.meta.url)

    // Add components directory
    addComponentsDir({
      path: resolver.resolve('./components'),
      pathPrefix: false,
      prefix: 'ScrollHero',
      global: true
    })

    // Add composables
    addImportsDir(resolver.resolve('./composables'))

    // Add GSAP and ScrollTrigger to build
    nuxt.options.build = nuxt.options.build || {}
    nuxt.options.build.transpile = nuxt.options.build.transpile || []
    nuxt.options.build.transpile.push('gsap')

    // Add module options to runtime config
    nuxt.options.runtimeConfig.public.scrollHero = options.defaultOptions
  }
})