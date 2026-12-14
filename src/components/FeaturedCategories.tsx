import {
  Box,
  Flex,
  Heading,
  HStack,
  Icon,
  Image,
  Link,
  SimpleGrid,
  Text,
  VStack,
} from '@chakra-ui/react'
import { FiArrowRight } from 'react-icons/fi'
import { Link as RouterLink } from 'react-router-dom'
import { categories, categoryLabels } from '../data/categories'
import { getByCategory } from '../data/products'
import type { Product } from '../data/product'

const formatPrice = (price: number) => `GH\u20B5 ${price.toLocaleString()}`

type CategoryProductCardProps = {
  product: Product
}

const CategoryProductCard = ({ product }: CategoryProductCardProps) => {
  const price = product.salePrice ?? product.price

  return (
    <Link
      as={RouterLink}
      to={`/product/${product.id}`}
      display="block"
      bg="surface"
      borderWidth="1px"
      borderColor="divider"
      borderRadius="card"
      overflow="hidden"
      boxShadow="sm"
      transition="box-shadow 0.2s ease"
      _hover={{ textDecoration: 'none', boxShadow: 'lg' }}
      _focusVisible={{ outline: '2px solid', outlineColor: 'accent', outlineOffset: '3px' }}
    >
      <Box aspectRatio="4 / 5" overflow="hidden" bg="appBg">
        <Image
          src={product.images[0]}
          alt={product.name}
          w="100%"
          h="100%"
          objectFit="cover"
          loading="lazy"
          draggable={false}
        />
      </Box>
      <VStack align="flex-start" spacing={1} p={{ base: 3, md: 4 }}>
        <Text
          fontSize="xs"
          fontWeight="semibold"
          letterSpacing="wide"
          textTransform="uppercase"
          color="accent"
        >
          {categoryLabels[product.category]}
        </Text>
        <Heading as="h4" fontSize={{ base: 'sm', md: 'md' }} fontFamily="heading" noOfLines={2}>
          {product.name}
        </Heading>
        <HStack spacing={2} pt={1}>
          <Text fontWeight="semibold">{formatPrice(price)}</Text>
          {product.salePrice ? (
            <Text fontSize="sm" opacity={0.6} textDecoration="line-through">
              {formatPrice(product.price)}
            </Text>
          ) : null}
        </HStack>
      </VStack>
    </Link>
  )
}

const FeaturedCategories = () => {
  return (
    <Box
      as="section"
      aria-labelledby="featured-categories-heading"
      maxW="6xl"
      mx="auto"
      px="gutter"
      py={{ base: 12, md: 16 }}
    >
      <Box mb={{ base: 8, md: 10 }}>
        <Text
          fontSize="sm"
          fontWeight="semibold"
          letterSpacing="widest"
          textTransform="uppercase"
          color="accent"
        >
          Collections
        </Text>
        <Heading
          id="featured-categories-heading"
          as="h2"
          mt={2}
          fontFamily="heading"
          fontSize={{ base: '3xl', md: '4xl' }}
        >
          Shop by Category
        </Heading>
        <Text mt={3} maxW="2xl" opacity={0.8}>
          Four edits, one wardrobe. Explore dresses, bags, heels and jewelry selected for the
          season.
        </Text>
      </Box>

      <VStack spacing={{ base: 10, md: 14 }} align="stretch">
        {categories.map((category) => {
          const products = getByCategory(category).slice(0, 4)

          return (
            <Box key={category} data-category={category}>
              <Flex
                direction={{ base: 'column', sm: 'row' }}
                align={{ base: 'flex-start', sm: 'flex-end' }}
                justify="space-between"
                gap={3}
                mb={{ base: 4, md: 5 }}
              >
                <Box>
                  <Heading as="h3" fontFamily="heading" fontSize={{ base: '2xl', md: '3xl' }}>
                    {categoryLabels[category]}
                  </Heading>
                  <Text mt={1} fontSize="sm" opacity={0.75}>
                    {products.length} {products.length === 1 ? 'piece' : 'pieces'} to explore
                  </Text>
                </Box>
              </Flex>

              <SimpleGrid columns={{ base: 2, md: 4 }} spacing={{ base: 3, md: 5 }}>
                {products.map((product) => (
                  <CategoryProductCard key={product.id} product={product} />
                ))}
              </SimpleGrid>

              <Flex justify={{ base: 'flex-start', md: 'flex-end' }} mt={5}>
                <Link
                  as={RouterLink}
                  to={`/catalogue?category=${category}`}
                  display="inline-flex"
                  alignItems="center"
                  gap={2}
                  pb={1}
                  borderBottomWidth="1px"
                  borderColor="accent"
                  fontWeight="semibold"
                  whiteSpace="nowrap"
                  _hover={{ color: 'accent', textDecoration: 'none' }}
                  _focusVisible={{
                    outline: '2px solid',
                    outlineColor: 'accent',
                    outlineOffset: '3px',
                  }}
                >
                  View all {categoryLabels[category].toLowerCase()}{' '}
                  <Icon as={FiArrowRight} aria-hidden />
                </Link>
              </Flex>
            </Box>
          )
        })}
      </VStack>
    </Box>
  )
}

export default FeaturedCategories
