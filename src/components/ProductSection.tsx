import { Box, Heading, SimpleGrid, Text } from '@chakra-ui/react'
import type { Product } from '../data/product'
import ProductCard from './ProductCard'

interface ProductSectionProps {
  id: string
  eyebrow: string
  title: string
  description: string
  products: Product[]
  columns?: { base?: number;
     md?: number;
      lg?: number }
}

const ProductSection = ({
  id,
  eyebrow,
  title,
  description,
  products,
  columns = { base: 2, md: 3, lg: 4 },
}: ProductSectionProps) => {
  return (
    <Box
      as="section"
      aria-labelledby={id}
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
          {eyebrow}
        </Text>
        <Heading id={id} as="h2" mt={2} fontFamily="heading" fontSize={{ base: '3xl', md: '4xl' }}>
          {title}
        </Heading>
        <Text mt={3} maxW="2xl" opacity={0.8}>
          {description}
        </Text>
      </Box>

      <SimpleGrid columns={columns} spacing={{ base: 3, md: 5 }}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </SimpleGrid>
    </Box>
  )
}

export default ProductSection
