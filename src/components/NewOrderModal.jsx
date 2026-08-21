import React, { useState } from 'react';
import { ShoppingBag, X, Check, Smartphone, IndianRupee } from 'lucide-react';
import { REAL_PRODUCTS, REAL_USERS, REAL_DESTINATIONS, insertOrderToDb } from '../lib/supabase';

export const NewOrderModal = ({ isOpen, onClose, onOrderAdded }) => {
  const [formData, setFormData] = useState({
    customer_name: '',
    customer_email: '',
    product_id: REAL_PRODUCTS[0]?.prod_id || '1001',
    sim_type: 'eSIM',
    discount_amount: '0',
    created_by: REAL_USERS.find(u => u.user_role === '2')?.name || 'Sanika',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const selectedProduct = REAL_PRODUCTS.find(p => p.prod_id === formData.product_id) || REAL_PRODUCTS[0];
  const selectedAgent = REAL_USERS.find(u => u.name === formData.created_by) || REAL_USERS[0];

  const grossPrice = selectedProduct ? parseFloat(selectedProduct.amount || 0) : 507.63;
  const discountVal = parseFloat(formData.discount_amount || 0);
  const netPrice = Math.max(0, grossPrice - discountVal);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const destCode = selectedProduct?.allocatedDestinations?.split(',')[0]?.strip
      ? selectedProduct.allocatedDestinations.split(',')[0].strip()
      : 'USA';
    
    const matchedDest = REAL_DESTINATIONS.find(d => d.destination_id === destCode);
    const destName = matchedDest?.destination_name || 'International';
    const flagUrl = matchedDest?.flag_path || 'https://flagcdn.com/w320/us.png';

    const newOrderNo = Math.floor(4000 + Math.random() * 9000).toString();

    const newOrderObj = {
      id: `ORD-${newOrderNo}`,
      order_number: `ESIM-${newOrderNo}`,
      created_at: new Date().toISOString(),
      customer_name: formData.customer_name || 'New Customer',
      customer_email: formData.customer_email || 'customer@voyx.io',
      product_id: selectedProduct.prod_id,
      product_name: selectedProduct.productName,
      sim_type: formData.sim_type,
      data_tier: selectedProduct.fupLimit ? `${selectedProduct.fupLimit}GB` : '1GB',
      destination: destName,
      destination_code: destCode,
      flag: flagUrl,
      quantity: 1,
      unit_price: grossPrice,
      gross_amount: grossPrice,
      discount_amount: discountVal,
      net_amount: netPrice,
      status: 'Completed',
      created_by: formData.created_by,
      agent_id: selectedAgent?.user_id || '1002',
      payment_method: 'Online Payment'
    };

    const res = await insertOrderToDb(newOrderObj);
    onOrderAdded(res.data || newOrderObj);
    setIsSubmitting(false);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="glass-card modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '560px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={22} style={{ color: 'var(--accent-cyan)' }} />
            <div>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Create New Sales Order</h3>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                Writeback live order record to Supabase database
              </span>
            </div>
          </div>
          <button onClick={onClose} className="btn btn-secondary" style={{ padding: '4px 8px' }}>
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <div>
              <label style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                Customer Name
              </label>
              <input
                type="text"
                className="form-input"
                required
                placeholder="e.g. Aniket Sharma"
                value={formData.customer_name}
                onChange={e => setFormData({ ...formData, customer_name: e.target.value })}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                Customer Email
              </label>
              <input
                type="email"
                className="form-input"
                required
                placeholder="aniket@voyx.io"
                value={formData.customer_email}
                onChange={e => setFormData({ ...formData, customer_email: e.target.value })}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <div>
              <label style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                Select Package Plan
              </label>
              <select
                className="form-select"
                value={formData.product_id}
                onChange={e => setFormData({ ...formData, product_id: e.target.value })}
              >
                {REAL_PRODUCTS.map(p => (
                  <option key={p.prod_id} value={p.prod_id}>
                    {p.productName} (₹{p.amount})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                SIM Package Format
              </label>
              <select
                className="form-select"
                value={formData.sim_type}
                onChange={e => setFormData({ ...formData, sim_type: e.target.value })}
              >
                <option value="eSIM">eSIM (Digital)</option>
                <option value="Plastic SIM">Plastic SIM (Physical)</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <div>
              <label style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                Sales Representative
              </label>
              <select
                className="form-select"
                value={formData.created_by}
                onChange={e => setFormData({ ...formData, created_by: e.target.value })}
              >
                {REAL_USERS.filter(u => u.user_role === '2').map(a => (
                  <option key={a.user_id} value={a.name}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                Discount Amount (₹)
              </label>
              <input
                type="number"
                min="0"
                step="1"
                className="form-input"
                value={formData.discount_amount}
                onChange={e => setFormData({ ...formData, discount_amount: e.target.value })}
              />
            </div>
          </div>

          {/* Pricing Calculation Summary Box */}
          <div style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '14px', marginTop: '6px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', marginBottom: '4px' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Gross Amount:</span>
              <span>₹{grossPrice.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', marginBottom: '6px', color: 'var(--accent-rose)' }}>
              <span>Discount:</span>
              <span>-₹{discountVal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1rem', fontWeight: 700, paddingTop: '6px', borderTop: '1px dashed var(--border-color)' }}>
              <span>Total Payable Amount:</span>
              <span style={{ color: 'var(--accent-emerald)' }}>₹{netPrice.toFixed(2)}</span>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '12px' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Saving Order...' : 'Submit Sales Order'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
