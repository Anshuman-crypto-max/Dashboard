import React from 'react';
import { Calendar, RefreshCw, Sun, Bell, Plus, Download, Zap } from 'lucide-react';

export const HeaderBar = ({
  title = 'Overview',
  subtitle = 'Global eSIM & SIM connectivity performance intelligence',
  connectionState,
  selectedDate,
  onDateChange,
  datePreset,
  onPresetChange,
  onOpenSettings,
  onRefresh,
  onExportCsv,
  onOpenNewOrderModal,
  onSimulateOrder,
  isRefreshing,
}) => {
  return (
    <header className="top-header">
      <div className="header-title-box">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="header-actions">
        {/* LIVE Supabase Connection & Stream Badge */}
        <div className="live-badge" onClick={onOpenSettings} style={{ cursor: 'pointer' }} title="Supabase WebSockets Realtime Active">
          <div className="live-dot" />
          <span>LIVE STREAM</span>
        </div>

        {/* Interactive Date Selector Control */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-highlight)',
            padding: '4px 10px',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.8125rem',
            color: 'var(--text-primary)',
          }}
        >
          <Calendar size={15} style={{ color: 'var(--accent-purple-light)' }} />
          
          <input
            type="date"
            value={selectedDate || '2026-05-25'}
            onChange={(e) => onDateChange(e.target.value)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#ffffff',
              fontSize: '0.8125rem',
              fontWeight: 600,
              fontFamily: 'inherit',
              cursor: 'pointer',
              outline: 'none',
              colorScheme: 'dark'
            }}
          />

          <select
            value={datePreset || 'All'}
            onChange={(e) => onPresetChange(e.target.value)}
            style={{
              background: 'rgba(0,0,0,0.3)',
              border: '1px solid var(--border-color)',
              borderRadius: '4px',
              color: 'var(--text-secondary)',
              fontSize: '0.75rem',
              padding: '2px 6px',
              cursor: 'pointer',
              outline: 'none'
            }}
          >
            <option value="All">All Time</option>
            <option value="7D">Last 7 Days</option>
            <option value="30D">Last 30 Days</option>
            <option value="90D">Last 90 Days</option>
            <option value="YTD">Year to Date</option>
            <option value="Single">Selected Date</option>
          </select>
        </div>

        {/* Live Simulator Button */}
        <button
          className="btn btn-secondary"
          onClick={onSimulateOrder}
          title="Simulate incoming real-time eSIM purchase"
          style={{ border: '1px solid var(--accent-emerald)', color: 'var(--accent-emerald)', background: 'rgba(16, 185, 129, 0.08)' }}
        >
          <Zap size={14} /> Live Simulate
        </button>

        {/* Refresh Button */}
        <button
          className="header-icon-btn"
          onClick={onRefresh}
          title="Refresh Supabase Data"
          disabled={isRefreshing}
        >
          <RefreshCw size={16} className={isRefreshing ? 'spin' : ''} />
        </button>

        {/* Export CSV */}
        <button className="header-icon-btn" onClick={onExportCsv} title="Export CSV Data">
          <Download size={16} />
        </button>

        {/* Theme Toggle Button */}
        <button className="header-icon-btn" title="Toggle Dark/Light Mode">
          <Sun size={16} />
        </button>

        {/* Notification Bell */}
        <button className="header-icon-btn" title="Notifications">
          <Bell size={16} />
        </button>

        {/* User Avatar */}
        <div className="user-avatar-pill" title="Active User">
          AU
        </div>

        {/* + New Order Button */}
        <button className="btn btn-primary" onClick={onOpenNewOrderModal} style={{ marginLeft: '4px' }}>
          <Plus size={16} /> New Order
        </button>
      </div>
    </header>
  );
};
