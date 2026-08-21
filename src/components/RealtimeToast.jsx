import React, { useEffect, useState } from 'react';
import { Zap, X, CheckCircle, Smartphone } from 'lucide-react';

export const RealtimeToast = ({ toast, onClose }) => {
  if (!toast) return null;

  const formatRupees = (val) => {
    return '₹' + (val || 0).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9999,
        background: 'rgba(15, 23, 42, 0.95)',
        border: '1px solid var(--accent-emerald)',
        borderRadius: 'var(--radius-lg)',
        padding: '16px 20px',
        boxShadow: '0 15px 30px rgba(16, 185, 129, 0.25)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        maxWidth: '420px',
        animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      <div
        style={{
          width: '38px',
          height: '38px',
          borderRadius: '50%',
          background: 'rgba(16, 185, 129, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--accent-emerald)',
          flexShrink: 0
        }}
      >
        <Zap size={20} />
      </div>

      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--accent-emerald)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          <span>Real-time Live Order Received</span>
        </div>
        <div style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#fff', margin: '2px 0' }}>
          {toast.order_number || toast.id} ({formatRupees(toast.net_amount)})
        </div>
        <div style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
          {toast.flag && <img src={toast.flag} alt="" className="country-flag" />}
          <span>{toast.customer_name} • {toast.destination}</span>
        </div>
      </div>

      <button
        onClick={onClose}
        style={{
          background: 'none',
          border: 'none',
          color: 'var(--text-muted)',
          cursor: 'pointer',
          padding: '4px'
        }}
      >
        <X size={16} />
      </button>
    </div>
  );
};
