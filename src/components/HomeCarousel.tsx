import { useCallback, useEffect, useState, type FocusEvent, type KeyboardEvent } from 'react'
import {
  Box,
  Button,
  Heading,
  HStack,
  IconButton,
  Image,
  Skeleton,
  Text,
  usePrefersReducedMotion,
  VisuallyHidden,
  VStack,
} from '@chakra-ui/react'
import { FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { Link as RouterLink } from 'react-router-dom'
import { config } from '../config/config'
import { categories, categoryLabels, type Category } from '../data/categories'
import { getByCategory } from '../data/products'

const slideCopy: Record<Category, { title: string; description: string }> = {
  dresses: {
    title: 'Dresses for Every Occasion',
    description: 'Silhouettes chosen for celebrations, evenings out and everything in between.',
  },
  bags: {
    title: 'Bags That Finish the Look',
    description: 'Leather pieces that bring polish to every outfit.',
  },
  heels: {
    title: 'Step Into the Occasion',
    description: 'Statement soles for days that deserve an entrance.',
  },
  jewelry: {
    title: 'A Little Sparkle',
    description: 'Finishing touches with a little extra shine.',
  },
  'mens-casual': {
    title: "Men's Casual, Made Easy",
    description: 'Comfortable everyday pieces with an easy, relaxed style.',
  },
  'mens-shoes': {
    title: 'Step Out in Style',
    description: 'Smart shoes built for comfort and confidence.',
  },
  sandals: {
    title: 'Easy Sandals for Every Day',
    description: 'Open-toe comfort made for warm days and relaxed plans.',
  },
}

const slides = categories.flatMap((category) => {
  const featured = getByCategory(category).find((product) => product.featured)

  if (!featured) return []

  return [
    {
      category,
      image: featured.images[0],
      ...slideCopy[category],
    },
  ]
})

const lastIndex = slides.length - 1

const HomeCarousel = () => {
  const [current, setCurrent] = useState(0)
  const [isFocused, setIsFocused] = useState(false)
  const [loaded, setLoaded] = useState<Record<string, boolean>>({})
  const prefersReducedMotion = usePrefersReducedMotion()
  const slide = slides[current]

  const goToPrevious = useCallback(() => {
    setCurrent((index) => (index === 0 ? lastIndex : index - 1))
  }, [])

  const goToNext = useCallback(() => {
    setCurrent((index) => (index === lastIndex ? 0 : index + 1))
  }, [])

  useEffect(() => {
    if (prefersReducedMotion || isFocused) return

    const timer = window.setInterval(goToNext, 6000)
    return () => window.clearInterval(timer)
  }, [current, goToNext, isFocused, prefersReducedMotion])

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return

    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goToPrevious()
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goToNext()
    }
  }

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsFocused(false)
    }
  }

  if (!slide) return null

  const label = categoryLabels[slide.category]

  return (
    <Box
      as="section"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured categories"
      position="relative"
      h={{ base: '70vh', md: '600px' }}
      minH="420px"
      maxH={{ base: '620px', md: '720px' }}
      overflow="hidden"
      bg="brand.burgundyDark"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={handleBlur}
      _focus={{ outline: 'none' }}
      _focusVisible={{
        outline: '2px solid',
        outlineColor: 'accent',
        outlineOffset: '-4px',
      }}
    >
      <VisuallyHidden as="h1">{config.site.name}</VisuallyHidden>

      <Box position="absolute" inset={0} aria-hidden="true">
        <Skeleton
          position="absolute"
          inset={0}
          w="100%"
          h="100%"
          isLoaded={!!loaded[slide.category]}
          fadeDuration={0.4}
        />
        {slides.map((item, index) => (
          <Image
            key={item.category}
            src={item.image}
            alt=""
            position="absolute"
            inset={0}
            w="100%"
            h="100%"
            objectFit="cover"
            objectPosition={
              item.category === 'dresses' || item.category === 'bags' || item.category === 'heels'
                ? 'center 60%'
                : 'center'
            }
            transform={
              item.category === 'dresses' || item.category === 'bags' || item.category === 'heels'
                ? 'scale(0.92)'
                : undefined
            }
            opacity={index === current ? 1 : 0}
            transition={prefersReducedMotion ? 'none' : 'opacity 0.7s ease'}
            loading={index === 0 ? 'eager' : 'lazy'}
            draggable={false}
            onLoad={() => setLoaded((prev) => ({ ...prev, [item.category]: true }))}
            onError={() => setLoaded((prev) => ({ ...prev, [item.category]: true }))}
          />
        ))}
      </Box>

      <Box
        position="absolute"
        inset={0}
        bg="brand.burgundyDark"
        opacity={0.35}
        aria-hidden="true"
      />
      <Box
        position="absolute"
        inset={0}
        bgGradient="linear(to-r, blackAlpha.900, blackAlpha.400 55%, transparent)"
        aria-hidden="true"
      />

      <Box
        role="group"
        aria-roledescription="slide"
        aria-label={`${current + 1} of ${slides.length}`}
        position="relative"
        zIndex={1}
        display="flex"
        alignItems="center"
        h="100%"
        maxW="container.xl"
        mx="auto"
        px={{ base: 16, md: 24 }}
      >
        <VStack align="flex-start" spacing={{ base: 4, md: 5 }} maxW="xl" color="white">
          <Text
            fontSize="sm"
            fontWeight="semibold"
            letterSpacing="widest"
            textTransform="uppercase"
            color="accent"
          >
            Featured category
          </Text>
          <Heading
            as="h2"
            fontFamily="heading"
            fontSize={{ base: '3xl', md: '5xl' }}
            lineHeight={1.1}
            textShadow="0 2px 18px rgba(0, 0, 0, 0.35)"
          >
            {slide.title}
          </Heading>
          <Text fontSize={{ base: 'md', md: 'lg' }} color="whiteAlpha.900" maxW="lg">
            {slide.description}
          </Text>
          <Button
            as={RouterLink}
            to={`/catalogue?category=${slide.category}`}
            mt={2}
            size="lg"
            borderRadius="pill"
            bg="accent"
            color="brand.ink"
            rightIcon={<FiArrowRight />}
            _hover={{ bg: 'brand.goldSoft', color: 'brand.ink' }}
            _focusVisible={{
              outline: '2px solid',
              outlineColor: 'white',
              outlineOffset: '2px',
            }}
          >
            Shop {label}
          </Button>
        </VStack>
      </Box>

      <IconButton
        aria-label="Previous slide"
        icon={<FiChevronLeft />}
        onClick={goToPrevious}
        position="absolute"
        left={{ base: 2, md: 4 }}
        top="50%"
        transform="translateY(-50%)"
        zIndex={2}
        isRound
        size="lg"
        bg="blackAlpha.500"
        color="white"
        _hover={{ bg: 'blackAlpha.700' }}
        _focusVisible={{
          outline: '2px solid',
          outlineColor: 'accent',
          outlineOffset: '2px',
        }}
      />

      <IconButton
        aria-label="Next slide"
        icon={<FiChevronRight />}
        onClick={goToNext}
        position="absolute"
        right={{ base: 2, md: 4 }}
        top="50%"
        transform="translateY(-50%)"
        zIndex={2}
        isRound
        size="lg"
        bg="blackAlpha.500"
        color="white"
        _hover={{ bg: 'blackAlpha.700' }}
        _focusVisible={{
          outline: '2px solid',
          outlineColor: 'accent',
          outlineOffset: '2px',
        }}
      />

      <HStack
        position="absolute"
        bottom={{ base: 4, md: 6 }}
        left="50%"
        transform="translateX(-50%)"
        spacing={2}
        zIndex={2}
      >
        {slides.map((item, index) => (
          <Button
            key={item.category}
            aria-label={`Go to ${categoryLabels[item.category]} slide`}
            aria-current={index === current ? 'true' : undefined}
            onClick={() => setCurrent(index)}
            variant="unstyled"
            minW={index === current ? '2rem' : '0.625rem'}
            w={index === current ? 8 : 2.5}
            h={2.5}
            p={0}
            borderRadius="pill"
            bg={index === current ? 'accent' : 'whiteAlpha.600'}
            transition={
              prefersReducedMotion ? 'none' : 'width 0.2s ease, background-color 0.2s ease'
            }
            _hover={{ bg: index === current ? 'accent' : 'whiteAlpha.900' }}
            _focusVisible={{
              outline: '2px solid',
              outlineColor: 'white',
              outlineOffset: '2px',
            }}
          />
        ))}
      </HStack>

      <VisuallyHidden aria-live="polite" aria-atomic="true">
        Slide {current + 1} of {slides.length}: {slide.title}
      </VisuallyHidden>
    </Box>
  )
}

export default HomeCarousel
