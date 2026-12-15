import { Box, Heading, SimpleGrid, Text } from '@chakra-ui/react'
import { getAllProducts } from '../data/products'
import ProductCard from './ProductCard'

const FeaturedProducts = () => {
  const products = getAllProducts().filter((product) => product.featured)

  return (
    <Box
      as="section"
      aria-labelledby="featured-products-heading"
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
          Curated for you
        </Text>
        <Heading
          id="featured-products-heading"
          as="h2"
          mt={2}
          fontFamily="heading"
          fontSize={{ base: '3xl', md: '4xl' }}
        >
          Featured Pieces
        </Heading>
        <Text mt={3} maxW="2xl" opacity={0.8}>
          Signature styles chosen for their craft, presence, and timeless appeal.
        </Text>
      </Box>

      <SimpleGrid columns={{ base: 2, md: 3, lg: 4 }} spacing={{ base: 3, md: 5 }}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </SimpleGrid>
    </Box>
  )
}

export default FeaturedProducts
