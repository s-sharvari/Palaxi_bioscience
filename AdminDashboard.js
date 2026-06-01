import React, { useState, useEffect } from 'react';
import './Portal.css';

function AdminDashboard() {
  const [data, setData] = useState({ alerts: [], orders: [], contacts: [] });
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
    document.body.className = theme === 'dark' ? 'dark-theme' : '';
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch('http://localhost/injectable-WEBSITE/get_admin_data.php');
      const result = await response.json();
      setData(result);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleRestock = async (productId) => {
    setMessage('Restocking not yet fully implemented in PHP! Check Node server.');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      const response = await fetch('http://localhost/injectable-WEBSITE/update_order_status.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order_id: orderId, status: newStatus }),
      });
      const data = await response.json();
      if (data.success) {
        fetchData(); // Refresh the entire dashboard immediately
        setMessage(`Order #${orderId} marked as ${newStatus}!`);
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage(data.error || 'Failed to update status.');
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (err) {
      setMessage('Error connecting to status API.');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  if (loading) return <div className="loader">Loading Dashboard Data...</div>;

  return (
    <div className="portal-container admin-portal" style={{ maxWidth: '1000px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ textAlign: 'left', margin: 0 }}>Admin Control Center</h2>
          <p className="subtitle" style={{ textAlign: 'left', marginTop: '0.5rem' }}>Overview of inventory, user orders, and messages.</p>
        </div>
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
      
      {message && <div className="toast-message admin-toast">{message}</div>}

      {/* SECTION 1: ORDERS */}
      <h3 style={{ marginTop: '3rem', borderBottom: '2px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>Recent User Orders</h3>
      {data.orders.length === 0 ? (
        <div style={{ color: '#94a3b8' }}>No recorded orders yet.</div>
      ) : (
        <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
          {data.orders.map((order, i) => (
            <div key={i} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', borderLeft: '4px solid #0ea5e9' }}>
               <div>
                <h4 style={{ color: '#0ea5e9' }}>Order #{order.order_id} <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>• {order.created_at}</span></h4>
                <p><strong>Item:</strong> {order.product_name} (Qty: {order.quantity})</p>
                <p><strong>Total:</strong> ₹{order.total_price}</p>
               </div>
               <div style={{ textAlign: 'right' }}>
                 <p style={{ fontWeight: '500' }}>User ID: {order.user_email}</p>
                 <p style={{ marginBottom: '0.5rem' }}>
                   Status: <span style={{ color: order.status === 'Delivered' ? '#22c55e' : '#fbbf24', fontWeight: 'bold' }}>{order.status}</span>
                 </p>
                 {order.status !== 'Delivered' && (
                   <button 
                     onClick={() => handleUpdateStatus(order.order_id, 'Delivered')}
                     style={{
                       background: '#22c55e', color: 'white', border: 'none', 
                       padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer',
                       fontSize: '0.8rem', fontWeight: 'bold'
                     }}
                   >
                     Mark as Delivered
                   </button>
                 )}
               </div>
            </div>
          ))}
        </div>
      )}

      {/* SECTION 2: ALERTS */}
      <h3 style={{ marginTop: '3rem', borderBottom: '2px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>Stock Alerts</h3>
      {data.alerts.length === 0 ? (
        <div className="all-good-panel glass-panel" style={{ marginTop: '1rem' }}>
          <h3>✅ All Stocks Healthy</h3>
          <p>No products are currently falling below the minimum threshold.</p>
        </div>
      ) : (
        <div className="alerts-list" style={{ marginTop: '1rem' }}>
          {data.alerts.map((product) => (
            <div key={product.id} className="alert-card glass-panel critical">
              <div className="alert-info">
                <h3>⚠️ {product.name}</h3>
                <div className="stock-critical">
                  <span className="current">Current: {product.stock}</span>
                  <span className="minimum">Minimum: {product.min_stock}</span>
                </div>
              </div>
              <button className="restock-btn" onClick={() => handleRestock(product.id)}>Order +50 Stock</button>
            </div>
          ))}
        </div>
      )}
      
      {/* SECTION 3: CONTACT FORM QUERIES */}
      <h3 style={{ marginTop: '3rem', borderBottom: '2px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>Contact Messages</h3>
      {data.contacts.length === 0 ? (
        <div style={{ color: '#94a3b8' }}>No contact queries available.</div>
      ) : (
        <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
           {data.contacts.map((contact, i) => (
             <div key={i} className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)' }}>
                <h4 style={{ color: '#0ea5e9', marginBottom: '0.5rem' }}>From: {contact.name} ({contact.email})</h4>
                <p style={{ color: '#1e293b', fontStyle: 'italic', fontWeight: '500' }}>"{contact.message}"</p>
             </div>
           ))}
        </div>
      )}

    </div>
  );
}

export default AdminDashboard;
