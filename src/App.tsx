import { Box, Grid, GridItem } from '@chakra-ui/react'
import { Outlet } from 'react-router-dom'
import CategoryNav from './components/CategoryNav'
import Footer from './components/Footer'
import NavBar from './components/NavBar'

function App() {
  return (
    <Box minH="100vh" bg="appBg" color="appText" display="flex" flexDirection="column">
      <Grid
        templateAreas={{
          base: `'nav' 'main'`,
          lg: `'nav nav' 'aside main'`,
        }}
        templateColumns={{ base: '1fr', lg: '220px minmax(0, 1fr)' }}
        templateRows="auto 1fr"
        flex="1"
      >
        <GridItem area="nav">
          <NavBar />
        </GridItem>
        <GridItem area="aside" as="aside" display={{ base: 'none', lg: 'block' }}>
          <CategoryNav />
        </GridItem>
        <GridItem area="main" as="main">
          <Outlet />
        </GridItem>
      </Grid>
      <Footer />
    </Box>
  )
}

export default App
