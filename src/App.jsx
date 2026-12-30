import { useEffect, useState } from 'react'
import axios from 'axios'
import { BrowserRouter, Link, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { CartProvider, useCart } from './context/CartContext'
import { API_URL, categories, money, sampleProducts } from './data'
import { Footer, Navbar, ProductCard, ProductForm, SuccessPopup } from './components/Common'
import './App.css'

function AppLayout() {
  const [products, setProducts] = useState([])
  const [error, setError] = useState('')
  const [popup, setPopup] = useState('')

  function loadProducts() {
    axios.get(`${API_URL}/products`).then((response) => {
      if (response.data.length === 0) {
        Promise.all(sampleProducts.map((product) => {
          const newProduct = { ...product }
          delete newProduct.id
          return axios.post(`${API_URL}/products`, newProduct)
        })).then((addedProducts) => {
          setProducts(addedProducts.map((result) => result.data))
          setError('')
        }).catch(() => setError('Could not add sample products. Please check JSON Server.'))
      } else {
        setProducts(response.data)
        setError('')
      }
    }).catch(() => setError('Could not connect to JSON Server. Start it with: npx json-server db.json --port 5000'))
  }

  useEffect(() => { loadProducts() }, [])

  function addProductToCart(product, quantity = 1) {
    const added = cart.addToCart(product, quantity)
    if (added) setPopup('Added to cart successfully!')
  }

  const cart = useCart()
  return <><Navbar />{error && <div className="server-error">{error}</div>}<main><Routes>
    <Route path="/" element={<Login />} />
    <Route path="/signup" element={<Signup />} />
    <Route path="/home" element={<Home products={products} onAdd={addProductToCart} />} />
    <Route path="/products" element={<Products products={products} onAdd={addProductToCart} />} />
    <Route path="/products/:id" element={<ProductDetails products={products} onAdd={addProductToCart} />} />
    <Route path="/cart" element={<Cart />} />
    <Route path="/checkout" element={<Checkout onOrderPlaced={() => { loadProducts(); setPopup('Order placed successfully!') }} />} />
    <Route path="/manage-products" element={<ProductManagement products={products} reload={loadProducts} notify={setPopup} />} />
    <Route path="/orders" element={<Orders notify={setPopup} />} />
    <Route path="*" element={<NotFound />} />
  </Routes></main><Footer /><SuccessPopup message={popup} onClose={() => setPopup('')} /></>
}

function App() {
  return <BrowserRouter><CartProvider><AppLayout /></CartProvider></BrowserRouter>
}

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  function login(event) {
    event.preventDefault()
    if (!email.includes('@') || password.length < 4) return setError('Enter a valid email and a password with at least 4 characters.')
    axios.get(`${API_URL}/users`, { params: { email: email.trim().toLowerCase() } }).then(({ data }) => {
      if (!data.some((user) => user.password === password)) return setError('No account matches that email and password.')
      navigate('/home')
    }).catch(() => setError('Could not connect to JSON Server. Start it with: npx json-server db.json --port 5000'))
  }
  return <section className="auth-page"><div className="auth-photo"><div><span>YOUR NEIGHBOURHOOD MARKET</span><h1>Good food<br />starts here.</h1><p>A little freshness goes a long way.</p></div></div><form className="auth-card" onSubmit={login}><Link className="brand" to="/home"><span className="brand-mark">f</span>fresh<span>basket</span><small>GOOD FOOD, GOOD MOOD</small></Link><span className="eyebrow">WELCOME BACK</span><h2>Sign in to shop fresh</h2><p className="muted">Your daily essentials are waiting.</p><label>Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required /></label><label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 4 characters" required /></label>{error && <p className="form-error">{error}</p>}<button className="button primary full">Sign in <span>→</span></button><p className="auth-switch">New to FreshBasket? <Link to="/signup">Create an account</Link></p><p className="demo-note">Sign in with your saved account details.</p></form></section>
}

