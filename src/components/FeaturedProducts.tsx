import { getAllProducts } from '../data/products'
import ProductSection from './ProductSection'

const FeaturedProducts = () => {
  const products = getAllProducts().filter((product) => product.featured)

  return (
    <ProductSection
      id="featured-products-heading"
      eyebrow="Curated for you"
      title="Featured Pieces"
      description="Signature styles chosen for their craft, presence, and timeless appeal."
      products={products}
    />
  )
}

export default FeaturedProducts
