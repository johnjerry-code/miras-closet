import {
  HStack,
  IconButton,
  Image,
  Link,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
} from '@chakra-ui/react'
import { FiMenu } from 'react-icons/fi'
import { Link as RouterLink, useMatch } from 'react-router-dom'
import logo from '../assets/logo.webp'
import ThemeToggle from './ThemeToggle'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Catalogue', to: '/catalogue' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

type NavItemProps = {
  label: string
  to: string
}

const NavItem = ({ label, to }: NavItemProps) => {
  const isActive = Boolean(useMatch(to))

  return (
    <Link
      as={RouterLink}
      to={to}
      aria-current={isActive ? 'page' : undefined}
      fontWeight={isActive ? 'semibold' : 'medium'}
      color={isActive ? 'accent' : 'navText'}
      borderBottomWidth="2px"
      borderColor={isActive ? 'accent' : 'transparent'}
      pb={1}
      _hover={{ color: 'accent', textDecoration: 'none' }}
    >
      {label}
    </Link>
  )
}

const NavBar = () => {
  return (
    <HStack
      as="header"
      justify="space-between"
      px="gutter"
      py={3}
      bg="navBg"
      color="navText"
      borderBottomWidth="1px"
      borderColor="divider"
    >
      <RouterLink to="/" aria-label="Mira's Closet home">
        <Image src={logo} alt="Mira's Closet" boxSize="80px" />
      </RouterLink>

      <HStack as="nav" aria-label="Main" spacing={12} display={{ base: 'none', lg: 'flex' }}>
        {links.map((link) => (
          <NavItem key={link.to} {...link} />
        ))}
      </HStack>

      <HStack spacing={2}>
        <Menu>
          <MenuButton
            as={IconButton}
            aria-label="Open navigation menu"
            icon={<FiMenu />}
            variant="ghost"
            color="accent"
            _hover={{ bg: 'whiteAlpha.300' }}
            display={{ base: 'inline-flex', lg: 'none' }}
          />
          <MenuList bg="surface" color="appText" borderColor="divider">
            {links.map((link) => (
              <MenuItem
                key={link.to}
                as={RouterLink}
                to={link.to}
                bg="transparent"
                _hover={{ bg: 'appBg' }}
                _focus={{ bg: 'appBg' }}
              >
                {link.label}
              </MenuItem>
            ))}
          </MenuList>
        </Menu>
        <ThemeToggle />
      </HStack>
    </HStack>
  )
}

export default NavBar