function Signup() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  function register(event) {
    event.preventDefault()
    if (!form.email.includes('@') || form.password.length < 4) return setError('Enter a valid email and a password with at least 4 characters.')
    if (form.password !== form.confirm) return setError('Passwords do not match.')
    const email = form.email.trim().toLowerCase()
    axios.get(`${API_URL}/users`, { params: { email } }).then(({ data }) => {
      if (data.length > 0) return setError('An account with this email already exists.')
      return axios.post(`${API_URL}/users`, { name: form.name.trim(), email, password: form.password }).then(() => navigate('/'))
    }).catch(() => setError('Could not save your account. Please check that JSON Server is running.'))
  }
  return <section className="auth-page"><div className="auth-photo"><div><span>FRESHNESS FOR EVERY DAY</span><h1>Make room<br />for better.</h1><p>Simple shopping, lovely ingredients.</p></div></div><form className="auth-card" onSubmit={register}><Link className="brand" to="/home"><span className="brand-mark">f</span>fresh<span>basket</span><small>GOOD FOOD, GOOD MOOD</small></Link><span className="eyebrow">JOIN THE TABLE</span><h2>Create your account</h2><p className="muted">A fresher routine starts with the little things.</p><label>Full name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label><label>Email address<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></label><label>Password<input type="password" minLength="4" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required /></label><label>Confirm password<input type="password" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} required /></label>{error && <p className="form-error">{error}</p>}<button className="button primary full">Create account <span>→</span></button><p className="auth-switch">Already a member? <Link to="/">Sign in</Link></p><p className="demo-note">Your account details are saved in the users collection.</p></form></section>
}

function Home({ products, onAdd }) {
  const featured = products.slice(0, 4)
  return <><section className="hero"><div className="hero-copy"><span className="hero-kicker"><i /> FRESH, LOCAL, DELIVERED</span><h1>Fresh groceries,<br />delivered to your<br /><em>doorstep.</em></h1><p>Good things are growing. Fill your basket with the freshest picks in town.</p><Link className="button primary" to="/products">Shop now <span>→</span></Link><div className="hero-proof"><span>✳</span><div><strong>Picked with care</strong><small>Freshness you can count on</small></div></div></div><div className="hero-picture"><div className="floating-note"><span>✦</span><div><strong>A little fresher.</strong><small>Every single day.</small></div></div><div className="hero-sticker">GOOD<br />FOOD<br /><b>GOOD MOOD</b></div></div><div className="hero-side-note">MARKET FRESH <span>✳</span> NEIGHBOURHOOD GOOD</div></section><div className="trust-row"><span>✳ Handpicked produce</span><span>◷ Delivered with care</span><span>♡ Goodness in every basket</span><span>↗ Local favourites</span></div><section className="section category-section"><div className="section-head"><div><span className="eyebrow">A FRESH START</span><h2>Shop by category</h2></div><Link to="/products" className="text-link">Browse everything <span>→</span></Link></div><div className="category-grid">{categories.slice(0, 6).map((category, index) => <Link to={`/products?category=${encodeURIComponent(category)}`} className="category-tile" key={category}><span className={`category-illustration cat-${index}`}>{['✿', '♧', '◉', '◌', '✦', '◒'][index]}</span><strong>{category}</strong><small>Explore picks <span>↗</span></small></Link>)}</div></section><section className="section featured-section"><div className="section-head"><div><span className="eyebrow">FAVOURITES, FOR A REASON</span><h2>Good things in season</h2></div><Link to="/products" className="text-link">Shop all products <span>→</span></Link></div><div className="product-grid">{featured.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}</div></section><section className="offer-banner"><div className="offer-image" /><div><span className="eyebrow">A LITTLE SOMETHING EXTRA</span><h2>Fresh picks.<br /><em>Lovely prices.</em></h2><p>Stock up on the good stuff and make this week a little brighter.</p><Link className="button dark" to="/products">Explore this week's picks <span>→</span></Link></div><span className="offer-seal">GOOD<br /><b>DEAL</b><br />✳</span></section><section className="about-strip"><span className="about-icon">✳</span><div><span className="eyebrow">A GOOD NEIGHBOURHOOD THING</span><h2>We believe good food should feel close to home.</h2></div><p>FreshBasket brings together the everyday essentials and seasonal favourites that make a house feel like home. Carefully selected, fairly priced, and always delivered with a smile.</p><Link to="/products" className="round-arrow">↗</Link></section></>
}

