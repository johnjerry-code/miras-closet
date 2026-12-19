import { Box, Heading, Stack, Text } from '@chakra-ui/react'
import { config } from '../config/config'

const ShippingReturnsPage = () => (
  <Box as="section" px="gutter" py="section" maxW="3xl" mx="auto">
    <Stack spacing={8}>
      <Box>
        <Text
          fontSize="sm"
          fontWeight="semibold"
          letterSpacing="widest"
          textTransform="uppercase"
          color="accent"
          mb={3}
        >
          Store policy
        </Text>
        <Heading as="h1" size="2xl" fontFamily="heading" mb={4}>
          Shipping & Returns
        </Heading>
        <Text fontSize="lg" opacity={0.9}>
          {config.site.name} processes orders through WhatsApp so we can confirm availability,
          delivery details, and cost with you before your order is finalized.
        </Text>
      </Box>

      <Stack spacing={3}>
        <Heading as="h2" size="md" fontFamily="heading">
          Order confirmation
        </Heading>
        <Text opacity={0.9}>
          After you place an order on the website, your order details are sent to us on WhatsApp.
          We will confirm item availability, delivery fee, and delivery timeline with you there.
        </Text>
      </Stack>

      <Stack spacing={3}>
        <Heading as="h2" size="md" fontFamily="heading">
          Delivery
        </Heading>
        <Text opacity={0.9}>
          Delivery location and timing are arranged during WhatsApp confirmation. Delivery fees, when
          applicable, will be communicated before you complete your order.
        </Text>
      </Stack>

      <Stack spacing={3}>
        <Heading as="h2" size="md" fontFamily="heading">
          Returns and exchanges
        </Heading>
        <Text opacity={0.9}>
          Please check your item on delivery. If there is an issue with your order, contact us on
          WhatsApp as soon as possible with your order details and we will work with you on a
          resolution.
        </Text>
      </Stack>

      <Stack spacing={3}>
        <Heading as="h2" size="md" fontFamily="heading">
          Questions
        </Heading>
        <Text opacity={0.9}>
          For any shipping or return questions, reach us through the WhatsApp link on our Contact
          page.
        </Text>
      </Stack>
    </Stack>
  </Box>
)

export default ShippingReturnsPage
