import { useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import heroImg from './assets/hero.png'
import ProductCard from './Feature/ProductCard'
import { removeCartItem } from './slices/CartSlice'
import './App.css'

function App() {
  const dispatch = useDispatch()
  const cartItems = useSelector((state) => state.cart.items)

  const products = [
    {
      id: 1,
      name: 'Classic T-Shirt',
      description: 'Soft cotton tee for everyday use.',
      price: 18,
      image: heroImg,
    },
    {
      id: 2,
      name: 'Sneakers',
      description: 'Simple sneakers with a clean look.',
      price: 42,
      image: heroImg,
    },
    {
      id: 3,
      name: 'Backpack',
      description: 'Small bag for quick daily carry.',
      price: 29,
      image: heroImg,
    },
  ]

  const cartSummary = useMemo(() => {
    return cartItems.reduce((summary, item) => {
      const current = summary[item.id] || { ...item, quantity: 0 }
      summary[item.id] = {
        ...current,
        quantity: current.quantity + 1,
      }
      return summary
    }, {})
  }, [cartItems])

  const cartList = Object.values(cartSummary)
  const totalItems = cartItems.length
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0)

  return (
    <main className="app-shell">
      <header className="hero-banner">
        <div>
          <p className="eyebrow">Redux Toolkit practice</p>
          <h1>Mini store</h1>
          <p className="lead">
            Browse a few items, add them to the cart, and see Redux update the
            summary.
          </p>
        </div>
        <div className="cart-pill">
          <span>Items in cart</span>
          <strong>{totalItems}</strong>
        </div>
      </header>

      <section className="layout">
        <div className="products-panel">
          <div className="section-head">
            <h2>Products</h2>
            <p>Simple cards with one action.</p>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        <aside className="cart-panel">
          <div className="section-head">
            <h2>Cart</h2>
            <p>Basic item summary.</p>
          </div>

          {cartList.length === 0 ? (
            <div className="empty-state">Your cart is empty.</div>
          ) : (
            <div className="cart-list">
              {cartList.map((item) => (
                <div className="cart-row" key={item.id}>
                  <div>
                    <strong>{item.name}</strong>
                    <p>{item.quantity} added</p>
                  </div>
                  <div className="cart-row-actions">
                    <span>${item.price * item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => dispatch(removeCartItem(item.id))}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="cart-total">
            <span>Total</span>
            <strong>${totalPrice}</strong>
          </div>
        </aside>
      </section>
    </main>
  )
}

export default App
