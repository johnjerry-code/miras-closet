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
  Skeleton,
  Stack,
  Text,
  useToast,
  Wrap,
  WrapItem,
} from '@chakra-ui/react'
import { FiMinus, FiPlus, FiShare2 } from 'react-icons/fi'
import { useParams } from 'react-router-dom'
import { Head } from 'vite-react-ssg'
import { categoryLabels } from '../data/categories'
import { getById } from '../data/products'
import { useCart } from '../features/cart/useCart'
import { config } from '../config/config'

const formatPrice = (price: number) => `GH\u20B5 ${price.toLocaleString()}`

interface ProductGalleryProps {
  images: string[]
  name: string
  onImageLoaded: () => void
}

const ProductGallery = ({ images, name, onImageLoaded }: ProductGalleryProps) => {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [imageLoaded, setImageLoaded] = useState(false)
  const selectedImage = images[selectedIndex] ?? images[0]

  const handleImageLoaded = () => {
    setImageLoaded(true)
    onImageLoaded()
  }

  return (
    <Stack spacing={4}>
      <Box
        borderWidth="1px"
        borderColor="divider"
        borderRadius="card"
        overflow="hidden"
        bg="surface"
      >
        <Box aspectRatio="4 / 5" bg="appBg" position="relative">
          <Skeleton
            position="absolute"
            inset={0}
            w="100%"
            h="100%"
            isLoaded={imageLoaded}
            fadeDuration={0.3}
          />
          <Image
            src={selectedImage}
            alt={`${name} image ${selectedIndex + 1}`}
            w="100%"
            h="100%"
            objectFit="cover"
            opacity={imageLoaded ? 1 : 0}
            transition="opacity 0.3s ease"
            onLoad={handleImageLoaded}
            onError={handleImageLoaded}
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
  onAddToCart: (selection: { size: string; color: string; quantity: number }) => void
}

const PurchaseOptions = ({ sizes, colors, onAddToCart }: PurchaseOptionsProps) => {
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

      <Button
        bg="accent"
        color="ink"
        borderRadius="pill"
        size="lg"
        w={{ base: 'full', sm: 'auto' }}
        px={10}
        _hover={{ bg: 'accent', opacity: 0.9 }}
        _active={{ opacity: 0.85 }}
        _focusVisible={{ outline: '2px solid', outlineColor: 'accent', outlineOffset: '3px' }}
        onClick={() => onAddToCart({ size: selectedSize, color: selectedColor, quantity })}
        isDisabled={!selectedSize || !selectedColor}
      >
        Add to cart
      </Button>
    </Stack>
  )
}

const ProductPage = () => {
  const { id } = useParams()
  const product = id ? getById(id) : undefined
  const { dispatch } = useCart()
  const toast = useToast()
  const [loadedProductId, setLoadedProductId] = useState<number | null>(null)
  const contentLoaded = loadedProductId === (product?.id ?? null)

  if (!product) {
    return (
      <Box maxW="6xl" mx="auto" px="gutter" py={{ base: 10, md: 16 }}>
        <Head>
          <title>{`Product not found | ${config.site.name}`}</title>
          <meta name="robots" content="noindex" />
        </Head>
        <Heading as="h1" fontFamily="heading" fontSize={{ base: '3xl', md: '4xl' }} mb={3}>
          Product not found
        </Heading>
        <Text opacity={0.8}>We could not find a product with the id “{id ?? ''}”.</Text>
      </Box>
    )
  }

  const price = product.salePrice ?? product.price
  const pageTitle = `${product.name} | ${config.site.name}`
  const productUrl = config.site.url ? `${config.site.url}/product/${product.id}` : undefined
  const imageUrl = config.site.url ? `${config.site.url}${product.images[0]}` : product.images[0]

  const handleAddToCart = (selection: { size: string; color: string; quantity: number }) => {
    dispatch({
      type: 'add',
      quantity: selection.quantity,
      item: {
        productId: product.id,
        name: product.name,
        price,
        image: product.images[0],
        size: selection.size,
        color: selection.color,
      },
    })
    toast({
      title: 'Added to cart',
      description: `${product.name} (${selection.size}, ${selection.color})`,
      status: 'success',
      duration: 2500,
      isClosable: true,
      position: 'bottom-right',
    })
  }

  const handleShare = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : (productUrl ?? '')

    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({ title: product.name, text: product.description, url })
        return
      }
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url)
        toast({
          title: 'Link copied',
          status: 'success',
          duration: 2000,
          isClosable: true,
          position: 'bottom-right',
        })
        return
      }
      window.prompt('Copy this link:', url)
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
      toast({
        title: 'Could not share link',
        status: 'error',
        duration: 2500,
        isClosable: true,
        position: 'bottom-right',
      })
    }
  }

  return (
    <Box as="section" maxW="6xl" mx="auto" px="gutter" py={{ base: 8, md: 12 }}>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={product.description} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={product.description} />
        <meta property="og:image" content={imageUrl} />
        <meta property="og:type" content="product" />
        {productUrl ? <meta property="og:url" content={productUrl} /> : null}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={product.description} />
        <meta name="twitter:image" content={imageUrl} />
      </Head>
      <Grid templateColumns={{ base: '1fr', lg: '1.1fr 0.9fr' }} gap={{ base: 8, lg: 12 }}>
        <ProductGallery
          key={product.id}
          images={product.images}
          name={product.name}
          onImageLoaded={() => setLoadedProductId(product.id)}
        />

        <Stack spacing={5} align="flex-start" py={{ base: 0, lg: 4 }} w="full">
          <Skeleton isLoaded={contentLoaded} w="fit-content">
            <Text
              fontSize="sm"
              fontWeight="semibold"
              letterSpacing="widest"
              textTransform="uppercase"
              color="accent"
            >
              {categoryLabels[product.category]}
            </Text>
          </Skeleton>
          <Box w="full">
            <Skeleton isLoaded={contentLoaded} w="full">
              <Heading as="h1" fontFamily="heading" fontSize={{ base: '3xl', md: '5xl' }} mb={3}>
                {product.name}
              </Heading>
            </Skeleton>
            <Skeleton isLoaded={contentLoaded} w="fit-content">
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
            </Skeleton>
          </Box>
          <Skeleton isLoaded={contentLoaded} w="full" maxW="60ch">
            <Text fontSize={{ base: 'md', md: 'lg' }} lineHeight="tall" maxW="60ch">
              {product.description}
            </Text>
          </Skeleton>
          <HStack spacing={3} pt={1}>
            <Button
              variant="outline"
              borderColor="divider"
              leftIcon={<FiShare2 aria-hidden />}
              onClick={handleShare}
              _hover={{ borderColor: 'accent', color: 'accent' }}
            >
              Share
            </Button>
          </HStack>
          <PurchaseOptions
            key={product.id}
            sizes={product.sizes}
            colors={product.colors}
            onAddToCart={handleAddToCart}
          />
        </Stack>
      </Grid>
    </Box>
  )
}

export default ProductPage
