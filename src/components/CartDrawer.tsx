import type { RefObject } from 'react'
import {
  Box,
  Button,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  Flex,
  Heading,
  HStack,
  IconButton,
  Image,
  Stack,
  Text,
  VStack,
} from '@chakra-ui/react'
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi'
import { Link as RouterLink } from 'react-router-dom'
import { useCart } from '../features/cart/useCart'

const formatPrice = (price: number) =>
  `GH\u20B5 ${new Intl.NumberFormat('en-GH', { maximumFractionDigits: 2 }).format(price)}`

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
  finalFocusRef: RefObject<HTMLButtonElement | null>
}

const CartDrawer = ({ isOpen, onClose, finalFocusRef }: CartDrawerProps) => {
  const { state, dispatch } = useCart()

  return (
    <Drawer
      isOpen={isOpen}
      placement="right"
      onClose={onClose}
      finalFocusRef={finalFocusRef}
      size="md"
    >
      <DrawerOverlay />
      <DrawerContent bg="surface" color="appText" aria-label="Shopping cart">
        <DrawerCloseButton aria-label="Close cart" />
        <DrawerHeader borderBottomWidth="1px" borderColor="divider" fontFamily="heading">
          Your cart
        </DrawerHeader>

        <DrawerBody px={4} py={4}>
          {state.items.length === 0 ? (
            <VStack align="flex-start" spacing={3} py={8}>
              <Heading as="h3" size="sm" fontFamily="heading">
                Your cart is empty
              </Heading>
              <Text opacity={0.8}>Add a piece you love and it will appear here.</Text>
            </VStack>
          ) : (
            <Stack spacing={4} divider={<Box borderBottomWidth="1px" borderColor="divider" />}>
              {state.items.map((item) => (
                <Flex key={item.key} gap={4} align="flex-start">
                  <Box
                    w="88px"
                    h="110px"
                    flexShrink={0}
                    borderRadius="md"
                    overflow="hidden"
                    bg="appBg"
                    borderWidth="1px"
                    borderColor="divider"
                  >
                    <Image src={item.image} alt={item.name} w="100%" h="100%" objectFit="cover" />
                  </Box>
                  <Box flex="1" minW={0}>
                    <Flex justify="space-between" align="flex-start" gap={2}>
                      <Text fontWeight="semibold" noOfLines={2}>
                        {item.name}
                      </Text>
                      <IconButton
                        aria-label={`Remove ${item.name} (${item.size}, ${item.color}) from cart`}
                        icon={<FiTrash2 />}
                        variant="ghost"
                        size="sm"
                        color="appText"
                        _hover={{ color: 'red.400', bg: 'blackAlpha.50' }}
                        onClick={() => dispatch({ type: 'remove', key: item.key })}
                      />
                    </Flex>
                    <Text fontSize="sm" opacity={0.8} mt={1}>
                      Size: {item.size}
                    </Text>
                    <Text fontSize="sm" opacity={0.8}>
                      Color: {item.color}
                    </Text>
                    <HStack justify="space-between" mt={3} spacing={3} align="center">
                      <HStack spacing={2}>
                        <IconButton
                          aria-label={`Decrease quantity of ${item.name}`}
                          icon={<FiMinus />}
                          size="xs"
                          variant="outline"
                          borderColor="divider"
                          onClick={() => dispatch({ type: 'decrement', key: item.key })}
                          isDisabled={item.quantity <= 1}
                        />
                        <Text fontSize="sm" minW="1ch" textAlign="center">
                          {item.quantity}
                        </Text>
                        <IconButton
                          aria-label={`Increase quantity of ${item.name}`}
                          icon={<FiPlus />}
                          size="xs"
                          variant="outline"
                          borderColor="divider"
                          onClick={() => dispatch({ type: 'increment', key: item.key })}
                        />
                      </HStack>
                      <Text fontWeight="semibold">{formatPrice(item.price * item.quantity)}</Text>
                    </HStack>
                  </Box>
                </Flex>
              ))}
            </Stack>
          )}
        </DrawerBody>

        <DrawerFooter borderTopWidth="1px" borderColor="divider" flexDirection="column" gap={4}>
          <Flex w="full" justify="space-between" align="center">
            <Text fontWeight="medium">Subtotal</Text>
            <Text fontWeight="semibold">
              {formatPrice(
                state.items.reduce((total, item) => total + item.price * item.quantity, 0),
              )}
            </Text>
          </Flex>
          <Button
            as={RouterLink}
            to="/checkout"
            w="full"
            bg="accent"
            color="ink"
            borderRadius="pill"
            _hover={{ bg: 'accent', opacity: 0.9 }}
            isDisabled={state.items.length === 0}
            onClick={onClose}
          >
            Checkout
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

export default CartDrawer
