import { render, screen } from '@testing-library/react'
import { ChakraProvider } from '@chakra-ui/react'
import App from './App'

describe('App', () => {
  it("renders the Mira's Closet brand heading", () => {
    render(
      <ChakraProvider>
        <App />
      </ChakraProvider>,
    )

    expect(screen.getByRole('heading', { name: /mira's closet/i })).toBeInTheDocument()
  })
})
