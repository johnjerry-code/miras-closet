import { extendTheme, type ThemeConfig } from '@chakra-ui/react'

export const config: ThemeConfig = {
  initialColorMode: 'light',
  useSystemColorMode: false,
}

export const theme = extendTheme({
  config,
  colors: {
    brand: {
      blush: '#FCE9EC',
      burgundy: '#8F1745',
      burgundyDark: '#2A0A16',
      ink: '#1A0610',
      gold: '#C6922E',
      goldSoft: '#E7C877',
    },
  },
  fonts: {
    heading: `'Playfair Display', Georgia, 'Times New Roman', serif`,
    body: `'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`,
  },
  radii: {
    card: '1rem',
    pill: '9999px',
  },
  space: {
    gutter: '1.5rem',
    section: '4rem',
  },
  semanticTokens: {
    colors: {
      appBg: { default: 'brand.blush', _dark: 'brand.ink' },
      appText: { default: 'brand.burgundy', _dark: 'brand.blush' },
      asideBg: { default: 'brand.blush', _dark: 'brand.ink' },
      navBg: { default: 'brand.burgundy', _dark: 'brand.burgundyDark' },
      navText: { default: 'brand.blush', _dark: 'brand.blush' },
      accent: { default: 'brand.gold', _dark: 'brand.goldSoft' },
      divider: { default: 'brand.gold', _dark: 'brand.goldSoft' },
      surface: { default: 'white', _dark: 'brand.burgundyDark' },
    },
  },
  styles: {
    global: {
      'html, body': {
        bg: 'appBg',
        color: 'appText',
      },
    },
  },
})
