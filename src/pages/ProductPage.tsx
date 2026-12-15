import { useState } from 'react'
import {
  Badge,
  Box,
  Button,
  Grid,
  Heading,
  HStack,
  IconButton,
  Image,
  Input,
  Stack,
  Text,
  Wrap,
  WrapItem,
} from '@chakra-ui/react'
import { FiMinus, FiPlus } from 'react-icons/fi'
import { useParams } from 'react-router-dom'
import { categoryLabels } from '../data/categories'
import { getById } from '../data/products'

const formatPrice = (price: number) => `GH\u20B5 ${price.toLocaleString()}`

interface ProductGalleryProps {
  images: string[]
  name: string
}

const ProductGallery = ({ images, name }: ProductGalleryProps) => {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const selectedImage = images[selectedIndex] ?? images[0]

  return (
    <Stack spacing={4}>
      <Box
        borderWidth="1px"
        borderColor="divider"
        borderRadius="card"
        overflow="hidden"
        bg="surface"
      >
        <Box aspectRatio="4 / 5" bg="appBg">
          <Image
            src={selectedImage}
            alt={`${name} image ${selectedIndex + 1}`}
            w="100%"
            h="100%"
            objectFit="cover"
          />
        </Box>
      </Box>
      {images.length > 1 ? (
        <HStack spacing={3} overflowX="auto" py={1} aria-label="Product images">
          {images.map((image, index) => {
            const isSelected = index === selectedIndex

            return (
              <Button
                key={image}
                onClick={() => setSelectedIndex(index)}
                variant="unstyled"
                minW="72px"
                w="72px"
                h="96px"
                borderRadius="md"
                overflow="hidden"
                borderWidth="2px"
                borderColor={isSelected ? 'accent' : 'divider'}
                opacity={isSelected ? 1 : 0.72}
                flexShrink={0}
                _hover={{ opacity: 1, borderColor: 'accent' }}
                _focusVisible={{
                  outline: '2px solid',
                  outlineColor: 'accent',
                  outlineOffset: '2px',
                }}
                aria-label={`Show image ${index + 1} of ${images.length}`}
                aria-pressed={isSelected}
              >
                <Image
                  src={image}
                  alt=""
                  aria-hidden="true"
                  w="100%"
                  h="100%"
                  objectFit="cover"
                  loading="lazy"
                  draggable={false}
                />
              </Button>
            )
          })}
        </HStack>
      ) : null}
    </Stack>
  )
}

interface PurchaseOptionsProps {
  sizes: string[]
  colors: string[]
}

const PurchaseOptions = ({ sizes, colors }: PurchaseOptionsProps) => {
  const [selectedSize, setSelectedSize] = useState(sizes[0] ?? '')
  const [selectedColor, setSelectedColor] = useState(colors[0] ?? '')
  const [quantity, setQuantity] = useState(1)

  const updateQuantity = (value: number) => {
    if (Number.isNaN(value)) return
    setQuantity(Math.max(1, Math.min(99, Math.floor(value))))
  }

  return (
    <Stack spacing={5} w="full" pt={2}>
      <Box>
        <Text fontSize="sm" fontWeight="semibold" mb={3}>
          Size
        </Text>
        <Wrap spacing={2}>
          {sizes.map((size) => {
            const isSelected = size === selectedSize
            return (
              <WrapItem key={size}>
                <Button
                  size="sm"
                  variant="outline"
                  borderRadius="pill"
                  borderColor={isSelected ? 'accent' : 'divider'}
                  bg={isSelected ? 'navBg' : 'transparent'}
                  color={isSelected ? 'navText' : 'appText'}
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={isSelected}
                  _hover={{ borderColor: 'accent' }}
                  _focusVisible={{
                    outline: '2px solid',
                    outlineColor: 'accent',
                    outlineOffset: '2px',
                  }}
                >
                  {size}
                </Button>
              </WrapItem>
            )
          })}
        </Wrap>
      </Box>

      <Box>
        <Text fontSize="sm" fontWeight="semibold" mb={3}>
          Color
        </Text>
        <Wrap spacing={2}>
          {colors.map((color) => {
            const isSelected = color === selectedColor
            return (
              <WrapItem key={color}>
                <Button
                  size="sm"
                  variant="outline"
                  borderRadius="pill"
                  borderColor={isSelected ? 'accent' : 'divider'}
                  bg={isSelected ? 'navBg' : 'transparent'}
                  color={isSelected ? 'navText' : 'appText'}
                  onClick={() => setSelectedColor(color)}
                  aria-pressed={isSelected}
                  _hover={{ borderColor: 'accent' }}
                  _focusVisible={{
                    outline: '2px solid',
                    outlineColor: 'accent',
                    outlineOffset: '2px',
                  }}
                >
                  {color}
                </Button>
              </WrapItem>
            )
          })}
        </Wrap>
      </Box>

      <Box>
        <Text fontSize="sm" fontWeight="semibold" mb={3} id="quantity-label">
          Quantity
        </Text>
        <HStack spacing={3}>
          <IconButton
            aria-label="Decrease quantity"
            icon={<FiMinus />}
            variant="outline"
            borderColor="divider"
            onClick={() => updateQuantity(quantity - 1)}
            isDisabled={quantity <= 1}
            _hover={{ borderColor: 'accent' }}
          />
          <Input
            aria-labelledby="quantity-label"
            type="number"
            min={1}
            max={99}
            value={quantity}
            onChange={(event) => updateQuantity(Number(event.target.value))}
            w="72px"
            textAlign="center"
            bg="surface"
            borderColor="divider"
            _focusVisible={{
              borderColor: 'accent',
              boxShadow: '0 0 0 1px var(--chakra-colors-accent)',
            }}
          />
          <IconButton
            aria-label="Increase quantity"
            icon={<FiPlus />}
            variant="outline"
            borderColor="divider"
            onClick={() => updateQuantity(quantity + 1)}
            isDisabled={quantity >= 99}
            _hover={{ borderColor: 'accent' }}
          />
        </HStack>
      </Box>
    </Stack>
  )
}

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
        <ProductGallery key={product.id} images={product.images} name={product.name} />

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
          <PurchaseOptions key={product.id} sizes={product.sizes} colors={product.colors} />
        </Stack>
      </Grid>
    </Box>
  )
}

export default ProductPage
