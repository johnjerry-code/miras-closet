import { Badge, Box, Heading, HStack, Image, Link, Text, VStack } from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'
import { categoryLabels } from '../data/categories'
import type { Product } from '../data/product'

const formatPrice = (price: number) => `GH\u20B5 ${price.toLocaleString()}`

interface ProductCardProps {
  product: Product
  headingLevel?: 'h3' | 'h4'
}

const ProductCard = ({ product, headingLevel = 'h3' }: ProductCardProps) => {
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
      <Box aspectRatio="4 / 5" overflow="hidden" bg="appBg" position="relative">
        <Image
          src={product.images[0]}
          alt={product.name}
          w="100%"
          h="100%"
          objectFit="cover"
          loading="lazy"
          draggable={false}
        />
        {product.salePrice ? (
          <Badge
            position="absolute"
            top={3}
            left={3}
            bg="accent"
            color="ink"
            borderRadius="full"
            px={3}
            py={1}
            fontSize="xs"
            letterSpacing="wide"
          >
            Sale
          </Badge>
        ) : null}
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
        <Heading
          as={headingLevel}
          fontSize={{ base: 'sm', md: 'md' }}
          fontFamily="heading"
          noOfLines={2}
        >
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

export default ProductCard
