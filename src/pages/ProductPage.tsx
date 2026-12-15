import { Badge, Box, Grid, Heading, HStack, Image, Stack, Text } from '@chakra-ui/react'
import { useParams } from 'react-router-dom'
import { categoryLabels } from '../data/categories'
import { getById } from '../data/products'

const formatPrice = (price: number) => `GH\u20B5 ${price.toLocaleString()}`

const ProductPage = () => {
  const { id } = useParams()
  const product = id ? getById(id) : undefined

  if (!product) {
    return (
      <Box maxW="6xl" mx="auto" px="gutter" py={{ base: 10, md: 16 }}>
        <Heading as="h1" fontFamily="heading" fontSize={{ base: '3xl', md: '4xl' }} mb={3}>
          Product not found
        </Heading>
        <Text opacity={0.8}>We could not find a product with the id “{id ?? ''}”.</Text>
      </Box>
    )
  }

  const price = product.salePrice ?? product.price

  return (
    <Box as="section" maxW="6xl" mx="auto" px="gutter" py={{ base: 8, md: 12 }}>
      <Grid templateColumns={{ base: '1fr', lg: '1.1fr 0.9fr' }} gap={{ base: 8, lg: 12 }}>
        <Box
          borderWidth="1px"
          borderColor="divider"
          borderRadius="card"
          overflow="hidden"
          bg="surface"
        >
          <Box aspectRatio="4 / 5" bg="appBg">
            <Image src={product.images[0]} alt={product.name} w="100%" h="100%" objectFit="cover" />
          </Box>
        </Box>

        <Stack spacing={5} align="flex-start" py={{ base: 0, lg: 4 }}>
          <Text
            fontSize="sm"
            fontWeight="semibold"
            letterSpacing="widest"
            textTransform="uppercase"
            color="accent"
          >
            {categoryLabels[product.category]}
          </Text>
          <Box>
            <Heading as="h1" fontFamily="heading" fontSize={{ base: '3xl', md: '5xl' }} mb={3}>
              {product.name}
            </Heading>
            <HStack spacing={3} align="baseline">
              <Text fontSize="2xl" fontWeight="semibold">
                {formatPrice(price)}
              </Text>
              {product.salePrice ? (
                <>
                  <Text fontSize="lg" opacity={0.6} textDecoration="line-through">
                    {formatPrice(product.price)}
                  </Text>
                  <Badge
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
                </>
              ) : null}
            </HStack>
          </Box>
          <Text fontSize={{ base: 'md', md: 'lg' }} lineHeight="tall" maxW="60ch">
            {product.description}
          </Text>
        </Stack>
      </Grid>
    </Box>
  )
}

export default ProductPage
