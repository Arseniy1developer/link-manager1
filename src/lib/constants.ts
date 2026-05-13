export const PLATFORM_ICONS = {
  telegram: 'MessageCircle',
  instagram: 'Instagram',
  tiktok: 'Music',
  youtube: 'Youtube',
  whatsapp: 'MessageSquare',
  website: 'Globe',
  portfolio: 'Briefcase',
  email: 'Mail',
  linkedin: 'Linkedin',
  twitter: 'Twitter',
  github: 'Github',
  facebook: 'Facebook',
  discord: 'MessageSquare',
  twitch: 'Tv',
  spotify: 'Music',
  link: 'Link',
} as const

export const FONT_FAMILIES = [
  { value: 'inter', label: 'Inter', class: 'font-sans' },
  { value: 'mono', label: 'Mono', class: 'font-mono' },
  { value: 'serif', label: 'Serif', class: 'font-serif' },
] as const

export const BUTTON_RADIUS = [
  { value: 'sm', label: 'Small', class: 'rounded-sm' },
  { value: 'md', label: 'Medium', class: 'rounded-md' },
  { value: 'lg', label: 'Large', class: 'rounded-lg' },
  { value: 'full', label: 'Full', class: 'rounded-full' },
] as const

export const BACKGROUND_TYPES = [
  { value: 'solid', label: 'Solid Color' },
  { value: 'gradient', label: 'Gradient' },
] as const

export const MAX_LINKS_FREE = 3  // Было 10, теперь только 3!
export const MAX_LINKS_PRO = 999
