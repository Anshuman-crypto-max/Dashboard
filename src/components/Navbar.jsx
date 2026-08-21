import React from 'react';
import { Wifi, WifiOff, RefreshCw, Download, Plus, Database, Settings } from 'lucide-react';

export const Navbar = ({
  connectionState,
  onOpenConnectionModal,
  onRefresh,
  onExportCsv,
  onOpenNewOrderModal,
  isRefreshing
}) => {
  return (
    <header className="glass-card" style={{ padding: '16px 24px', marginBottom: '24px', borderRadius: 'var(--radius-lg)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        
        {/* Brand & Subtitle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.5rem',
            boxShadow: '0 4px 16px rgba(59, 130, 246, 0.4)'
          }}>
            📡
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <h1 style={{ fontSize: '1.4rem', fontWeight: 700, letterSpacing: '-0.02em', background: 'linear-gradient(to right, #fff, #9ca3af)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                eSIM &amp; SIM Package Sales
              </h1>
              <span className="badge badge-purple">Supabase Powered</span>
            </div>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Live Revenue Analytics, Agent Leaderboards &amp; Package Distribution
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          
          {/* Connection Status Badge */}
          <button
            onClick={onOpenConnectionModal}
            className={`badge ${connectionState.isLive ? 'badge-success' : 'badge-warning'}`}
            style={{
              padding: '6px 14px',
              cursor: 'pointer',
              fontSize: '0.8125rem',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
            title="Click to configure Supabase URL & Key"
          >
            {connectionState.isLive ? (
              <>
                <Wifi size={14} /> Live Supabase
              </>
            ) : (
              <>
                <WifiOff size={14} /> Fallback Dataset
              </>
            )}
            <Settings size={12} style={{ marginLeft: '4px', opacity: 0.8 }} />
          </button>

          {/* Refresh Data */}
          <button
            onClick={onRefresh}
            className="btn btn-secondary"
            disabled={isRefreshing}
            title="Refresh dashboard data"
          >
            <RefreshCw size={16} className={isRefreshing ? 'spin' : ''} />
            <span>Refresh</span>
          </button>

          {/* Export CSV */}
          <button
            onClick={onExportCsv}
            className="btn btn-secondary"
            title="Export currently filtered dataset to CSV"
          >
            <Download size={16} />
            <span>Export CSV</span>
          </button>

          {/* New Order Modal Button */}
          <button
            onClick={onOpenNewOrderModal}
            className="btn btn-primary"
          >
            <Plus size={18} />
            <span>New Order</span>
          </button>

        </div>
      </div>
    </header>
  );
};
