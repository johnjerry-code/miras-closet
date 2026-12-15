import { useEffect, useRef, useState } from 'react'
import {
  Box,
  Button,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  Flex,
  Heading,
  Input,
  InputGroup,
  InputLeftElement,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  SimpleGrid,
  Text,
  useColorModeValue,
  useDisclosure,
} from '@chakra-ui/react'
import { FiChevronDown, FiSearch, FiSliders } from 'react-icons/fi'
import { useSearchParams } from 'react-router-dom'
import { CategoryLinks } from '../components/CategoryNav'
import ProductCard from '../components/ProductCard'
import ProductQuickViewModal from '../components/ProductQuickViewModal'
import { categories, categoryLabels, type Category } from '../data/categories'
import { getAllProducts, getByCategory, sortProducts, type SortOption } from '../data/products'
import type { Product } from '../data/product'

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
]

const CataloguePage = () => {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const quickView = useDisclosure()
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null)
  const filterButtonRef = useRef<HTMLButtonElement>(null)
  const [searchParams, setSearchParams] = useSearchParams()
  const selected = searchParams.get('category')
  const category = categories.includes(selected as Category) ? (selected as Category) : null
  const queryParam = searchParams.get('q') ?? ''
  const sortParam = searchParams.get('sort')
  const sort: SortOption = sortOptions.some((option) => option.value === sortParam)
    ? (sortParam as SortOption)
    : 'newest'
  const [query, setQuery] = useState(queryParam)
  const lastSyncedRef = useRef(queryParam)

  useEffect(() => {
    if (lastSyncedRef.current === queryParam) return
    lastSyncedRef.current = queryParam
    setQuery(queryParam)
  }, [queryParam])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const trimmed = query.trim()
      if (trimmed === queryParam) return
      lastSyncedRef.current = trimmed
      const next = new URLSearchParams(searchParams)
      if (trimmed) {
        next.set('q', trimmed)
      } else {
        next.delete('q')
      }
      setSearchParams(next, { replace: true })
    }, 300)

    return () => window.clearTimeout(timer)
  }, [query, queryParam, searchParams, setSearchParams])

  const handleSortChange = (value: SortOption) => {
    const next = new URLSearchParams(searchParams)
    if (value === 'newest') {
      next.delete('sort')
    } else {
      next.set('sort', value)
    }
    setSearchParams(next, { replace: true })
  }

  const openQuickView = (product: Product) => {
    setQuickViewProduct(product)
    quickView.onOpen()
  }

  const closeQuickView = () => {
    quickView.onClose()
  }

  const term = query.trim().toLowerCase()
  const filtered = (category ? getByCategory(category) : getAllProducts()).filter((product) => {
    if (!term) return true
    return [product.name, product.description, product.category, ...product.colors]
      .join(' ')
      .toLowerCase()
      .includes(term)
  })
  const searched =
    term && sort === 'newest'
      ? [...filtered].sort((a, b) => {
          const aName = a.name.toLowerCase()
          const bName = b.name.toLowerCase()
          const aScore = aName.startsWith(term) ? 0 : aName.includes(term) ? 1 : 2
          const bScore = bName.startsWith(term) ? 0 : bName.includes(term) ? 1 : 2
          return aScore - bScore || aName.localeCompare(bName)
        })
      : filtered
  const products = sortProducts(searched, sort)
  const currentSortLabel = sortOptions.find((option) => option.value === sort)?.label ?? 'Newest'
  const optionHoverBg = useColorModeValue('blackAlpha.100', 'whiteAlpha.200')

  return (
    <Box
      as="section"
      aria-labelledby="catalogue-heading"
      maxW="6xl"
      mx="auto"
      px="gutter"
      py={{ base: 8, md: 12 }}
    >
      <Flex
        direction={{ base: 'column', md: 'row' }}
        align={{ base: 'flex-start', md: 'flex-end' }}
        justify="space-between"
        gap={4}
        mb={{ base: 6, md: 8 }}
      >
        <Box>
          <Text
            fontSize="sm"
            fontWeight="semibold"
            letterSpacing="widest"
            textTransform="uppercase"
            color="accent"
          >
            {category ? categoryLabels[category] : 'The collection'}
          </Text>
          <Heading
            id="catalogue-heading"
            as="h1"
            mt={2}
            fontFamily="heading"
            fontSize={{ base: '3xl', md: '5xl' }}
          >
            Catalogue
          </Heading>
          <Text mt={2} opacity={0.8}>
            {products.length} {products.length === 1 ? 'piece' : 'pieces'}
          </Text>
        </Box>

        <Flex
          w={{ base: 'full', md: 'auto' }}
          gap={3}
          align="center"
          direction={{ base: 'column', sm: 'row' }}
        >
          <InputGroup w={{ base: 'full', md: '260px' }}>
            <InputLeftElement pointerEvents="none" color="accent">
              <FiSearch aria-hidden />
            </InputLeftElement>
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name"
              aria-label="Search products by name"
              bg="surface"
              borderColor="divider"
              _focusVisible={{
                borderColor: 'accent',
                boxShadow: '0 0 0 1px var(--chakra-colors-accent)',
              }}
            />
          </InputGroup>
          <Menu matchWidth>
            <MenuButton
              as={Button}
              rightIcon={<FiChevronDown aria-hidden />}
              variant="outline"
              bg="surface"
              borderColor="divider"
              w={{ base: 'full', sm: '220px' }}
              textAlign="left"
              fontWeight="normal"
              aria-label={`Sort products: ${currentSortLabel}`}
              _hover={{ borderColor: 'accent' }}
              _active={{ bg: 'surface' }}
              _expanded={{ borderColor: 'accent' }}
            >
              {currentSortLabel}
            </MenuButton>
            <MenuList bg="surface" borderColor="divider" minW="0">
              {sortOptions.map((option) => {
                const isSelected = sort === option.value
                return (
                  <MenuItem
                    key={option.value}
                    onClick={() => handleSortChange(option.value)}
                    bg={isSelected ? 'navBg' : 'transparent'}
                    color={isSelected ? 'navText' : 'appText'}
                    _hover={{
                      bg: isSelected ? 'navBg' : optionHoverBg,
                      color: isSelected ? 'navText' : 'appText',
                    }}
                    _focus={{
                      bg: isSelected ? 'navBg' : optionHoverBg,
                      color: isSelected ? 'navText' : 'appText',
                    }}
                  >
                    {option.label}
                  </MenuItem>
                )
              })}
            </MenuList>
          </Menu>
          <Button
            ref={filterButtonRef}
            display={{ base: 'inline-flex', lg: 'none' }}
            onClick={onOpen}
            variant="outline"
            borderColor="divider"
            leftIcon={<FiSliders aria-hidden />}
            aria-label="Open filters"
            w={{ base: 'full', sm: 'auto' }}
            flexShrink={0}
          >
            Filters
          </Button>
        </Flex>
      </Flex>

      {products.length > 0 ? (
        <SimpleGrid columns={{ base: 2, md: 3 }} spacing={{ base: 3, md: 5 }}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onQuickView={openQuickView} />
          ))}
        </SimpleGrid>
      ) : (
        <Box
          borderWidth="1px"
          borderColor="divider"
          borderRadius="card"
          bg="surface"
          px={{ base: 6, md: 10 }}
          py={{ base: 10, md: 14 }}
          textAlign="center"
        >
          <Heading as="h2" fontFamily="heading" fontSize={{ base: 'xl', md: '2xl' }} mb={3}>
            No pieces found
          </Heading>
          <Text opacity={0.8} maxW="md" mx="auto">
            {query.trim()
              ? `No results for “${query.trim()}”. Try a different name.`
              : 'There are no products in this selection yet. Try another category.'}
          </Text>
        </Box>
      )}

      <ProductQuickViewModal
        product={quickViewProduct}
        isOpen={quickView.isOpen}
        onClose={closeQuickView}
      />

      <Drawer isOpen={isOpen} placement="left" onClose={onClose} finalFocusRef={filterButtonRef}>
        <DrawerOverlay />
        <DrawerContent bg="surface" color="appText" aria-label="Filters">
          <DrawerCloseButton aria-label="Close filters" />
          <DrawerHeader borderBottomWidth="1px" borderColor="divider">
            Filters
          </DrawerHeader>
          <DrawerBody px="gutter" py={4}>
            <Box as="nav" aria-labelledby="catalogue-categories-heading">
              <Heading
                id="catalogue-categories-heading"
                as="h2"
                fontSize="sm"
                textTransform="uppercase"
                letterSpacing="wide"
                mb={3}
              >
                Categories
              </Heading>
              <CategoryLinks onNavigate={onClose} />
            </Box>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  )
}

export default CataloguePage
