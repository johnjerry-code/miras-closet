import { Box, Grid, GridItem, useColorModeValue } from '@chakra-ui/react'
import NavBar from './components/NavBar'

function App() {
  const bg = useColorModeValue('brand.blush', 'gray.900')
  const color = useColorModeValue('brand.burgundy', 'brand.blush')

  return (
    <Box minH="100vh" bg={bg} color={color}>
      <Grid
        templateAreas={{
          base: `'nav' 'main'`,
          lg: `'nav nav' 'aside main'`,
        }}
      >
        <GridItem area="nav">
          <NavBar />
        </GridItem>
        <GridItem
          area="aside"
          bg="brand.burgundy"
          color="brand.blush"
          display={{ base: 'none', lg: 'block' }}
        >
          Aside
        </GridItem>
        <GridItem area="main">Main</GridItem>
      </Grid>
    </Box>
  )
}

export default App
