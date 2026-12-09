import { HStack, IconButton, Image, useColorMode } from '@chakra-ui/react'
import { FiMoon, FiSun } from 'react-icons/fi'
import logo from '../assets/logo.webp'

const NavBar = () => {
  const { colorMode, toggleColorMode } = useColorMode()

  return (
    <HStack
      as="header"
      justify="space-between"
      px={6}
      py={3}
      bg="brand.burgundy"
      borderBottomWidth="1px"
      borderColor="brand.gold"
    >
      <Image src={logo} alt="Mira's Closet" boxSize="60px" />
      <IconButton
        aria-label={colorMode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        icon={colorMode === 'light' ? <FiMoon /> : <FiSun />}
        onClick={toggleColorMode}
        variant="ghost"
        color="brand.gold"
        _hover={{ bg: 'whiteAlpha.300' }}
      />
    </HStack>
  )
}

export default NavBar
