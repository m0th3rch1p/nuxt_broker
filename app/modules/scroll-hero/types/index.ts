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