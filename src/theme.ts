import { extendTheme, type ThemeConfig } from '@chakra-ui/react'

export const config: ThemeConfig = {
  initialColorMode: 'system',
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
      appBg: { default: '#FFF8F9', _dark: 'brand.ink' },
      appText: { default: '#6D1035', _dark: '#FCE9EC' },
      mutedText: { default: '#5A3042', _dark: '#E8D3C8' },
      asideBg: { default: '#FFFFFF', _dark: 'brand.ink' },
      navBg: { default: '#7A123B', _dark: 'brand.burgundyDark' },
      navText: { default: '#FFFFFF', _dark: '#FCE9EC' },
      navAccent: { default: '#F0D78A', _dark: '#F0D78A' },
      accent: { default: '#8A5A00', _dark: '#F0D78A' },
      accentText: { default: '#5C3B00', _dark: '#F0D78A' },
      divider: { default: '#C9A6B3', _dark: '#7A4A5E' },
      surface: { default: '#FFFFFF', _dark: 'brand.burgundyDark' },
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
