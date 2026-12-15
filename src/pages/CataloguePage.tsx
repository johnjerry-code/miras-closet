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
  SimpleGrid,
  Text,
  useDisclosure,
} from '@chakra-ui/react'
import { FiSearch, FiSliders } from 'react-icons/fi'
import { useSearchParams } from 'react-router-dom'
import { CategoryLinks } from '../components/CategoryNav'
import ProductCard from '../components/ProductCard'
import { categories, categoryLabels, type Category } from '../data/categories'
import { getAllProducts, getByCategory } from '../data/products'

interface SearchInputProps {
  initialValue: string
  onDebouncedChange: (value: string) => void
}

const SearchInput = ({ initialValue, onDebouncedChange }: SearchInputProps) => {
  const [value, setValue] = useState(initialValue)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      onDebouncedChange(value.trim())
    }, 300)

    return () => window.clearTimeout(timer)
  }, [value, onDebouncedChange])

  return (
    <InputGroup w={{ base: 'full', md: '280px' }}>
      <InputLeftElement pointerEvents="none" color="accent">
        <FiSearch aria-hidden />
      </InputLeftElement>
      <Input
        value={value}
        onChange={(event) => setValue(event.target.value)}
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
  )
}

const CataloguePage = () => {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const filterButtonRef = useRef<HTMLButtonElement>(null)
  const [searchParams, setSearchParams] = useSearchParams()
  const selected = searchParams.get('category')
  const category = categories.includes(selected as Category) ? (selected as Category) : null
  const queryParam = searchParams.get('q') ?? ''

  const handleSearchChange = (trimmed: string) => {
    if (trimmed === queryParam) return
    const next = new URLSearchParams(searchParams)
    if (trimmed) {
      next.set('q', trimmed)
    } else {
      next.delete('q')
    }
    setSearchParams(next, { replace: true })
  }

  const term = queryParam.trim().toLowerCase()
  const products = (category ? getByCategory(category) : getAllProducts()).filter((product) =>
    term ? product.name.toLowerCase().includes(term) : true,
  )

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
          <SearchInput
            key={queryParam}
            initialValue={queryParam}
            onDebouncedChange={handleSearchChange}
          />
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

      <SimpleGrid columns={{ base: 2, md: 3 }} spacing={{ base: 3, md: 5 }}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </SimpleGrid>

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
