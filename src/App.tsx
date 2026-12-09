import { Grid, GridItem } from '@chakra-ui/react'

function App() {
  return (
    <Grid
      templateAreas={{
        base: `'nav' 'main'`,
        lg: `'nav nav' 'aside main'`,
      }}
    >
      <GridItem area="aside" bg="blue" hideBelow="lg">
        Aside
      </GridItem>
      <GridItem area="main" bg="red">
        Main
      </GridItem>
    </Grid>
  )
}

export default App