function Products({ products, onAdd }) {
  const params = new URLSearchParams(window.location.search)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState(params.get('category') || 'All categories')
  const shown = products.filter((product) => product.name.toLowerCase().includes(search.toLowerCase()) && (category === 'All categories' || product.category === category))
  return <section className="section page-section"><div className="page-heading"><span className="eyebrow">FROM OUR MARKET TO YOU</span><h1>Find your fresh.</h1><p>Everyday favourites, picked with care.</p></div><div className="filter-bar"><label className="search-field"><span>⌕</span><input placeholder="Search the good stuff..." value={search} onChange={(e) => setSearch(e.target.value)} /></label><label className="select-filter">Category <select value={category} onChange={(e) => setCategory(e.target.value)}><option>All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label><span className="result-count">{shown.length} lovely finds</span></div>{shown.length ? <div className="product-grid">{shown.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}</div> : <div className="empty-state"><span>⌕</span><h2>No products found</h2><p>Try another name or category.</p></div>}</section>
}

function ProductDetails({ products, onAdd }) {
  const { id } = useParams()
  const product = products.find((item) => String(item.id) === id)
  const [quantity, setQuantity] = useState(1)
  if (!product) return <section className="section empty-state"><h2>Product not found</h2><Link to="/products">Back to products</Link></section>
  return <section className="section detail-layout"><div className="detail-image"><img src={product.image} alt={product.name} /></div><div className="detail-copy"><span className="eyebrow">{product.category}</span><h1>{product.name}</h1><span className="detail-unit">{product.unit} · Fresh market selection</span><strong className="detail-price">{money(product.price)}</strong><p>{product.description}</p><div className="stock-line"><span className="stock-dot" /> {product.stock > 0 ? `${product.stock} in stock today` : 'Currently out of stock'}</div><div className="quantity-row"><span>Quantity</span><div className="quantity-control"><button disabled={quantity <= 1} onClick={() => setQuantity(quantity - 1)}>−</button><b>{quantity}</b><button disabled={quantity >= product.stock} onClick={() => setQuantity(quantity + 1)}>+</button></div><small>Max {product.stock}</small></div><button className="button primary detail-add" disabled={product.stock === 0} onClick={() => onAdd(product, quantity)}>Add to basket <span>→</span></button><Link className="back-link" to="/products">← Back to products</Link></div></section>
}

function Cart() {
  const { cartItems, subtotal, delivery, total, changeQuantity, removeFromCart } = useCart()
  return <section className="section page-section"><div className="page-heading compact-heading"><span className="eyebrow">YOUR GOOD STUFF</span><h1>Your basket.</h1><p>Everything you picked, all in one place.</p></div>{cartItems.length === 0 ? <div className="empty-state"><span>◌</span><h2>Your basket is taking a breather.</h2><p>There’s plenty of good stuff waiting for you.</p><Link className="button primary" to="/products">Start shopping →</Link></div> : <div className="cart-layout"><div className="cart-list">{cartItems.map((item) => <div className="cart-row" key={item.id}><img src={item.image} alt={item.name} /><div className="cart-product"><Link to={`/products/${item.id}`}>{item.name}</Link><small>{item.unit} · {money(item.price)} each</small></div><div className="quantity-control"><button disabled={item.quantity <= 1} onClick={() => changeQuantity(item.id, -1)}>−</button><b>{item.quantity}</b><button disabled={item.quantity >= item.stock} onClick={() => changeQuantity(item.id, 1)}>+</button></div><strong>{money(item.price * item.quantity)}</strong><button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button></div>)}</div><aside className="summary-card"><h2>A little recap</h2><div><span>Subtotal</span><span>{money(subtotal)}</span></div><div><span>Delivery</span><span>{delivery === 0 ? 'Free' : money(delivery)}</span></div>{subtotal > 0 && subtotal < 500 && <p className="delivery-hint">You’re only {money(500 - subtotal)} away from free delivery.</p>}<div className="summary-total"><strong>Total</strong><strong>{money(total)}</strong></div><Link className="button primary full" to="/checkout">Continue to checkout <span>→</span></Link><Link className="keep-shopping" to="/products">← Keep shopping</Link></aside></div>}</section>
}

