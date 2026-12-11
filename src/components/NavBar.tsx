import { HStack, Image } from '@chakra-ui/react'
import logo from '../assets/logo.webp'
import ThemeToggle from './ThemeToggle'

const NavBar = () => {
  return (
    <HStack
      as="header"
      justify="space-between"
      px="gutter"
      py={3}
      bg="navBg"
      borderBottomWidth="1px"
      borderColor="divider"
    >
      <Image src={logo} alt="Mira's Closet" boxSize="80px" />
      <ThemeToggle />
    </HStack>
  )
}

export default NavBar
