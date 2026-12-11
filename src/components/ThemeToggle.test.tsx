import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ChakraProvider } from '@chakra-ui/react'
import { describe, expect, it } from 'vitest'
import { theme } from '../theme'
import ThemeToggle from './ThemeToggle'

describe('ThemeToggle', () => {
  it('switches between dark and light mode', async () => {
    const user = userEvent.setup()

    render(
      <ChakraProvider theme={theme}>
        <ThemeToggle />
      </ChakraProvider>,
    )

    const button = screen.getByRole('button', { name: /switch to dark mode/i })
    expect(button).toBeInTheDocument()

    await user.click(button)

    expect(screen.getByRole('button', { name: /switch to light mode/i })).toBeInTheDocument()
  })
})
