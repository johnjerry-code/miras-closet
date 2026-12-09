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
      gold: '#C6922E',
    },
  },
})
