import React from 'react';
import { Search, Calendar, X } from 'lucide-react';
import { REAL_DESTINATIONS, REAL_USERS } from '../lib/realData';

export const FilterBar = ({
  filters,
  onFilterChange,
  onResetFilters,
  totalMatching
}) => {
  // Filter active destinations with valid names
  const activeDestinations = (REAL_DESTINATIONS || [])
    .filter(d => d.destination_name && d.is_active === '1')
    .sort((a, b) => a.destination_name.localeCompare(b.destination_name));

  // Staff agents (user_role = 2)
  const staffAgents = (REAL_USERS || [])
    .filter(u => u.user_role === '2' && u.name)
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="glass-card" style={{ padding: '16px 20px', marginBottom: '24px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        
        {/* Top Controls Row */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center', justifyContent: 'space-between' }}>
          
          {/* Live Search Input */}
          <div style={{ position: 'relative', flex: '1 1 280px', minWidth: '240px' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              className="form-input"
              style={{ paddingLeft: '36px', paddingRight: '32px', height: '38px' }}
              placeholder="Search order ID, customer name, plan, destination..."
              value={filters.search}
              onChange={(e) => onFilterChange('search', e.target.value)}
            />
            {filters.search && (
              <button
                onClick={() => onFilterChange('search', '')}
                style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* SIM Type Filter Toggle */}
          <div style={{ display: 'flex', background: 'rgba(0,0,0,0.3)', padding: '3px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
            {['All', 'eSIM', 'Plastic SIM'].map(type => (
              <button
                key={type}
                onClick={() => onFilterChange('simType', type)}
                style={{
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-sm)',
                  border: 'none',
                  fontSize: '0.8125rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  background: filters.simType === type ? 'var(--accent-blue)' : 'transparent',
                  color: filters.simType === type ? '#fff' : 'var(--text-secondary)'
                }}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Destination Dropdown */}
          <div style={{ minWidth: '170px' }}>
            <select
              className="form-select"
              style={{ height: '38px' }}
              value={filters.destination}
              onChange={(e) => onFilterChange('destination', e.target.value)}
            >
              <option value="All">All Destinations</option>
              {activeDestinations.map(d => (
                <option key={d.destination_id} value={d.destination_name}>
                  {d.destination_name}
                </option>
              ))}
            </select>
          </div>

          {/* Sales Agent Dropdown */}
          <div style={{ minWidth: '160px' }}>
            <select
              className="form-select"
              style={{ height: '38px' }}
              value={filters.agent}
              onChange={(e) => onFilterChange('agent', e.target.value)}
            >
              <option value="All">All Sales Reps</option>
              {staffAgents.map(a => (
                <option key={a.user_id} value={a.name.strip ? a.name.strip() : a.name}>
                  {a.name}
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* Bottom Row: Date Presets & Custom Date Selection */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between', paddingTop: '10px', borderTop: '1px solid var(--border-color)' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <Calendar size={15} style={{ color: 'var(--accent-cyan)' }} />
            <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Timeframe:</span>
            
            {['7D', '30D', '90D', 'YTD', 'All', 'Custom'].map(preset => (
              <button
                key={preset}
                onClick={() => onFilterChange('datePreset', preset)}
                style={{
                  padding: '4px 10px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid',
                  borderColor: filters.datePreset === preset ? 'var(--accent-cyan)' : 'transparent',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  background: filters.datePreset === preset ? 'rgba(6, 182, 212, 0.15)' : 'rgba(255,255,255,0.03)',
                  color: filters.datePreset === preset ? 'var(--accent-cyan)' : 'var(--text-secondary)'
                }}
              >
                {preset === '7D' ? 'Last 7 Days' :
                 preset === '30D' ? 'Last 30 Days' :
                 preset === '90D' ? 'Last 90 Days' :
                 preset === 'YTD' ? 'Year to Date' :
                 preset === 'All' ? 'All Time' : 'Custom'}
              </button>
            ))}

            {filters.datePreset === 'Custom' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginLeft: '6px' }}>
                <input
                  type="date"
                  className="form-input"
                  style={{ padding: '4px 8px', height: '30px', fontSize: '0.75rem' }}
                  value={filters.startDate}
                  onChange={(e) => onFilterChange('startDate', e.target.value)}
                />
                <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>to</span>
                <input
                  type="date"
                  className="form-input"
                  style={{ padding: '4px 8px', height: '30px', fontSize: '0.75rem' }}
                  value={filters.endDate}
                  onChange={(e) => onFilterChange('endDate', e.target.value)}
                />
              </div>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
              Showing <strong style={{ color: 'var(--text-primary)' }}>{totalMatching}</strong> live orders
            </span>

            {(filters.search || filters.simType !== 'All' || filters.destination !== 'All' || filters.agent !== 'All' || filters.datePreset !== 'All') && (
              <button
                onClick={onResetFilters}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--accent-rose)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <X size={13} /> Reset Filters
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
