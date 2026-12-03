import { useEffect, useState } from 'react'
import {
  ArrowDownUp,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  Search,
  Settings2,
  ShoppingBag,
  Sparkles,
  UserRound,
  X,
} from 'lucide-react'

const image = (id, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

const initialProducts = [
  { id: 1, name: 'Everyday graphic tee', category: 'Clothing', price: 1499, rating: '4.9', reviews: 124, color: 'Ivory / cobalt', badge: 'Just in', image: image('photo-1576566588028-4147f3842f27'), description: 'A soft cotton graphic tee made for everyday wear.' },
  { id: 2, name: 'Everyday canvas backpack', category: 'Accessories', price: 3499, rating: '4.8', reviews: 86, color: 'Ink navy', badge: 'Bestseller', image: image('photo-1553062407-98eeb64c6a62'), description: 'A practical, easy-carry backpack with room for all the day’s essentials.' },
  { id: 3, name: 'Studio runner', category: 'Shoes', price: 4299, rating: '4.7', reviews: 53, color: 'Rose / charcoal', badge: 'Just in', image: image('photo-1551107696-a4b0c5a0d9a2'), description: 'A lightweight everyday sneaker with a little extra color.' },
  { id: 4, name: 'Studio task lamp', category: 'Home', price: 2799, rating: '5.0', reviews: 38, color: 'Charcoal', badge: '', image: image('photo-1507473885765-e6ed057f782c'), description: 'A sculptural desk lamp for your bedside or reading nook.' },
  { id: 5, name: 'Classic white Oxford', category: 'Clothing', price: 2499, rating: '4.8', reviews: 91, color: 'Crisp white', badge: 'Just in', image: image('photo-1598033129183-c4f50c736f10'), description: 'A crisp cotton shirt with an easy, timeless fit.' },
  { id: 6, name: 'Field notes camera', category: 'Accessories', price: 12999, rating: '4.9', reviews: 42, color: 'Black', badge: '', image: image('photo-1516035069371-29a1b244cc32'), description: 'A classic camera made for keeping the good bits.' },
  { id: 7, name: 'Poppy mini satchel', category: 'Accessories', price: 2199, rating: '4.6', reviews: 67, color: 'Poppy red', badge: 'Bestseller', image: image('photo-1584917865442-de89df76afd3'), description: 'A bright little bag to carry your everyday essentials.' },
  { id: 8, name: 'Sunday side table', category: 'Home', price: 5999, rating: '4.9', reviews: 29, color: 'Pale oak', badge: '', image: image('photo-1503602642458-232111445657'), description: 'A simple, considered table for a book, a lamp, and a cup of tea.' },
  { id: 9, name: 'Soft linen overshirt', category: 'Clothing', price: 2999, rating: '4.8', reviews: 74, color: 'Sage green', badge: 'Just in', image: image('photo-1596755389378-c31d21fd1273'), description: 'A relaxed linen-blend layer with natural texture.' },
  { id: 10, name: 'Cloud knit cardigan', category: 'Clothing', price: 3299, rating: '4.9', reviews: 112, color: 'Warm oat', badge: 'Bestseller', image: image('photo-1434389677669-e08b4cac3105'), description: 'A soft, comfortable knit for cool mornings and easy evenings.' },
  { id: 11, name: 'Court leather sneakers', category: 'Shoes', price: 4799, rating: '4.7', reviews: 61, color: 'White / gum', badge: '', image: image('photo-1549298916-b41d501d3772'), description: 'Clean everyday sneakers with cushioned comfort.' },
  { id: 12, name: 'Ceramic breakfast set', category: 'Home', price: 1899, rating: '4.9', reviews: 48, color: 'Sand', badge: 'Just in', image: image('photo-1610701596007-11502861dcfa'), description: 'A handcrafted ceramic set for slow, sunny breakfasts.' },
  { id: 13, name: 'Minimal leather watch', category: 'Accessories', price: 6999, rating: '4.8', reviews: 39, color: 'Tan leather', badge: 'Bestseller', image: image('photo-1524805444758-089113d48a6d'), description: 'A timeless watch with a slim case and leather strap.' },
  { id: 14, name: 'Textured cotton cushion', category: 'Home', price: 1299, rating: '4.6', reviews: 35, color: 'Clay beige', badge: '', image: image('photo-1584100936595-c0654b55a2e2'), description: 'A tactile cushion that brings warmth to any corner.' },
  { id: 15, name: 'Relaxed denim jacket', category: 'Clothing', price: 3999, rating: '4.7', reviews: 58, color: 'Vintage blue', badge: 'Bestseller', image: image('photo-1523205771623-e0faa4d2813d'), description: 'An easy denim layer with a lived-in finish.' },
  { id: 16, name: 'Pleated midi skirt', category: 'Clothing', price: 2799, rating: '4.8', reviews: 46, color: 'Soft black', badge: 'Just in', image: image('photo-1583496661160-fb5886a0aaaa'), description: 'A fluid midi skirt with understated movement.' },
  { id: 17, name: 'Organic cotton polo', category: 'Clothing', price: 1999, rating: '4.6', reviews: 67, color: 'Forest green', badge: '', image: image('photo-1586790170083-2f9ceadc732d'), description: 'A breathable polo cut for relaxed everyday wear.' },
  { id: 18, name: 'Classic slip dress', category: 'Clothing', price: 3499, rating: '4.9', reviews: 83, color: 'Midnight navy', badge: 'Bestseller', image: image('photo-1595777457583-95e059d581b8'), description: 'A softly draped dress for days that turn into evenings.' },
  { id: 19, name: 'Tailored summer shorts', category: 'Clothing', price: 1799, rating: '4.5', reviews: 31, color: 'Warm sand', badge: '', image: image('photo-1591195853828-11db59a44f6b'), description: 'Light, tailored shorts with an easy summer fit.' },
  { id: 20, name: 'Retro high-top sneakers', category: 'Shoes', price: 3899, rating: '4.7', reviews: 92, color: 'Cream / rust', badge: 'Just in', image: image('photo-1525966222134-fcfa99b8ae77'), description: 'A vintage-inspired high-top for everyday outfits.' },
  { id: 21, name: 'Everyday walking sandals', category: 'Shoes', price: 2499, rating: '4.6', reviews: 44, color: 'Cognac', badge: '', image: image('photo-1603487742131-4160ec999306'), description: 'Comfortable leather sandals with adjustable straps.' },
  { id: 22, name: 'Trail running shoes', category: 'Shoes', price: 5499, rating: '4.8', reviews: 71, color: 'Slate / lime', badge: 'Bestseller', image: image('photo-1542291026-7eec264c27ff'), description: 'Responsive, grippy shoes for road and trail adventures.' },
  { id: 23, name: 'Soft knit loafers', category: 'Shoes', price: 3299, rating: '4.5', reviews: 29, color: 'Espresso', badge: 'Just in', image: image('photo-1560343090-f0409e92791a'), description: 'Slip-on loafers combining soft knit comfort and a polished finish.' },
  { id: 24, name: 'Marble bedside clock', category: 'Home', price: 2199, rating: '4.7', reviews: 38, color: 'Stone grey', badge: '', image: image('photo-1509048191080-d2984bad6ae5'), description: 'A quiet bedside clock with a clean marble-effect face.' },
  { id: 25, name: 'Woven storage basket', category: 'Home', price: 1499, rating: '4.8', reviews: 53, color: 'Natural jute', badge: 'Bestseller', image: image('photo-1608613304899-ea8098577e38'), description: 'A versatile woven basket for throws, toys, or magazines.' },
  { id: 26, name: 'Stoneware serving bowl', category: 'Home', price: 1799, rating: '4.9', reviews: 64, color: 'Speckled white', badge: 'Just in', image: image('photo-1578749556568-bc2c40e68b61'), description: 'A generous handmade bowl for sharing and serving.' },
  { id: 27, name: 'Amber glass vase', category: 'Home', price: 1399, rating: '4.6', reviews: 27, color: 'Amber', badge: '', image: image('photo-1618220179428-22790b461013'), description: 'A warm glass vase made for stems or simply standing alone.' },
  { id: 28, name: 'Linen table runner', category: 'Home', price: 999, rating: '4.7', reviews: 41, color: 'Rust stripe', badge: '', image: image('photo-1602874801006-e26d8e6c8c0e'), description: 'A natural linen runner that brings texture to the table.' },
  { id: 29, name: 'Wooden desk organizer', category: 'Home', price: 1599, rating: '4.8', reviews: 36, color: 'Natural oak', badge: 'Just in', image: image('photo-1497215842964-222b430dc094'), description: 'A considered organizer for pens, notes, and daily essentials.' },
  { id: 30, name: 'Weekend crossbody bag', category: 'Accessories', price: 2699, rating: '4.7', reviews: 72, color: 'Olive green', badge: 'Bestseller', image: image('photo-1553062407-98eeb64c6a62'), description: 'A compact hands-free bag sized for everyday outings.' },
  { id: 31, name: 'Polarized aviator sunglasses', category: 'Accessories', price: 2299, rating: '4.8', reviews: 96, color: 'Gold / smoke', badge: 'Just in', image: image('photo-1511499767150-a48a237f0083'), description: 'Classic polarized shades with lightweight metal frames.' },
  { id: 32, name: 'Everyday stainless bottle', category: 'Accessories', price: 1199, rating: '4.9', reviews: 118, color: 'Forest green', badge: 'Bestseller', image: image('photo-1602143407151-7111542de6e8'), description: 'A reusable insulated bottle that keeps drinks just right.' },
  { id: 33, name: 'Braided leather belt', category: 'Accessories', price: 1499, rating: '4.6', reviews: 34, color: 'Dark tan', badge: '', image: image('photo-1624222247344-550fb60583dc'), description: 'A flexible braided belt with a classic brass buckle.' },
  { id: 34, name: 'Classic checkered scarf', category: 'Accessories', price: 899, rating: '4.7', reviews: 48, color: 'Wine / cream', badge: '', image: image('photo-1609803384069-19f9e7e3c5a1'), description: 'A soft oversized scarf for warm, layered winter looks.' },
  { id: 35, name: 'Canvas tech pouch', category: 'Accessories', price: 1299, rating: '4.8', reviews: 55, color: 'Slate navy', badge: 'Just in', image: image('photo-1527864550417-7fd91fc51a46'), description: 'A neatly organized pouch for cables and small devices.' },
]

const categories = ['Everything', 'Clothing', 'Shoes', 'Accessories', 'Home']
const money = (amount) => `₹${amount.toLocaleString('en-IN')}`

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

function App() {
  const [products, setProducts] = useState(initialProducts)
  const [cart, setCart] = useState(() => readStorage('smartshop-cart', []))
  const [wishlist, setWishlist] = useState(() => readStorage('smartshop-wishlist', []))
  const [orders, setOrders] = useState(() => readStorage('smartshop-orders', []))
  const [activeCategory, setActiveCategory] = useState('Everything')
  const [view, setView] = useState('shop')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('featured')
  const [panel, setPanel] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [toast, setToast] = useState('')
  const [orderComplete, setOrderComplete] = useState(null)

  useEffect(() => localStorage.setItem('smartshop-cart', JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem('smartshop-wishlist', JSON.stringify(wishlist)), [wishlist])
  useEffect(() => localStorage.setItem('smartshop-orders', JSON.stringify(orders)), [orders])
  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(''), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)
  const visibleProducts = products
    .filter((product) => view !== 'wishlist' || wishlist.includes(product.id))
    .filter((product) => activeCategory === 'Everything' || product.category === activeCategory)
    .filter((product) => `${product.name} ${product.category} ${product.color}`.toLowerCase().includes(search.toLowerCase().trim()))
    .sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price
      if (sort === 'price-high') return b.price - a.price
      if (sort === 'rating') return Number(b.rating) - Number(a.rating)
      return a.id - b.id
    })

  function addToCart(product, quantity = 1) {
    setCart((items) => {
      const existing = items.find((item) => item.id === product.id)
      return existing
        ? items.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item)
        : [...items, { ...product, quantity }]
    })
    setToast(`${product.name} added to bag`)
  }

  function changeQuantity(id, amount) {
    setCart((items) => items
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item)
      .filter((item) => item.quantity > 0))
  }

  function toggleWishlist(product) {
    setWishlist((items) => items.includes(product.id)
      ? items.filter((id) => id !== product.id)
      : [...items, product.id])
    setToast(wishlist.includes(product.id) ? 'Removed from wishlist' : 'Saved to your wishlist')
  }

  function placeOrder(event) {
    event.preventDefault()
    const order = { id: `SS-${(orders.length + 1).toString().padStart(6, '0')}`, date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), total: cartTotal, items: cart }
    setOrders((items) => [order, ...items])
    setOrderComplete(order)
    setCart([])
    setPanel('confirmation')
  }

  function addSampleProduct() {
    const product = { id: Math.max(0, ...products.map((item) => item.id)) + 1, name: 'Weekend market basket', category: 'Accessories', price: 1799, rating: 'New', reviews: 0, color: 'Natural weave', badge: 'Just in', image: image('photo-1590874103328-eac38a683ce7'), description: 'A roomy, hand-finished basket for the market and beyond.' }
    setProducts((items) => [product, ...items])
    setToast('Weekend market basket added to the catalog')
  }

  function showShop() {
    setView('shop')
    setActiveCategory('Everything')
    setSearch('')
  }

  return (
    <div className="site-shell">
      <div className="announcement"><Sparkles size={14} /> A little something extra: free shipping on orders over ₹2,499 <span>Details <ArrowRight size={13} /></span></div>
      <header className="site-header">
        <a className="wordmark" href="#top" onClick={showShop} aria-label="SmartShop home">smart<span>shop</span><i>.</i></a>
        <nav className="main-nav" aria-label="Main navigation">
          <button className={view === 'shop' ? 'nav-link active' : 'nav-link'} onClick={showShop}>Shop all</button>
          <button className="nav-link" onClick={() => { setView('shop'); setActiveCategory('Clothing') }}>Clothing</button>
          <button className="nav-link" onClick={() => { setView('shop'); setActiveCategory('Home') }}>Home goods</button>
          <button className="nav-link sale-link" onClick={() => { setView('shop'); setActiveCategory('Shoes') }}>The good edit</button>
        </nav>
        <div className="header-actions">
          <label className="search-box">
            <Search size={17} />
            <input aria-label="Search products" placeholder="Search the good stuff" value={search} onChange={(event) => { setSearch(event.target.value); setView('shop') }} />
            <kbd>/</kbd>
          </label>
          <button className="icon-button account-button" title="Your account" aria-label="Your account" onClick={() => setPanel('account')}><UserRound size={20} /></button>
          <button className="icon-button wishlist-button" title="Wishlist" aria-label={`Wishlist, ${wishlist.length} saved`} onClick={() => { setView(view === 'wishlist' ? 'shop' : 'wishlist'); setActiveCategory('Everything') }}><Heart size={20} /><span className="action-label">Saved</span>{wishlist.length > 0 && <b className="count-dot">{wishlist.length}</b>}</button>
          <button className="bag-button" aria-label={`Shopping bag, ${cartCount} items`} onClick={() => setPanel('cart')}><ShoppingBag size={19} /><span>Bag</span><b>{cartCount}</b></button>
          <button className="icon-button admin-button" title="Store admin" aria-label="Store admin" onClick={() => setPanel('admin')}><Settings2 size={19} /></button>
        </div>
      </header>

      <main id="top">
        {view === 'shop' && !search && activeCategory === 'Everything' && <section className="hero" aria-label="New season collection">
          <img src={image('photo-1483985988355-763728e1935b', 2000)} alt="Friends browsing a thoughtfully curated clothing shop" />
          <div className="hero-shade" />
          <div className="hero-copy"><span className="eyebrow light-eyebrow">A softer kind of shopping</span><h1>Good things,<br />found here.</h1><p>Thoughtful pieces for the everyday and the in-between.</p><button className="hero-cta" onClick={() => document.getElementById('shop-grid')?.scrollIntoView({ behavior: 'smooth' })}>Meet your new favorites <ArrowRight size={16} /></button></div>
          <span className="hero-note">THE EVERYDAY EDIT&nbsp; / &nbsp;NO. 04</span>
        </section>}

        <section className="shop-section" id="shop-grid">
          <div className="section-heading">
            <div><span className="eyebrow">{view === 'wishlist' ? 'Your little collection' : 'Made for the everyday'}</span><h2>{view === 'wishlist' ? 'Saved for later' : search ? 'Search results' : activeCategory === 'Everything' ? 'Things we think you’ll love' : activeCategory}</h2></div>
            <div className="heading-side"><span className="result-count">{visibleProducts.length} lovely finds</span><label className="sort-control"><ArrowDownUp size={15} /><select aria-label="Sort products" value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option></select><ChevronDown size={14} /></label></div>
          </div>
          <div className="category-row" aria-label="Product categories">{categories.map((category) => <button key={category} className={activeCategory === category ? 'category-chip selected' : 'category-chip'} onClick={() => { setActiveCategory(category); setView('shop') }}>{category}</button>)}<button className="wishlist-filter" onClick={() => { setView('wishlist'); setActiveCategory('Everything') }}><Heart size={15} /> Wishlist <span>{wishlist.length}</span></button></div>

          {visibleProducts.length > 0 ? <div className="product-grid">{visibleProducts.map((product, index) => <article className="product-card" key={product.id} style={{ '--card-index': index }}>
            <div className="product-photo-wrap">
              <button className="product-photo" onClick={() => setSelectedProduct(product)} aria-label={`View ${product.name}`}><img src={product.image} alt={product.name} loading={index > 3 ? 'lazy' : 'eager'} /><span className="quick-view">Quick view <ArrowRight size={14} /></span></button>
              {product.badge && <span className={`product-badge ${product.badge === 'Low stock' ? 'low-stock' : ''}`}>{product.badge}</span>}
              <button className={`save-button ${wishlist.includes(product.id) ? 'is-saved' : ''}`} aria-label={wishlist.includes(product.id) ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`} onClick={() => toggleWishlist(product)}><Heart size={18} fill={wishlist.includes(product.id) ? 'currentColor' : 'none'} /></button>
            </div>
            <div className="product-info"><div><button className="product-name" onClick={() => setSelectedProduct(product)}>{product.name}</button><span className="product-color">{product.color}</span></div><strong>{money(product.price)}</strong></div>
            <div className="product-meta"><span className="product-category">{product.category}</span><span className="rating">★ {product.rating} <small>({product.reviews})</small></span></div>
            <button className="add-button" onClick={() => addToCart(product)}><Plus size={15} /> Add to bag</button>
          </article>)}</div> : <div className="empty-state"><span className="empty-icon"><Heart size={21} /></span><h3>{view === 'wishlist' ? 'A little room for something lovely.' : 'No matches just yet.'}</h3><p>{view === 'wishlist' ? 'Tap the heart on anything you love and it’ll be waiting here.' : 'Try a different search or browse all of our finds.'}</p><button className="text-button" onClick={showShop}>Explore everything <ArrowRight size={15} /></button></div>}
          <div className="below-grid"><span>GOOD DESIGN. GOOD MATERIALS. GOOD MOOD.</span><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top <ArrowRight size={14} /></button></div>
        </section>
        <section className="newsletter"><div><span className="eyebrow">A good note, now and then</span><h2>Nice things in your inbox.</h2><p>New finds, little rituals, and 10% off your first order.</p></div><form onSubmit={(event) => { event.preventDefault(); setToast('You’re on the list. Keep an eye on your inbox!'); event.currentTarget.reset() }}><label className="newsletter-input"><input type="email" placeholder="Your email address" aria-label="Your email address" required /><button aria-label="Subscribe"><ArrowRight size={19} /></button></label><small>By subscribing, you agree to receive the occasional good thing.</small></form></section>
      </main>
      <footer className="site-footer"><a className="wordmark footer-mark" href="#top" onClick={showShop}>smart<span>shop</span><i>.</i></a><span>Good things, thoughtfully found.</span><div><button onClick={() => setPanel('account')}>Account</button><button onClick={() => setPanel('admin')}>Store admin</button><span>© 2026 SmartShop</span></div></footer>

      {panel === 'cart' && <Overlay onClose={() => setPanel('')}><aside className="side-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title"><div className="panel-heading"><div><span className="eyebrow">The good stuff</span><h2 id="cart-title">Your bag <span>({cartCount})</span></h2></div><button className="close-button" onClick={() => setPanel('')} aria-label="Close bag"><X /></button></div>
        {cart.length ? <><div className="cart-lines">{cart.map((item) => <div className="cart-line" key={item.id}><img src={item.image} alt="" /><div className="cart-line-info"><strong>{item.name}</strong><span>{item.color}</span><div className="quantity-control"><button onClick={() => changeQuantity(item.id, -1)} aria-label={`Remove one ${item.name}`}><Minus size={13} /></button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id, 1)} aria-label={`Add one ${item.name}`}><Plus size={13} /></button></div></div><strong className="line-price">{money(item.price * item.quantity)}</strong></div>)}</div><div className="cart-bottom"><div className="shipping-note"><span>Shipping</span><span>{cartTotal >= 2499 ? 'On us!' : `${money(2499 - cartTotal)} away from free shipping`}</span></div><div className="subtotal"><span>Subtotal</span><strong>{money(cartTotal)}</strong></div><p>Taxes and shipping calculated at checkout.</p><button className="primary-button full-button" onClick={() => setPanel('checkout')}>Continue to checkout <ArrowRight size={16} /></button><button className="continue-button" onClick={() => setPanel('')}>Keep browsing</button></div></> : <div className="empty-cart"><ShoppingBag size={28} /><h3>Your bag is taking a breather.</h3><p>Fill it with something lovely.</p><button className="primary-button" onClick={() => { setPanel(''); showShop() }}>Explore the collection <ArrowRight size={16} /></button></div>}
      </aside></Overlay>}

      {panel === 'checkout' && <Overlay onClose={() => setPanel('')}><section className="checkout-panel" role="dialog" aria-modal="true" aria-labelledby="checkout-title"><div className="panel-heading"><div><button className="back-button" onClick={() => setPanel('cart')}><ArrowLeft size={15} /> Back to bag</button><h2 id="checkout-title">Almost yours.</h2><p>Complete your details to place this demo order.</p></div><button className="close-button" onClick={() => setPanel('')} aria-label="Close checkout"><X /></button></div><form className="checkout-form" onSubmit={placeOrder}><div className="checkout-fields"><label>Email address<input type="email" placeholder="you@example.com" required /></label><label>Full name<input type="text" placeholder="Your name" required /></label><label>Delivery address<input type="text" placeholder="Street and number" required /></label><div className="field-row"><label>City<input type="text" placeholder="City" required /></label><label>Postcode<input type="text" placeholder="Postcode" required /></label></div><label>Payment method<select className="payment-select"><option>Card · demo payment</option><option>PayPal · demo payment</option></select></label></div><div className="checkout-summary"><span>{cartCount} {cartCount === 1 ? 'item' : 'items'}</span><strong>{money(cartTotal)}</strong></div><button className="primary-button full-button" type="submit">Place demo order <ArrowRight size={16} /></button><p className="demo-note"><Check size={14} /> Demo checkout only. No payment is processed.</p></form></section></Overlay>}

      {panel === 'confirmation' && orderComplete && <Overlay onClose={() => setPanel('')}><section className="dialog-card confirmation-dialog" role="dialog" aria-modal="true"><div className="confirmation-check"><Check size={24} /></div><span className="eyebrow">Nicely done</span><h2>It’s in the bag. Well, on its way.</h2><p>Your demo order <strong>{orderComplete.id}</strong> is confirmed. We’ve saved it in your order history.</p><div className="confirmation-total"><span>Order total</span><strong>{money(orderComplete.total)}</strong></div><button className="primary-button full-button" onClick={() => { setPanel(''); showShop() }}>Back to shopping <ArrowRight size={16} /></button></section></Overlay>}

      {panel === 'account' && <Overlay onClose={() => setPanel('')}><section className="dialog-card account-dialog" role="dialog" aria-modal="true" aria-labelledby="account-title"><div className="panel-heading"><div><span className="eyebrow">Your corner of SmartShop</span><h2 id="account-title">Hello, lovely.</h2></div><button className="close-button" onClick={() => setPanel('')} aria-label="Close account"><X /></button></div><form className="account-form" onSubmit={(event) => { event.preventDefault(); setToast('You’re signed in for this demo session.'); event.currentTarget.reset() }}><label>Email address<input type="email" placeholder="you@example.com" required /></label><button className="primary-button full-button">Continue with email <ArrowRight size={16} /></button></form><div className="orders-heading"><h3>Your orders</h3><span>{orders.length} {orders.length === 1 ? 'order' : 'orders'}</span></div>{orders.length ? <div className="order-list">{orders.map((order) => <div className="order-row" key={order.id}><div><strong>{order.id}</strong><span>{order.date} · {order.items.length} {order.items.length === 1 ? 'item' : 'items'}</span></div><strong>{money(order.total)}</strong></div>)}</div> : <p className="no-orders">Your future favorites will show up here.</p>}</section></Overlay>}

      {panel === 'admin' && <Overlay onClose={() => setPanel('')}><section className="dialog-card admin-dialog" role="dialog" aria-modal="true" aria-labelledby="admin-title"><div className="panel-heading"><div><span className="eyebrow">Behind the good stuff</span><h2 id="admin-title">Store dashboard</h2></div><button className="close-button" onClick={() => setPanel('')} aria-label="Close admin dashboard"><X /></button></div><div className="admin-stats"><div><span>Products</span><strong>{products.length}</strong></div><div><span>Orders</span><strong>{orders.length}</strong></div><div><span>Wishlist saves</span><strong>{wishlist.length}</strong></div></div><div className="admin-list-heading"><h3>Product catalog</h3><button className="outline-button" onClick={addSampleProduct}><Plus size={15} /> Add sample product</button></div><div className="admin-product-list">{products.slice(0, 6).map((product) => <div className="admin-product-row" key={product.id}><img src={product.image} alt="" /><span>{product.name}<small>{product.category} · {product.color}</small></span><strong>{money(product.price)}</strong></div>)}</div><p className="demo-note"><Settings2 size={14} /> Demo management view. Changes are held in this session.</p></section></Overlay>}

      {selectedProduct && <Overlay onClose={() => setSelectedProduct(null)}><section className="product-dialog" role="dialog" aria-modal="true" aria-labelledby="detail-title"><button className="close-button detail-close" onClick={() => setSelectedProduct(null)} aria-label="Close product details"><X /></button><div className="detail-photo"><img src={selectedProduct.image} alt={selectedProduct.name} /></div><div className="detail-copy"><span className="eyebrow">{selectedProduct.category} · {selectedProduct.color}</span><h2 id="detail-title">{selectedProduct.name}</h2><div className="detail-rating">★ {selectedProduct.rating} <span>({selectedProduct.reviews} thoughtful reviews)</span></div><strong className="detail-price">{money(selectedProduct.price)}</strong><p>{selectedProduct.description}</p><div className="detail-perks"><span><Check size={14} /> Thoughtfully made</span><span><Check size={14} /> Easy 30-day returns</span></div><button className="primary-button full-button" onClick={() => { addToCart(selectedProduct); setSelectedProduct(null) }}><ShoppingBag size={16} /> Add to bag <span>{money(selectedProduct.price)}</span></button><button className="detail-save" onClick={() => toggleWishlist(selectedProduct)}><Heart size={16} fill={wishlist.includes(selectedProduct.id) ? 'currentColor' : 'none'} /> {wishlist.includes(selectedProduct.id) ? 'Saved to your wishlist' : 'Save for later'}</button></div></section></Overlay>}

      {toast && <div className="toast" role="status"><Check size={16} /> {toast}</div>}
    </div>
  )
}

function Overlay({ children, onClose }) {
  return <div className="overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>{children}</div>
}

export default App
