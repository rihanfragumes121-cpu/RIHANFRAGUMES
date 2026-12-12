import { useEffect, useMemo, useState, useCallback } from 'react'
import {
  Search, MessageCircle, Home, ShoppingCart, UserRound,
  Plus, Minus, X, Instagram, Youtube, ArrowRight, Clock
} from 'lucide-react'

import { BRAND, PRODUCTS, MRP, PRICE, SAVING, generalWhatsapp, whatsappUrl } from './data.js'
import ProductModal from './components/ProductModal.jsx'
import logo from './assets/logo.png'

export default function App() {
  const [category, setCategory] = useState('All Perfumes')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState([])
  const [active, setActive] = useState(null)
  const [tab, setTab] = useState('Home')
  const [showIntro, setShowIntro] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 2400)
    return () => clearTimeout(timer)
  }, [])

  const products = useMemo(() => PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  ), [search])

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)
  const rupee = String.fromCharCode(8377)
  const cartTotal = cart.reduce((sum, item) => sum + item.qty * PRICE, 0)

  const addToCart = (product) => {
    setCart(prev => {
      const found = prev.find(item => item.id === product.id)
      return found
        ? prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item)
        : [...prev, { ...product, qty: 1 }]
    })
  }

  const changeQty = (id, amount) => {
    setCart(prev => prev
      .map(item => item.id === id ? { ...item, qty: item.qty + amount } : item)
      .filter(item => item.qty > 0)
    )
  }

  const checkout = () => {
    if (!cart.length) return
    const lines = cart.map(item => `${item.name} (${item.quantity}) x ${item.qty} = ${rupee}${item.qty * PRICE}`)
    const message = `Hello RIHAN FRAGUMES,\nI want to place an order:\n\n${lines.join("\n")}\n\nTotal: ${rupee}${cartTotal}\nPlease share prepaid payment details.`
    window.open(`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`, '_blank')
  }

  const closeModal = useCallback(() => setActive(null), [])

  return (
    <div className="shop-app">

      {showIntro && (
        <div className="rihan-intro">
          <div className="intro-content">
            <img src={logo} alt="RIHAN FRAGUMES" />
            <span className="intro-line"></span>
            <h1>RIHAN FRAGUMES</h1>
            <p>DISCOVER YOUR SIGNATURE SCENT</p>
          </div>
        </div>
      )}

      <div className="announcement">
        EAU DE PARFUM  {"\u2022"}  25%+ CONCENTRATION  {"\u2022"}  8{"\u2013"}10 HOURS*
      </div>

      <header className="shop-header">
        <a href="#home" className="shop-brand" onClick={() => setTab('Home')}>
          <img src={logo} alt="RIHAN FRAGUMES" />
          <span>
            <strong>RIHAN FRAGUMES</strong>
            <small>Discover Your Signature Scent</small>
          </span>
        </a>
        <a className="header-whatsapp" href={generalWhatsapp} target="_blank" rel="noreferrer">
          <MessageCircle />
        </a>
      </header>

      <main className="shop-main page-transition" key={tab}>

        {tab === 'Home' && (
          <>
            <div className="shop-search">
              <Search size={19} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search for a product"
              />
              {search && <button onClick={() => setSearch('')}><X size={18}/></button>}
            </div>

            <section className="category-section">
              <h2>Browse Categories</h2>
              <div className="category-grid">
                <button
                  className={category === 'All Perfumes' ? 'category active' : 'category'}
                  onClick={() => setCategory('All Perfumes')}
                >
                  <span className="category-art">{"\u2726"}</span>
                  <strong>All Perfumes</strong>
                </button>
                <button
                  className={category === 'Our Collection' ? 'category active' : 'category'}
                  onClick={() => setCategory('Our Collection')}
                >
                  <span className="category-art">{"\u2726"}</span>
                  <strong>Our Collection</strong>
                </button>
              </div>
            </section>

            <section className="products-section">
              <div className="products-heading">
                <div>
                  <p className="shop-eyebrow">{category}</p>
                  <h2>Products</h2>
                </div>
                <span>{products.length + (search ? 0 : 1)} items</span>
              </div>

              <div className="shop-products">
                {products.map(p => {
                  const quantity = cart.find(item => item.id === p.id)?.qty || 0
                  return (
                    <article className="shop-product" key={p.id}>
                      <div className="product-image" onClick={() => setActive(p)}>
                        <span className="discount-tag">SATURDAY & SUNDAY OFFER</span>
                        <img src={p.image} alt={p.name} loading="lazy"/>
                      </div>
                      <div className="shop-product-info">
                        <h3>{p.name}</h3>
                        <p>{p.family}</p>
                        <div className="shop-price">
                          <strong>{String.fromCharCode(8377)}{PRICE}</strong>
                          <del>{String.fromCharCode(8377)}{MRP}</del>
                        </div>
                        <a className="add-cart-btn order-now-btn" href={whatsappUrl(p)} target="_blank" rel="noreferrer">
                          <MessageCircle size={16}/> Order Now
                        </a>
                        <button className="details-btn add-cart-btn" onClick={() => addToCart(p)}>
                          <ShoppingCart size={16}/> {quantity ? `Add more (${quantity})` : 'Add to Cart'}
                        </button>
                      </div>
                    </article>
                  )
                })}

                {!search && (
                  <article className="coming-card">
                    <div className="coming-art"><Clock size={34}/></div>
                    <h3>COMING SOON</h3>
                    <p>A new fragrance is on its way.</p>
                    <span>Stay tuned</span>
                  </article>
                )}

                {search && products.length === 0 && (
                  <p className="no-results">No matching perfumes found.</p>
                )}
              </div>
            </section>
          </>
        )}

        {tab === 'Story' && (
          <section className="shop-info-panel story-page">
            <span className="shop-eyebrow">THE RIHAN JOURNEY</span>
            <Clock size={38}/>
            <h2>Info</h2>
            <p>For over 1.5 years, our three signature fragrances have earned customer love and strong demand.</p>
            <p>BREEZE, VELOUR and STRIKER are the scents customers keep coming back for. Each fragrance brings its own character, made to help you discover a scent that feels like you.</p>
            <p>Thank you for being part of the RIHAN FRAGUMES journey.</p>
          </section>
        )}

        {tab === 'Cart' && (
          <section className="cart-page">
            <div className="cart-heading">
              <div>
                <span className="shop-eyebrow">YOUR SELECTION</span>
                <h2>Your Cart ({cartCount})</h2>
              </div>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <ShoppingCart size={42}/>
                <h3>Your cart is empty</h3>
                <p>Discover your signature scent.</p>
                <button className="shop-primary-btn" onClick={() => setTab('Home')}>
                  Explore Perfumes <ArrowRight size={17}/>
                </button>
              </div>
            ) : (
              <>
                {cart.map(item => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name}/>
                    <div className="cart-item-info">
                      <strong>{item.name}</strong>
                      <span>{String.fromCharCode(8377)}{PRICE} {"\u2022"} {item.quantity}</span>
                      <div className="quantity-control">
                        <button onClick={() => changeQty(item.id, -1)}><Minus size={15}/></button>
                        <span>{item.qty}</span>
                        <button onClick={() => changeQty(item.id, 1)}><Plus size={15}/></button>
                      </div>
                    </div>
                    <strong>{String.fromCharCode(8377)}{item.qty * PRICE}</strong>
                  </div>
                ))}
                <div className="cart-total"><span>Total</span><strong>{String.fromCharCode(8377)}{cartTotal}</strong></div>
                <p className="prepaid-note">Prepaid only. Payment details will be shared on WhatsApp.</p>
                <button className="shop-primary-btn checkout-btn" onClick={checkout}>
                  Order on WhatsApp <MessageCircle size={18}/>
                </button>
              </>
            )}
          </section>
        )}

        {tab === 'Contact' && (
          <section className="shop-info-panel contact-page">
            <span className="shop-eyebrow">WE ARE HERE TO HELP</span>
            <UserRound size={38}/>
            <h2>Contact RIHAN FRAGUMES</h2>
            <p>{BRAND.whatsappDisplay}</p>
            <p>{BRAND.address}</p>
            <a href={BRAND.instagram} target="_blank" rel="noreferrer">
              <Instagram size={18}/> Instagram
            </a>
            <a href="https://youtube.com/@rehan_vlogs9107" target="_blank" rel="noreferrer">
              <Youtube size={18}/> YouTube
            </a>
          </section>
        )}

      </main>

      <footer className="shop-footer">
        <strong>RIHAN FRAGUMES</strong>
        <p>Premium fragrances. Your signature scent.</p>
        <p>PREPAID ONLY {"\u2022"} NO CASH ON DELIVERY</p>
      </footer>

      {!showIntro && (
      <nav className="bottom-nav">
        <button className={tab === 'Home' ? 'selected' : ''} onClick={() => setTab('Home')}>
          <Home/><span>Home</span>
        </button>
        <button className={tab === 'Story' ? 'selected' : ''} onClick={() => setTab('Story')}>
          <Clock/><span>Info</span>
        </button>
        <button className={tab === 'Cart' ? 'selected' : ''} onClick={() => setTab('Cart')}>
          <span className="cart-icon"><ShoppingCart/>{cartCount > 0 && <i>{cartCount}</i>}</span>
          <span>Cart</span>
        </button>
        <button className={tab === 'Contact' ? 'selected' : ''} onClick={() => setTab('Contact')}>
          <UserRound/><span>Contact</span>
        </button>
      </nav>
      )}

      {active && <ProductModal product={active} onClose={closeModal}/>}
    </div>
  )
}





