import { Box, Heading, SimpleGrid, Text } from '@chakra-ui/react'
import { getAllProducts, sortProducts } from '../data/products'
import ProductCard from './ProductCard'

const NewlyAddedProducts = () => {
  const products = sortProducts(getAllProducts(), 'newest').slice(0, 4)

  return (
    <Box
      as="section"
      aria-labelledby="newly-added-heading"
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
          Just arrived
        </Text>
        <Heading
          id="newly-added-heading"
          as="h2"
          mt={2}
          fontFamily="heading"
          fontSize={{ base: '3xl', md: '4xl' }}
        >
          Newly Added
        </Heading>
        <Text mt={3} maxW="2xl" opacity={0.8}>
          The latest pieces to land at Mira&apos;s Closet.
        </Text>
      </Box>

      <SimpleGrid columns={{ base: 2, md: 4 }} spacing={{ base: 3, md: 5 }}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </SimpleGrid>
    </Box>
  )
}

export default NewlyAddedProducts