function Checkout({ onOrderPlaced }) {
  const { cartItems, subtotal, delivery, total, clearCart } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', mobile: '', address: '', city: '', pincode: '' })
  const [error, setError] = useState('')
  function placeOrder(event) {
    event.preventDefault()
    if (cartItems.length === 0) return setError('Add something to your basket first.')
    if (!/^[0-9]{10}$/.test(form.mobile)) return setError('Enter a valid 10-digit mobile number.')
    if (!/^[0-9]{6}$/.test(form.pincode)) return setError('Enter a valid 6-digit pincode.')
    const order = { customerName: form.name, mobile: form.mobile, address: `${form.address}, ${form.city} - ${form.pincode}`, products: cartItems.map((item) => ({ id: item.id, name: item.name, quantity: item.quantity, price: item.price })), subtotal, delivery, total, status: 'Placed', date: new Date().toLocaleDateString('en-IN') }
    axios.post(`${API_URL}/orders`, order).then(() => {
      clearCart()
      onOrderPlaced()
      navigate('/home')
    }).catch(() => setError('Could not place the order. Please check that JSON Server is running.'))
  }
  return <section className="section page-section"><div className="page-heading compact-heading"><span className="eyebrow">THE LAST LITTLE STEP</span><h1>Delivery details.</h1><p>Cash on delivery keeps checkout nice and simple.</p></div><div className="checkout-layout"><form className="checkout-form" onSubmit={placeOrder}><h2>Where should we bring it?</h2><div className="form-grid"><label>Customer name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label><label>Mobile number<input type="tel" maxLength="10" placeholder="10 digit number" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} required /></label><label className="wide-label">Delivery address<textarea rows="3" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required /></label><label>City<input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} required /></label><label>Pincode<input maxLength="6" value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} required /></label></div><div className="payment-choice"><span className="payment-icon">₹</span><div><strong>Cash on Delivery</strong><small>Pay when your fresh basket arrives</small></div><span className="radio-selected">✓</span></div>{error && <p className="form-error">{error}</p>}<button className="button primary full">Place my order <span>→</span></button><p className="demo-note">Sample order for this training project · no payment is collected</p></form><aside className="summary-card order-summary"><h2>Your order</h2>{cartItems.map((item) => <div className="order-line" key={item.id}><span>{item.name} <small>× {item.quantity}</small></span><span>{money(item.price * item.quantity)}</span></div>)}{cartItems.length === 0 && <p className="muted">Your basket is empty.</p>}<div className="summary-divider" /><div><span>Subtotal</span><span>{money(subtotal)}</span></div><div><span>Delivery</span><span>{delivery === 0 ? 'Free' : money(delivery)}</span></div><div className="summary-total"><strong>Total due</strong><strong>{money(total)}</strong></div></aside></div></section>
}

