import { getAllProducts, sortProducts } from '../data/products'
import ProductSection from './ProductSection'

const NewlyAddedProducts = () => {
  const products = sortProducts(getAllProducts(), 'newest').slice(0, 4)

  return (
    <ProductSection
      id="newly-added-heading"
      eyebrow="Just arrived"
      title="Newly Added"
      description="The latest pieces to land at Mira's Closet."
      products={products}
      columns={{ base: 2, md: 4 }}
    />
  )
}

export default NewlyAddedProducts
