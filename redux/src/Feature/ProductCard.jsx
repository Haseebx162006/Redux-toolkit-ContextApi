import { useDispatch } from 'react-redux'
import { addToCart } from '../slices/CartSlice'

function ProductCard({ product }) {
  const dispatch = useDispatch()

  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-body">
        <div>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
        </div>
        <div className="product-footer">
          <strong>${product.price}</strong>
          <button type="button" onClick={() => dispatch(addToCart(product))}>
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard