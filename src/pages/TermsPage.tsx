import { Box, Heading, Stack, Text } from '@chakra-ui/react'
import { config } from '../config/config'

const TermsPage = () => (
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
          Terms & Conditions
        </Heading>
        <Text fontSize="lg" opacity={0.9}>
          By browsing {config.site.name} and placing an order, you agree to the terms below.
        </Text>
      </Box>

      <Stack spacing={3}>
        <Heading as="h2" size="md" fontFamily="heading">
          Products and pricing
        </Heading>
        <Text opacity={0.9}>
          We aim to keep product details and prices accurate. Product availability is confirmed
          during WhatsApp order confirmation.
        </Text>
      </Stack>

      <Stack spacing={3}>
        <Heading as="h2" size="md" fontFamily="heading">
          Orders
        </Heading>
        <Text opacity={0.9}>
          Submitting an order on the website sends your order details to us on WhatsApp. An order is
          confirmed once we review availability, delivery details, and total cost with you.
        </Text>
      </Stack>

      <Stack spacing={3}>
        <Heading as="h2" size="md" fontFamily="heading">
          Delivery
        </Heading>
        <Text opacity={0.9}>
          Delivery arrangements are agreed during order confirmation. Please provide accurate
          contact and delivery information so we can fulfill your order.
        </Text>
      </Stack>

      <Stack spacing={3}>
        <Heading as="h2" size="md" fontFamily="heading">
          Contact
        </Heading>
        <Text opacity={0.9}>
          Questions about these terms can be sent through the WhatsApp link on our Contact page.
        </Text>
      </Stack>
    </Stack>
  </Box>
)

export default TermsPage
