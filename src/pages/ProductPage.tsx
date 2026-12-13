import { useParams } from 'react-router-dom'
import PagePlaceholder from '../components/PagePlaceholder'
import { getById } from '../data/products'

const ProductPage = () => {
  const { id } = useParams()
  const product = id ? getById(id) : undefined

  return (
    <PagePlaceholder
      title={product?.name ?? 'Product not found'}
      description={product?.description ?? `We could not find a product with the id "${id ?? ''}".`}
    />
  )
}

export default ProductPage
