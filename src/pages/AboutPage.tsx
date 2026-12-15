import { Box, Heading, Stack, Text } from '@chakra-ui/react'
import { config } from '../config/config'

const AboutPage = () => (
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
          Our story
        </Text>
        <Heading as="h1" size="2xl" fontFamily="heading" mb={4}>
          About {config.site.name}
        </Heading>
        <Text fontSize="lg" opacity={0.9}>
          {config.site.name} is a curated fashion destination for dresses, bags, heels, and jewelry.
          We bring together pieces that feel effortless, confident, and made to be worn.
        </Text>
      </Box>

      <Stack spacing={4}>
        <Heading as="h2" size="md" fontFamily="heading">
          What we believe
        </Heading>
        <Text opacity={0.9}>
          Great style should be easy to find. Every piece in our collection is selected for its
          quality, fit, and the way it makes you feel.
        </Text>
        <Text opacity={0.9}>
          We keep shopping simple: browse the collection, choose your size and color, and place your
          order directly with us on WhatsApp.
        </Text>
      </Stack>

      <Stack spacing={4}>
        <Heading as="h2" size="md" fontFamily="heading">
          Made for you
        </Heading>
        <Text opacity={0.9}>
          Whether you are dressing for a moment or elevating your everyday, we are here to help you
          find the piece that fits.
        </Text>
      </Stack>
    </Stack>
  </Box>
)

export default AboutPage
