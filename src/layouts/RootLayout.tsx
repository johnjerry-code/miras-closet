import { ChakraProvider, ColorModeScript } from '@chakra-ui/react'
import App from '../App'
import { config, theme } from '../theme'

const RootLayout = () => {
  return (
    <ChakraProvider theme={theme}>
      <ColorModeScript initialColorMode={config.initialColorMode} />
      <App />
    </ChakraProvider>
  )
}

export default RootLayout