function ProductManagement({ products, reload, notify }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All categories')
  const [editing, setEditing] = useState(null)
  const [adding, setAdding] = useState(false)
  const [error, setError] = useState('')
  const shown = products.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()) && (category === 'All categories' || item.category === category))
  function saveProduct(product) {
    const request = editing ? axios.put(`${API_URL}/products/${editing.id}`, product) : axios.post(`${API_URL}/products`, product)
    request.then(() => { setAdding(false); setEditing(null); setError(''); reload(); notify(editing ? 'Product updated successfully!' : 'Product added successfully!') }).catch(() => setError('Could not save this product. Please check JSON Server.'))
  }
  function deleteProduct(product) {
    if (!window.confirm(`Delete ${product.name}?`)) return
    axios.delete(`${API_URL}/products/${product.id}`).then(() => { reload(); notify('Product deleted successfully!') }).catch(() => setError('Could not delete this product. Please check JSON Server.'))
  }
  return <section className="section page-section"><div className="admin-heading"><div className="page-heading compact-heading"><span className="eyebrow">THE MARKET SHELF</span><h1>Product management.</h1><p>Keep the good stuff up to date.</p></div><button className="button primary" onClick={() => setAdding(true)}>+ Add a product</button></div><div className="filter-bar admin-filter"><label className="search-field"><span>⌕</span><input placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} /></label><label className="select-filter">Category <select value={category} onChange={(e) => setCategory(e.target.value)}><option>All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label><span className="result-count">{shown.length} products</span></div>{error && <p className="form-error">{error}</p>}<div className="table-wrap"><table><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead><tbody>{shown.map((product) => <tr key={product.id}><td><div className="table-product"><img src={product.image} alt="" /><div><strong>{product.name}</strong><small>ID #{product.id}</small></div></div></td><td>{product.category}</td><td>{money(product.price)} <small>/ {product.unit}</small></td><td><span className={`stock-pill ${product.stock === 0 ? 'zero-stock' : ''}`}>{product.stock} in stock</span></td><td><button className="table-action" onClick={() => setEditing(product)}>Edit</button><button className="table-action delete-action" onClick={() => deleteProduct(product)}>Delete</button></td></tr>)}</tbody></table>{shown.length === 0 && <div className="empty-table">No products found.</div>}</div>{(adding || editing) && <div className="modal-shade"><div className="edit-modal"><div className="modal-head"><div><span className="eyebrow">{editing ? 'UPDATE THE SHELF' : 'ADD TO THE SHELF'}</span><h2>{editing ? 'Edit product' : 'New product'}</h2></div><button className="close-button" onClick={() => { setAdding(false); setEditing(null) }}>×</button></div><ProductForm initialProduct={editing} onSave={saveProduct} onCancel={() => { setAdding(false); setEditing(null) }} /></div></div>}</section>
}

function Orders({ notify }) {
  const [orders, setOrders] = useState([])
  const [error, setError] = useState('')
  function loadOrders() { axios.get(`${API_URL}/orders`).then((response) => { setOrders(response.data); setError('') }).catch(() => setError('Could not connect to JSON Server. Start it with: npx json-server db.json --port 5000')) }
  useEffect(() => { loadOrders() }, [])
  function updateStatus(order, status) {
    axios.put(`${API_URL}/orders/${order.id}`, { ...order, status }).then(() => { loadOrders(); notify('Order status updated successfully!') }).catch(() => setError('Could not update the order status.'))
  }
  return <section className="section page-section"><div className="page-heading compact-heading"><span className="eyebrow">THE DELIVERY DESK</span><h1>Orders.</h1><p>A little look at what’s on its way.</p></div>{error && <p className="form-error">{error}</p>}<div className="table-wrap"><table><thead><tr><th>Order</th><th>Customer</th><th>Ordered products</th><th>Total</th><th>Status</th></tr></thead><tbody>{orders.map((order) => <tr key={order.id}><td><strong>#{order.id}</strong><small className="cell-sub">{order.date || 'FreshBasket order'}</small></td><td>{order.customerName}</td><td>{(order.products || []).map((item) => `${item.name} × ${item.quantity}`).join(', ')}</td><td><strong>{money(order.total)}</strong></td><td><select className="status-select" value={order.status || 'Placed'} onChange={(e) => updateStatus(order, e.target.value)}><option>Placed</option><option>Processing</option><option>Delivered</option><option>Cancelled</option></select></td></tr>)}</tbody></table>{orders.length === 0 && <div className="empty-state small-empty"><span>◷</span><h2>No orders just yet.</h2><p>Placed orders will show up here.</p></div>}</div></section>
}

function NotFound() { return <section className="section empty-state"><span>✳</span><h2>That page wandered off.</h2><Link className="button primary" to="/home">Back to FreshBasket →</Link></section> }

export default App
