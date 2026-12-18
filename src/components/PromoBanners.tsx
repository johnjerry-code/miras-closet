import { Box, Button, Heading, SimpleGrid, Text, VStack } from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'

type PromoBanner = {
  eyebrow: string
  heading: string
  body: string
  ctaLabel: string
  to: string
  image: string
  imageAlt: string
}

const banners: PromoBanner[] = [
  {
    eyebrow: 'The Edit',
    heading: 'Dress for the moment',
    body: 'Statement silhouettes and refined finishes for every occasion.',
    ctaLabel: 'Shop dresses',
    to: '/catalogue?category=dresses',
    image: '/images/products/dresses/ivory-embellished-gown-1.webp',
    imageAlt: 'Ivory embellished gown',
  },
  {
    eyebrow: 'Finishing touches',
    heading: 'Complete the look',
    body: 'Bags, heels, and jewelry chosen to elevate every outfit.',
    ctaLabel: 'Shop the collection',
    to: '/catalogue',
    image: '/images/products/bags/emerald-leather-handbag-1.webp',
    imageAlt: 'Emerald leather handbag',
  },
]

const PromoBanners = () => {
  return (
    <Box
      as="section"
      aria-label="Promotions"
      maxW="6xl"
      mx="auto"
      px="gutter"
      py={{ base: 12, md: 16 }}
    >
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={{ base: 4, md: 6 }}>
        {banners.map((banner) => (
          <Box
            key={banner.heading}
            position="relative"
            overflow="hidden"
            borderRadius="card"
            minH={{ base: '320px', md: '420px' }}
            bg="navBg"
          >
            <Box
              position="absolute"
              inset={0}
              bgImage={`url('${banner.image}')`}
              bgSize="cover"
              bgPosition="center"
              role="img"
              aria-label={banner.imageAlt}
            />
            <Box
              position="absolute"
              inset={0}
              bgGradient="linear(to-t, blackAlpha.800 0%, blackAlpha.600 35%, blackAlpha.300 100%)"
            />
            <VStack
              position="relative"
              align="flex-start"
              justify="flex-end"
              spacing={3}
              minH={{ base: '320px', md: '420px' }}
              p={{ base: 6, md: 8 }}
              color="white"
              maxW="md"
            >
              <Text
                fontSize="xs"
                fontWeight="semibold"
                letterSpacing="widest"
                textTransform="uppercase"
                color="accent"
              >
                {banner.eyebrow}
              </Text>
              <Heading
                as="h2"
                fontFamily="heading"
                fontSize={{ base: '2xl', md: '4xl' }}
                lineHeight="1.1"
              >
                {banner.heading}
              </Heading>
              <Text fontSize={{ base: 'sm', md: 'md' }} opacity={0.92}>
                {banner.body}
              </Text>
              <Button
                as={RouterLink}
                to={banner.to}
                mt={2}
                bg="accent"
                color="ink"
                borderRadius="pill"
                px={6}
                _hover={{ bg: 'accent', opacity: 0.9, textDecoration: 'none' }}
                _active={{ opacity: 0.85 }}
                _focusVisible={{
                  outline: '2px solid',
                  outlineColor: 'accent',
                  outlineOffset: '3px',
                }}
              >
                {banner.ctaLabel}
              </Button>
            </VStack>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  )
}

export default PromoBanners
