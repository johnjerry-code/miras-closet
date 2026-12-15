import { Box, Heading, Stack, Text } from '@chakra-ui/react'
import { config } from '../config/config'

const PrivacyPage = () => (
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
          Privacy Policy
        </Heading>
        <Text fontSize="lg" opacity={0.9}>
          {config.site.name} respects your privacy. This page explains what information we collect
          when you place an order.
        </Text>
      </Box>

      <Stack spacing={3}>
        <Heading as="h2" size="md" fontFamily="heading">
          Information you provide
        </Heading>
        <Text opacity={0.9}>
          When you place an order, we ask for your name, phone number, and delivery location. This
          information is used only to confirm and deliver your order.
        </Text>
      </Stack>

      <Stack spacing={3}>
        <Heading as="h2" size="md" fontFamily="heading">
          WhatsApp orders
        </Heading>
        <Text opacity={0.9}>
          Orders are completed through WhatsApp. When you place an order, your order details are
          sent in a WhatsApp message to us. WhatsApp handles that message according to its own
          privacy policy.
        </Text>
      </Stack>

      <Stack spacing={3}>
        <Heading as="h2" size="md" fontFamily="heading">
          Local storage
        </Heading>
        <Text opacity={0.9}>
          Your cart is saved in your browser&apos;s local storage so it remains available when you
          return. You can clear it by removing items from your cart or clearing your browser data.
        </Text>
      </Stack>

      <Stack spacing={3}>
        <Heading as="h2" size="md" fontFamily="heading">
          Contact
        </Heading>
        <Text opacity={0.9}>
          If you have questions about your information, contact us through the WhatsApp link on our
          Contact page.
        </Text>
      </Stack>
    </Stack>
  </Box>
)

export default PrivacyPage
