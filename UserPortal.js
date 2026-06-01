import React, { useState, useEffect } from 'react';
import './Portal.css';

function UserPortal() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [theme, setTheme] = useState(localStorage.getItem('palaxi_theme') || 'light');

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('palaxi_theme', newTheme);
    document.body.className = newTheme === 'dark' ? 'dark-theme' : '';
  };

  useEffect(() => {
    // Force global body class on mount natively
    document.body.className = theme === 'dark' ? 'dark-theme' : '';
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost/injectable-WEBSITE/view_products.php');
      const data = await response.json();
      setProducts(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const addToCart = (product) => {
    if (product.stock <= 0) {
      setMessage(`Sorry, ${product.name} is out of stock!`);
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      if (existingItem.quantity >= product.stock) {
        setMessage('Cannot add more than available stock.');
        setTimeout(() => setMessage(''), 3000);
        return;
      }
      setCart(cart.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    setMessage(`${product.name} added to cart!`);
    setTimeout(() => setMessage(''), 2000); // Shorter success feedback
  };

  const clearCart = () => setCart([]);

  const handleConfirmOrder = async () => {
    if (cart.length === 0) return;

    const userId = localStorage.getItem('palaxi_user_id');
    if (!userId) {
      setMessage('You must be securely logged in to purchase.');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    try {
      const items = cart.map(item => ({ product_id: item.id, quantity: item.quantity }));
      const response = await fetch('http://localhost/injectable-WEBSITE/place_order.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ user_id: userId, items }),
      });
      const data = await response.json();
      
      if (response.ok && data.message) {
        setMessage(data.message || `Order successfully placed!`);
        setCart([]);
        fetchProducts();
      } else {
        setMessage(data.error || 'Failed to purchase.');
      }
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('Error completing purchase.');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  if (loading) return <div className="loader">Loading Products...</div>;

  return (
    <div className="portal-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
        <h2 style={{ margin: 0 }}>Available Injectables</h2>
        <button 
          onClick={toggleTheme} 
          style={{
            background: 'transparent', border: '1px solid var(--panel-border)', 
            padding: '0.5rem 1rem', borderRadius: '20px', cursor: 'pointer',
            color: 'var(--portal-text)', display: 'flex', alignItems: 'center', gap: '0.5rem',
            transition: 'all 0.3s'
          }}
        >
          {theme === 'light' ? '🌙 Night Mode' : '☀️ Day Mode'}
        </button>
      </div>
      {message && <div className="toast-message">{message}</div>}
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap-reverse' }}>
        {/* Products Grid */}
        <div style={{ flex: '2', minWidth: '300px' }}>
          {products.length === 0 ? (
            <div style={{ color: '#94a3b8' }}>No products found in the database.</div>
          ) : (
            <div className="product-grid">
              {products.map((product) => (
                <div key={product.id} className="product-card glass-panel">
                  <div className="product-header">
                    <h3>{product.name}</h3>
                  </div>
                  <div className="product-details">
                    <p className="price">₹{product.price}</p>
                    <p className={`stock ${product.stock < product.min_stock ? 'low-stock' : 'in-stock'}`}>
                      {product.stock > 0 ? `In Stock: ${product.stock}` : 'Out of Stock'}
                    </p>
                  </div>
                  <button 
                    className={`buy-btn ${product.stock <= 0 ? 'disabled' : ''}`}
                    onClick={() => addToCart(product)}
                    disabled={product.stock <= 0}
                  >
                    {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Shopping Cart Panel */}
        <div style={{ flex: '1', minWidth: '300px' }}>
          <div className="glass-panel" style={{ position: 'sticky', top: '2rem', padding: '1.5rem', background: 'rgba(255,255,255,0.05)' }}>
            <h3 style={{ borderBottom: '2px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>🛒 Your Cart</h3>
            
            {cart.length === 0 ? (
              <p style={{ color: '#94a3b8', fontStyle: 'italic' }}>Your cart is empty.</p>
            ) : (
              <div>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1rem 0' }}>
                  {cart.map((item, idx) => (
                    <li key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem', paddingTop: '0.5rem', borderTop: idx !== 0 ? '1px dashed rgba(255,255,255,0.2)' : 'none' }}>
                      <span>{item.name} <span style={{ color: '#0ea5e9', fontWeight: 'bold' }}>x{item.quantity}</span></span>
                      <span>₹{item.price * item.quantity}</span>
                    </li>
                  ))}
                </ul>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.2rem', margin: '1.5rem 0' }}>
                  <span>Total:</span>
                  <span style={{ color: '#0ea5e9'}}>
                    ₹{cart.reduce((total, item) => total + (item.price * item.quantity), 0)}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button onClick={clearCart} style={{ flex: '1', padding: '0.8rem', background: '#334155', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Clear</button>
                  <button onClick={handleConfirmOrder} style={{ flex: '2', padding: '0.8rem', background: '#0ea5e9', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Confirm Order</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserPortal;
