import type { ScrollHeroConfig } from "../types/index"

export const useScrollHeroConfig = () => {
  const createConfig = (config: Partial<ScrollHeroConfig> = {}): ScrollHeroConfig => {
    return {
      primaryText: {
        tag: 'p',
        fontSize: '36px',
        margin: '100px',
        classes: 'text-xl px-4 md:text-2xl font-bold ml-4 mb-6',
        lines: [],
        ...config.primaryText
      },
      secondaryText: {
        title: {
          tag: 'p',
          fontSize: '17px',
          classes: 'text-lg md:text-xl opacity-0',
          ...config.secondaryText?.title
        },
        subtitle: {
          tag: 'h2',
          fontSize: '124px',
          classes: 'text-white text-6xl md:text-8xl font-bold mb-4 opacity-0',
          lines: [],
          ...config.secondaryText?.subtitle
        },
        margin: '100px',
        ...config.secondaryText
      },
      sectionClasses: '',
      sectionStyles: {},
      ...config
    }
  }

  return {
    createConfig
  }
}