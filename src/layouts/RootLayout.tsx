import { ChakraProvider, ColorModeScript } from '@chakra-ui/react'
import App from '../App'
import { CartProvider } from '../features/cart/CartProvider'
import { config, theme } from '../theme'

const RootLayout = () => {
  return (
    <ChakraProvider theme={theme}>
      <ColorModeScript initialColorMode={config.initialColorMode} />
      <CartProvider>
        <App />
      </CartProvider>
    </ChakraProvider>
  )
}

export default RootLayout
