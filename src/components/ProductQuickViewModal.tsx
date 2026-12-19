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
  Skeleton,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalOverlay,
  Stack,
  Text,
  useToast,
  Wrap,
  WrapItem,
} from '@chakra-ui/react'
import { FiMinus, FiPlus } from 'react-icons/fi'
import { Link as RouterLink } from 'react-router-dom'
import { categoryLabels } from '../data/categories'
import type { Product } from '../data/product'
import { useCart } from '../features/cart/useCart'

const formatPrice = (price: number) => `GH\u20B5 ${price.toLocaleString()}`

const QuickViewImage = ({
  src,
  alt,
  onLoaded,
}: {
  src: string
  alt: string
  onLoaded: () => void
}) => {
  const [loaded, setLoaded] = useState(false)

  const handleLoaded = () => {
    setLoaded(true)
    onLoaded()
  }

  return (
    <>
      <Skeleton
        position="absolute"
        inset={0}
        w="100%"
        h="100%"
        isLoaded={loaded}
        fadeDuration={0.3}
      />
      <Image
        src={src}
        alt={alt}
        w="100%"
        h="100%"
        objectFit="cover"
        draggable={false}
        opacity={loaded ? 1 : 0}
        transition="opacity 0.3s ease"
        onLoad={handleLoaded}
        onError={handleLoaded}
      />
    </>
  )
}

interface ProductQuickViewModalProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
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
    <Stack spacing={4} w="full" pt={1}>
      <Box>
        <Text fontSize="sm" fontWeight="semibold" mb={2}>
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
                >
                  {size}
                </Button>
              </WrapItem>
            )
          })}
        </Wrap>
      </Box>
      <Box>
        <Text fontSize="sm" fontWeight="semibold" mb={2}>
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
                >
                  {color}
                </Button>
              </WrapItem>
            )
          })}
        </Wrap>
      </Box>
      <Box>
        <Text fontSize="sm" fontWeight="semibold" mb={2} id="quick-view-quantity-label">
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
            aria-labelledby="quick-view-quantity-label"
            type="number"
            min={1}
            max={99}
            value={quantity}
            onChange={(event) => updateQuantity(Number(event.target.value))}
            w="72px"
            textAlign="center"
            bg="surface"
            borderColor="divider"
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
        size="md"
        w={{ base: 'full', sm: 'auto' }}
        px={8}
        _hover={{ bg: 'accent', opacity: 0.9 }}
        onClick={() => onAddToCart({ size: selectedSize, color: selectedColor, quantity })}
        isDisabled={!selectedSize || !selectedColor}
      >
        Add to cart
      </Button>
    </Stack>
  )
}

const ProductQuickViewModal = ({ product, isOpen, onClose }: ProductQuickViewModalProps) => {
  const { dispatch } = useCart()
  const toast = useToast()
  const [loadedProductId, setLoadedProductId] = useState<number | null>(null)
  const contentLoaded = loadedProductId === (product?.id ?? null)

  if (!product) return null

  const handleClose = () => {
    setLoadedProductId(null)
    onClose()
  }

  const price = product.salePrice ?? product.price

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
    handleClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="4xl" isCentered scrollBehavior="inside">
      <ModalOverlay bg="blackAlpha.600" />
      <ModalContent bg="surface" color="appText" mx={4} overflow="hidden">
        <ModalCloseButton aria-label="Close quick view" zIndex={1} />
        <ModalBody p={{ base: 4, md: 6 }}>
          <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={{ base: 5, md: 8 }}>
            <Box borderRadius="card" overflow="hidden" bg="appBg">
              <Box aspectRatio="4 / 5" position="relative">
                <QuickViewImage
                  key={`${product.id}-${isOpen}`}
                  src={product.images[0]}
                  alt={product.name}
                  onLoaded={() => setLoadedProductId(product.id)}
                />
              </Box>
            </Box>
            <Stack spacing={4} align="flex-start" w="full">
              <Skeleton isLoaded={contentLoaded} w="fit-content">
                <Text
                  fontSize="xs"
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
                  <Heading
                    as="h2"
                    fontFamily="heading"
                    fontSize={{ base: '2xl', md: '3xl' }}
                    mb={2}
                  >
                    {product.name}
                  </Heading>
                </Skeleton>
                <Skeleton isLoaded={contentLoaded} w="fit-content">
                  <HStack spacing={3} align="baseline">
                    <Text fontSize="xl" fontWeight="semibold">
                      {formatPrice(price)}
                    </Text>
                    {product.salePrice ? (
                      <>
                        <Text fontSize="md" opacity={0.6} textDecoration="line-through">
                          {formatPrice(product.price)}
                        </Text>
                        <Badge
                          bg="accent"
                          color="ink"
                          borderRadius="full"
                          px={3}
                          py={1}
                          fontSize="xs"
                        >
                          Sale
                        </Badge>
                      </>
                    ) : null}
                  </HStack>
                </Skeleton>
              </Box>
              <Skeleton isLoaded={contentLoaded} w="full">
                <Text fontSize="sm" opacity={0.85} noOfLines={4}>
                  {product.description}
                </Text>
              </Skeleton>
              <PurchaseOptions
                key={product.id}
                sizes={product.sizes}
                colors={product.colors}
                onAddToCart={handleAddToCart}
              />
              <Button
                as={RouterLink}
                to={`/product/${product.id}`}
                variant="link"
                color="accent"
                size="sm"
                onClick={handleClose}
              >
                View full details
              </Button>
            </Stack>
          </Grid>
        </ModalBody>
      </ModalContent>
    </Modal>
  )
}

export default ProductQuickViewModal
