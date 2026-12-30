import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export function Navbar() {
  const { itemCount } = useCart()
  return <header className="site-header"><div className="nav-wrap"><Link className="brand" to="/home"><span className="brand-mark">f</span>fresh<span>basket</span><small>GOOD FOOD, GOOD MOOD</small></Link><nav><NavLink to="/home">Home</NavLink><NavLink to="/products">Shop</NavLink><NavLink to="/manage-products">Manage</NavLink><NavLink to="/orders">Orders</NavLink></nav><Link className="cart-link" to="/cart"><span className="bag-icon">▱</span> Cart <b>{itemCount}</b></Link></div></header>
}

export function Footer() {
  return <footer className="footer"><div className="footer-inner"><div><Link className="brand footer-brand" to="/home"><span className="brand-mark">f</span>fresh<span>basket</span></Link><p>Good food, thoughtfully brought to your table.</p></div><div><strong>Need a hand?</strong><p>hello@freshbasket.in</p><p>+91 98765 43210</p></div><div><strong>Freshness, every day.</strong><p>Delivery across your neighbourhood</p><p>© 2026 FreshBasket</p></div></div></footer>
}

export function SuccessPopup({ message, onClose }) {
  if (!message) return null
  return <div className="modal-shade"><div className="success-modal"><span className="success-check">✓</span><h2>All done!</h2><p>{message}</p><button className="button primary" onClick={onClose}>OK</button></div></div>
}

export function ProductCard({ product, onAdd }) {
  return <article className="product-card"><Link to={`/products/${product.id}`} className="product-photo"><img src={product.image} alt={product.name} /><span className="photo-tag">FRESH PICK</span>{product.stock === 0 && <span className="stock-tag">Out of stock</span>}</Link><div className="product-info"><span className="eyebrow">{product.category}</span><Link className="product-name" to={`/products/${product.id}`}>{product.name}</Link><span className="unit-text">{product.unit}</span><div className="product-bottom"><strong>₹{product.price}</strong><button className="add-button" disabled={product.stock === 0} onClick={() => onAdd(product)}>{product.stock === 0 ? 'Unavailable' : '+ Add'}</button></div></div></article>
}

export function ProductForm({ initialProduct, onSave, onCancel }) {
  const initial = initialProduct || { name: '', category: 'Fruits', price: '', unit: '', stock: '', description: '', image: '' }
  const [form, setForm] = useState(initial)
  const [error, setError] = useState('')
  const categories = ['Fruits', 'Vegetables', 'Dairy Products', 'Rice and Grains', 'Snacks', 'Beverages', 'Household Essentials']

  function submitForm(event) {
    event.preventDefault()
    if (!form.name.trim() || !form.unit.trim()) return setError('Please enter a product name and unit.')
    if (Number(form.price) <= 0 || form.price === '') return setError('Price must be greater than zero.')
    if (Number(form.stock) < 0 || form.stock === '') return setError('Stock must be zero or more.')
    onSave({ ...form, name: form.name.trim(), price: Number(form.price), stock: Number(form.stock) })
  }

  return <form className="product-form" onSubmit={submitForm}><div className="form-grid"><label>Product name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label><label>Category<select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{categories.map((category) => <option key={category}>{category}</option>)}</select></label><label>Price (₹)<input type="number" min="0.01" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required /></label><label>Weight or unit<input value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} placeholder="e.g. 500 g" required /></label><label>Stock quantity<input type="number" min="0" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} required /></label><label>Image URL<input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://..." /></label></div><label>Description<textarea rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>{error && <p className="form-error">{error}</p>}<div className="form-actions"><button className="button outline" type="button" onClick={onCancel}>Cancel</button><button className="button primary">{initialProduct ? 'Update product' : 'Add product'}</button></div></form>
}

