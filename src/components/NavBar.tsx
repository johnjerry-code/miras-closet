import { useRef } from 'react'
import {
  Box,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  Heading,
  HStack,
  IconButton,
  Image,
  Link,
  Stack,
  useDisclosure,
} from '@chakra-ui/react'
import { FiMenu } from 'react-icons/fi'
import { Link as RouterLink, useMatch } from 'react-router-dom'
import logo from '../assets/logo.webp'
import { CategoryLinks } from './CategoryNav'
import ThemeToggle from './ThemeToggle'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Catalogue', to: '/catalogue' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

interface NavItemProps {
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
      py={2}
      _hover={{ color: 'accent', textDecoration: 'none' }}
      _focusVisible={{ outline: '2px solid', outlineColor: 'accent', outlineOffset: '2px' }}
    >
      {label}
    </Link>
  )
}

const DrawerNavItem = ({ label, to, onNavigate }: NavItemProps & { onNavigate: () => void }) => {
  const isActive = Boolean(useMatch(to))

  return (
    <Link
      as={RouterLink}
      to={to}
      onClick={onNavigate}
      aria-current={isActive ? 'page' : undefined}
      display="block"
      px={3}
      py={2}
      borderRadius="md"
      fontWeight={isActive ? 'semibold' : 'medium'}
      bg={isActive ? 'appBg' : 'transparent'}
      borderLeftWidth="3px"
      borderColor={isActive ? 'accent' : 'transparent'}
      _hover={{ bg: 'appBg', textDecoration: 'none' }}
    >
      {label}
    </Link>
  )
}

const NavBar = () => {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  return (
    <>
      <HStack
        as="header"
        justify="space-between"
        px="gutter"
        py={3}
        bg="navBg"
        color="navText"
        borderBottomWidth="1px"
        borderColor="divider"
        position="sticky"
        top={0}
        zIndex="sticky"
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
          <IconButton
            ref={menuButtonRef}
            aria-label="Open navigation menu"
            icon={<FiMenu />}
            variant="ghost"
            color="accent"
            _hover={{ bg: 'whiteAlpha.300' }}
            display={{ base: 'inline-flex', lg: 'none' }}
            onClick={onOpen}
            aria-haspopup="dialog"
            aria-expanded={isOpen}
          />
          <ThemeToggle />
        </HStack>
      </HStack>

      <Drawer
        isOpen={isOpen}
        onClose={onClose}
        finalFocusRef={menuButtonRef}
        placement="left"
        size="xs"
      >
        <DrawerOverlay />
        <DrawerContent bg="surface" color="appText" aria-label="Navigation">
          <DrawerCloseButton aria-label="Close navigation" />
          <DrawerHeader borderBottomWidth="1px" borderColor="divider">
            Menu
          </DrawerHeader>
          <DrawerBody px="gutter" py={4}>
            <Stack as="nav" aria-label="Main" spacing={1} mb={6}>
              {links.map((link) => (
                <DrawerNavItem key={link.to} {...link} onNavigate={onClose} />
              ))}
            </Stack>
            <Box as="nav" aria-labelledby="drawer-categories-heading">
              <Heading
                id="drawer-categories-heading"
                as="h2"
                fontSize="sm"
                textTransform="uppercase"
                letterSpacing="wide"
                mb={2}
              >
                Categories
              </Heading>
              <CategoryLinks onNavigate={onClose} />
            </Box>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  )
}

export default NavBar
