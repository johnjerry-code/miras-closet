import { Box, Grid, GridItem, Link } from '@chakra-ui/react'
import { Outlet } from 'react-router-dom'
import CategoryNav from './components/CategoryNav'
import Footer from './components/Footer'
import NavBar from './components/NavBar'

function App() {
  return (
    <Box h="100dvh" bg="appBg" color="appText" overflow="hidden">
      <Link
        href="#main-content"
        position="fixed"
        top={2}
        left={2}
        zIndex="skipLink"
        transform="translateY(-200%)"
        bg="surface"
        color="appText"
        px={4}
        py={3}
        borderRadius="md"
        borderWidth="1px"
        borderColor="accent"
        fontWeight="semibold"
        _focus={{ transform: 'translateY(0)' }}
        _focusVisible={{ outline: '2px solid', outlineColor: 'accent', outlineOffset: '2px' }}
      >
        Skip to content
      </Link>
      <Grid
        templateAreas={{
          base: `'nav' 'main'`,
          lg: `'nav nav' 'aside main'`,
        }}
        templateColumns={{ base: '1fr', lg: '220px minmax(0, 1fr)' }}
        templateRows="auto minmax(0, 1fr)"
        h="100%"
        minH={0}
      >
        <GridItem area="nav">
          <NavBar />
        </GridItem>
        <GridItem
          area="aside"
          as="aside"
          display={{ base: 'none', lg: 'block' }}
          minH={0}
          overflowY="auto"
        >
          <CategoryNav />
        </GridItem>
        <GridItem
          area="main"
          as="main"
          id="main-content"
          tabIndex={-1}
          minH={0}
          overflowY="auto"
          _focus={{ outline: 'none' }}
        >
          <Outlet />
          <Footer />
        </GridItem>
      </Grid>
    </Box>
  )
}

export default App
