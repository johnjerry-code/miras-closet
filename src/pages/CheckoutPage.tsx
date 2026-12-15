import { zodResolver } from '@hookform/resolvers/zod'
import {
  Box,
  Button,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Heading,
  Input,
  Link,
  Stack,
  Text,
  VStack,
  useToast,
} from '@chakra-ui/react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { useCart } from '../features/cart/useCart'
import { buildWhatsAppUrl } from '../features/cart/whatsapp'

const checkoutSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  phone: z
    .string()
    .trim()
    .min(10, 'Enter a valid phone number')
    .regex(/^\d+$/, 'Enter numbers only'),
  deliveryLocation: z.string().trim().min(5, 'Delivery location must be at least 5 characters'),
})

type CheckoutFormValues = z.infer<typeof checkoutSchema>

const CheckoutPage = () => {
  const { state, dispatch } = useCart()
  const toast = useToast()
  const [clearTimer, setClearTimer] = useState<number | null>(null)
  const [whatsAppUrl, setWhatsAppUrl] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { name: '', phone: '', deliveryLocation: '' },
  })

  useEffect(() => {
    return () => {
      if (clearTimer !== null) window.clearTimeout(clearTimer)
    }
  }, [clearTimer])

  const onSubmit = (values: CheckoutFormValues) => {
    if (state.items.length === 0) return
    const url = buildWhatsAppUrl(values, state.items)
    setWhatsAppUrl(url)
    const popup = window.open(url, '_blank', 'noopener,noreferrer')
    if (!popup) window.location.assign(url)
    toast({
      title: 'Order details ready',
      description: 'Complete your order in WhatsApp. Your cart will clear in 3 minutes.',
      status: 'success',
      duration: 5000,
      isClosable: true,
      position: 'top',
    })
    if (clearTimer !== null) window.clearTimeout(clearTimer)
    const timerId = window.setTimeout(() => {
      dispatch({ type: 'clear' })
      setClearTimer(null)
    }, 180000)
    setClearTimer(timerId)
  }

  return (
    <Box as="section" maxW="720px" mx="auto" w="full">
      <VStack align="flex-start" spacing={2} mb={8}>
        <Heading as="h1" fontFamily="heading" color="appText">
          Checkout
        </Heading>
        <Text opacity={0.85}>Enter your details so we can confirm your order on WhatsApp.</Text>
      </VStack>

      <Box
        as="form"
        onSubmit={handleSubmit(onSubmit)}
        bg="surface"
        borderWidth="1px"
        borderColor="divider"
        borderRadius="2xl"
        p={{ base: 5, md: 8 }}
      >
        <Stack spacing={5}>
          <FormControl isInvalid={!!errors.name} isRequired>
            <FormLabel htmlFor="name">Full name</FormLabel>
            <Input id="name" autoComplete="name" {...register('name')} />
            <FormErrorMessage>{errors.name?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={!!errors.phone} isRequired>
            <FormLabel htmlFor="phone">Phone number</FormLabel>
            <Input
              id="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              {...register('phone', {
                onChange: (event) => {
                  event.target.value = event.target.value.replace(/\D/g, '')
                },
              })}
            />
            <FormErrorMessage>{errors.phone?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={!!errors.deliveryLocation} isRequired>
            <FormLabel htmlFor="deliveryLocation">Delivery location</FormLabel>
            <Input
              id="deliveryLocation"
              autoComplete="street-address"
              placeholder="Area, city, or landmark"
              {...register('deliveryLocation')}
            />
            <FormErrorMessage>{errors.deliveryLocation?.message}</FormErrorMessage>
          </FormControl>

          <Button
            type="submit"
            bg="accent"
            color="ink"
            borderRadius="pill"
            _hover={{ bg: 'accent', opacity: 0.9 }}
            isLoading={isSubmitting}
            isDisabled={state.items.length === 0}
            alignSelf="flex-start"
          >
            Place order on WhatsApp
          </Button>
          {whatsAppUrl ? (
            <Text fontSize="sm" opacity={0.85}>
              If WhatsApp didn&apos;t open,{' '}
              <Link href={whatsAppUrl} color="accent" isExternal fontWeight="semibold">
                open it here
              </Link>
              .
            </Text>
          ) : null}
        </Stack>
      </Box>
    </Box>
  )
}

export default CheckoutPage
