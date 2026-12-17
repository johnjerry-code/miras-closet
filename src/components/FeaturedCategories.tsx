import { Box, Flex, Heading, Icon, Link, SimpleGrid, Text, VStack } from '@chakra-ui/react'
import { FiArrowRight } from 'react-icons/fi'
import { Link as RouterLink } from 'react-router-dom'
import { categories, categoryDescriptions, categoryLabels } from '../data/categories'
import { getByCategory } from '../data/products'
import ProductCard from './ProductCard'

const FeaturedCategories = () => {
  return (
    <Box
      as="section"
      aria-labelledby="featured-categories-heading"
      maxW="6xl"
      mx="auto"
      px="gutter"
      py={{ base: 12, md: 16 }}
    >
      <Box mb={{ base: 8, md: 10 }}>
        <Text
          fontSize="sm"
          fontWeight="semibold"
          letterSpacing="widest"
          textTransform="uppercase"
          color="accent"
        >
          Collections
        </Text>
        <Heading
          id="featured-categories-heading"
          as="h2"
          mt={2}
          fontFamily="heading"
          fontSize={{ base: '3xl', md: '4xl' }}
        >
          Shop by Category
        </Heading>
        <Text mt={3} maxW="2xl" opacity={0.8}>
          Four edits, one wardrobe. Explore dresses, bags, heels and jewelry selected for the
          season.
        </Text>
      </Box>

      <VStack spacing={{ base: 10, md: 14 }} align="stretch">
        {categories.map((category) => {
          const products = getByCategory(category)
          const previewProducts = products.slice(0, 7)

          return (
            <Box key={category} data-category={category}>
              <Flex
                direction={{ base: 'column', sm: 'row' }}
                align={{ base: 'flex-start', sm: 'flex-end' }}
                justify="space-between"
                gap={3}
                mb={{ base: 4, md: 5 }}
              >
                <Box>
                  <Link
                    as={RouterLink}
                    to={`/catalogue?category=${category}`}
                    display="inline-block"
                    _hover={{ color: 'accent', textDecoration: 'none' }}
                    _focusVisible={{
                      outline: '2px solid',
                      outlineColor: 'accent',
                      outlineOffset: '3px',
                    }}
                  >
                    <Heading as="h3" fontFamily="heading" fontSize={{ base: '2xl', md: '3xl' }}>
                      {categoryLabels[category]}
                    </Heading>
                  </Link>
                  <Text mt={1} fontSize="sm" opacity={0.75}>
                    {categoryDescriptions[category]}
                  </Text>
                  <Text mt={1} fontSize="sm" opacity={0.75}>
                    {products.length} {products.length === 1 ? 'piece' : 'pieces'} to explore
                  </Text>
                </Box>
              </Flex>

              <SimpleGrid columns={{ base: 2, md: 4 }} spacing={{ base: 3, md: 5 }}>
                {previewProducts.map((product) => (
                  <ProductCard key={product.id} product={product} headingLevel="h4" />
                ))}
              </SimpleGrid>

              <Flex justify={{ base: 'flex-start', md: 'flex-end' }} mt={5}>
                <Link
                  as={RouterLink}
                  to={`/catalogue?category=${category}`}
                  display="inline-flex"
                  alignItems="center"
                  gap={2}
                  pb={1}
                  borderBottomWidth="1px"
                  borderColor="accent"
                  fontWeight="semibold"
                  whiteSpace="nowrap"
                  _hover={{ color: 'accent', textDecoration: 'none' }}
                  _focusVisible={{
                    outline: '2px solid',
                    outlineColor: 'accent',
                    outlineOffset: '3px',
                  }}
                >
                  View all {categoryLabels[category].toLowerCase()}{' '}
                  <Icon as={FiArrowRight} aria-hidden />
                </Link>
              </Flex>
            </Box>
          )
        })}
      </VStack>
    </Box>
  )
}

export default FeaturedCategories
