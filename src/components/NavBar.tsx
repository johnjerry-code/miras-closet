import { useRef, useState, type FormEvent } from 'react'
import {
  Badge,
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
  Input,
  InputGroup,
  InputLeftElement,
  Link,
  Stack,
  useDisclosure,
} from '@chakra-ui/react'
import { FiMenu, FiSearch, FiShoppingBag, FiX } from 'react-icons/fi'
import { Link as RouterLink, useMatch, useNavigate } from 'react-router-dom'
import logo from '../assets/logo.webp'
import { useCart } from '../features/cart/useCart'
import CartDrawer from './CartDrawer'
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
      color={isActive ? 'navAccent' : 'navText'}
      borderBottomWidth="2px"
      borderColor={isActive ? 'navAccent' : 'transparent'}
      py={2}
      _hover={{ color: 'navAccent', textDecoration: 'none' }}
      _focusVisible={{ outline: '2px solid', outlineColor: 'navAccent', outlineOffset: '2px' }}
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
      color="appText"
      _hover={{ bg: 'appBg', textDecoration: 'none' }}
      _focusVisible={{ outline: '2px solid', outlineColor: 'accent', outlineOffset: '2px' }}
    >
      {label}
    </Link>
  )
}

const NavBar = () => {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const cart = useDisclosure()
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const cartButtonRef = useRef<HTMLButtonElement>(null)
  const { itemCount } = useCart()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const searchInputRef = useRef<HTMLInputElement>(null)

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = search.trim()
    navigate(trimmed ? `/catalogue?q=${encodeURIComponent(trimmed)}` : '/catalogue')
    setIsSearchOpen(false)
  }

  const openSearch = () => {
    setIsSearchOpen(true)
    window.requestAnimationFrame(() => searchInputRef.current?.focus())
  }

  const closeSearch = () => {
    setIsSearchOpen(false)
    setSearch('')
  }

  return (
    <>
      <HStack
        as="header"
        justify="space-between"
        wrap={{ base: 'wrap', lg: 'nowrap' }}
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

        <Box
          as="form"
          onSubmit={handleSearch}
          display={{ base: 'none', lg: 'block' }}
          flex="1"
          minW={0}
          mx={6}
        >
          <InputGroup size="sm" w="full">
            <InputLeftElement pointerEvents="none" color="navAccent">
              <FiSearch />
            </InputLeftElement>
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              bg="whiteAlpha.200"
              borderColor="whiteAlpha.400"
              color="navText"
              _placeholder={{ color: 'whiteAlpha.800' }}
              _hover={{ borderColor: 'navAccent' }}
              _focusVisible={{
                borderColor: 'navAccent',
                boxShadow: '0 0 0 1px var(--chakra-colors-navAccent)',
              }}
            />
          </InputGroup>
        </Box>

        <HStack spacing={3} flexShrink={0}>
          <IconButton
            aria-label="Open search"
            icon={<FiSearch />}
            variant="ghost"
            color="navAccent"
            _hover={{ bg: 'whiteAlpha.300' }}
            display={{ base: 'inline-flex', lg: 'none' }}
            onClick={openSearch}
            aria-expanded={isSearchOpen}
            aria-controls="mobile-search"
          />
          <Box position="relative">
            <IconButton
              ref={cartButtonRef}
              aria-label="Open cart"
              icon={<FiShoppingBag />}
              variant="ghost"
              color="navAccent"
              _hover={{ bg: 'whiteAlpha.300' }}
              onClick={cart.onOpen}
              aria-haspopup="dialog"
              aria-expanded={cart.isOpen}
            />
            {itemCount > 0 ? (
              <Badge
                position="absolute"
                top="0"
                right="0"
                transform="translate(30%, -20%)"
                bg="accent"
                color="ink"
                borderRadius="full"
                minW="1.25rem"
                h="1.25rem"
                px={1}
                fontSize="xs"
                lineHeight="1.25rem"
                textAlign="center"
                pointerEvents="none"
              >
                {itemCount}
              </Badge>
            ) : null}
          </Box>
          <IconButton
            ref={menuButtonRef}
            aria-label="Open navigation menu"
            icon={<FiMenu />}
            variant="ghost"
            color="navAccent"
            _hover={{ bg: 'whiteAlpha.300' }}
            display={{ base: 'inline-flex', lg: 'none' }}
            onClick={onOpen}
            aria-haspopup="dialog"
            aria-expanded={isOpen}
          />
          <ThemeToggle />
        </HStack>

        {isSearchOpen ? (
          <Box
            as="form"
            id="mobile-search"
            onSubmit={handleSearch}
            display={{ base: 'block', lg: 'none' }}
            flex="1 0 100%"
            minW={0}
            mt={2}
          >
            <HStack spacing={2}>
              <InputGroup size="sm" flex="1">
                <InputLeftElement pointerEvents="none" color="navAccent">
                  <FiSearch />
                </InputLeftElement>
                <Input
                  ref={searchInputRef}
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search products..."
                  aria-label="Search products"
                  bg="whiteAlpha.200"
                  borderColor="whiteAlpha.400"
                  color="navText"
                  _placeholder={{ color: 'whiteAlpha.800' }}
                  _hover={{ borderColor: 'navAccent' }}
                  _focusVisible={{
                    borderColor: 'navAccent',
                    boxShadow: '0 0 0 1px var(--chakra-colors-navAccent)',
                  }}
                />
              </InputGroup>
              <IconButton
                aria-label="Close search"
                icon={<FiX />}
                variant="ghost"
                color="navAccent"
                _hover={{ bg: 'whiteAlpha.300' }}
                onClick={closeSearch}
              />
            </HStack>
          </Box>
        ) : null}
      </HStack>

      <CartDrawer isOpen={cart.isOpen} onClose={cart.onClose} finalFocusRef={cartButtonRef} />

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
