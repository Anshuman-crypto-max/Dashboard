import React, { useState } from 'react';
import { Users, Award, TrendingUp, ShoppingBag, ArrowUpDown } from 'lucide-react';
import { REAL_USERS } from '../lib/realData';

export const AgentsTable = ({ orders }) => {
  const [sortField, setSortField] = useState('netRevenue');
  const [sortDirection, setSortDirection] = useState('desc');

  const formatRupees = (val) => {
    return '₹' + (val || 0).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  // Map staff agents from REAL_USERS
  const agentMetrics = {};

  (REAL_USERS || []).filter(u => u.user_role === '2').forEach(u => {
    const nameStr = u.name.trim ? u.name.trim() : u.name;
    agentMetrics[nameStr] = {
      agentId: u.user_id,
      agentName: nameStr,
      mobile: u.mobile,
      ordersCount: 0,
      grossRevenue: 0,
      netRevenue: 0,
      discountsCount: 0,
      esimCount: 0,
      psimCount: 0,
    };
  });

  // Aggregate orders by sales agent
  orders.forEach(o => {
    const agent = o.created_by || 'Direct Online';
    if (!agentMetrics[agent]) {
      agentMetrics[agent] = {
        agentId: o.agent_id || '1000',
        agentName: agent,
        mobile: 'N/A',
        ordersCount: 0,
        grossRevenue: 0,
        netRevenue: 0,
        discountsCount: 0,
        esimCount: 0,
        psimCount: 0,
      };
    }
    agentMetrics[agent].ordersCount += 1;
    agentMetrics[agent].grossRevenue += (o.gross_amount || 0);
    agentMetrics[agent].netRevenue += (o.net_amount || 0);
    if ((o.discount_amount || 0) > 0) agentMetrics[agent].discountsCount += 1;

    if ((o.sim_type || '').toLowerCase().includes('esim')) {
      agentMetrics[agent].esimCount += 1;
    } else {
      agentMetrics[agent].psimCount += 1;
    }
  });

  const agentsList = Object.values(agentMetrics);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const sortedAgents = [...agentsList].sort((a, b) => {
    let aVal = a[sortField];
    let bVal = b[sortField];
    if (typeof aVal === 'string') {
      return sortDirection === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    }
    return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
  });

  const totalTeamRevenue = sortedAgents.reduce((acc, curr) => acc + curr.netRevenue, 0);

  return (
    <div className="glass-card" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Users size={22} style={{ color: 'var(--accent-emerald)' }} />
          <div>
            <h2 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Sales Representative Leaderboard</h2>
            <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
              Individual agent performance tracked via order creation (`created_by`)
            </span>
          </div>
        </div>

        <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.25)', padding: '8px 16px', borderRadius: 'var(--radius-md)', textAlign: 'right' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block' }}>Total Team Net Revenue</span>
          <strong style={{ fontSize: '1.125rem', color: 'var(--accent-emerald)' }}>
            {formatRupees(totalTeamRevenue)}
          </strong>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th onClick={() => handleSort('agentName')} style={{ cursor: 'pointer' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  Sales Representative <ArrowUpDown size={13} />
                </div>
              </th>
              <th onClick={() => handleSort('ordersCount')} style={{ cursor: 'pointer', textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
                  Orders Managed <ArrowUpDown size={13} />
                </div>
              </th>
              <th style={{ textAlign: 'center' }}>eSIM vs pSIM</th>
              <th onClick={() => handleSort('grossRevenue')} style={{ cursor: 'pointer', textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
                  Gross Sales (₹) <ArrowUpDown size={13} />
                </div>
              </th>
              <th onClick={() => handleSort('netRevenue')} style={{ cursor: 'pointer', textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
                  Net Contribution (₹) <ArrowUpDown size={13} />
                </div>
              </th>
              <th style={{ textAlign: 'right' }}>AOV (₹)</th>
            </tr>
          </thead>
          <tbody>
            {sortedAgents.map((agent, idx) => {
              const aov = agent.ordersCount > 0 ? agent.netRevenue / agent.ordersCount : 0;
              const isTop3 = idx < 3;

              return (
                <tr key={agent.agentName}>
                  <td style={{ fontWeight: 700, textAlign: 'center', width: '60px' }}>
                    {idx === 0 ? <span style={{ color: '#fbbf24' }}>🥇 #1</span> :
                     idx === 1 ? <span style={{ color: '#94a3b8' }}>🥈 #2</span> :
                     idx === 2 ? <span style={{ color: '#b45309' }}>🥉 #3</span> :
                     <span style={{ color: 'var(--text-muted)' }}>#{idx + 1}</span>}
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div
                        style={{
                          width: '34px',
                          height: '34px',
                          borderRadius: '50%',
                          background: isTop3 ? 'linear-gradient(135deg, var(--accent-emerald), var(--accent-cyan))' : 'rgba(255,255,255,0.08)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 700,
                          color: '#fff',
                          fontSize: '0.875rem'
                        }}
                      >
                        {agent.agentName.charAt(0)}
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{agent.agentName}</span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Staff ID: #{agent.agentId}</span>
                      </div>
                    </div>
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 600 }}>{agent.ordersCount}</td>
                  <td style={{ textAlign: 'center' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>{agent.esimCount} e</span>
                    {' / '}
                    <span style={{ fontSize: '0.75rem', color: 'var(--accent-purple)', fontWeight: 600 }}>{agent.psimCount} p</span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    {formatRupees(agent.grossRevenue)}
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--accent-emerald)' }}>
                    {formatRupees(agent.netRevenue)}
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 500, color: 'var(--text-secondary)' }}>
                    {formatRupees(aov)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
