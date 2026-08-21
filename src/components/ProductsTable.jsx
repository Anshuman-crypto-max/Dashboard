import React, { useState } from 'react';
import { Package, Smartphone, ArrowUpDown, ChevronLeft, ChevronRight, Tag } from 'lucide-react';
import { REAL_PRODUCTS } from '../lib/realData';

export const ProductsTable = ({ orders }) => {
  const [sortField, setSortField] = useState('netRevenue');
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 12;

  const formatRupees = (val) => {
    return '₹' + (val || 0).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  // Aggregate sales per product
  const productMetrics = {};

  orders.forEach(order => {
    const pid = order.product_id || 'Unknown';
    if (!productMetrics[pid]) {
      productMetrics[pid] = {
        id: pid,
        name: order.product_name || `Plan #${pid}`,
        sim_type: order.sim_type || 'eSIM',
        data_tier: order.data_tier || '1GB',
        destination: order.destination || 'Global',
        flag: order.flag,
        unitsSold: 0,
        grossRevenue: 0,
        netRevenue: 0,
        discountsGiven: 0
      };
    }
    productMetrics[pid].unitsSold += 1;
    productMetrics[pid].grossRevenue += (order.gross_amount || 0);
    productMetrics[pid].netRevenue += (order.net_amount || 0);
    productMetrics[pid].discountsGiven += (order.discount_amount || 0);
  });

  const productsList = Object.values(productMetrics);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const sortedProducts = [...productsList].sort((a, b) => {
    let aVal = a[sortField];
    let bVal = b[sortField];
    if (typeof aVal === 'string') {
      return sortDirection === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    }
    return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
  });

  const totalPages = Math.ceil(sortedProducts.length / pageSize) || 1;
  const paginatedProducts = sortedProducts.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="glass-card" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Package size={22} style={{ color: 'var(--accent-cyan)' }} />
          <div>
            <h2 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Product Plans Performance (₹ INR)</h2>
            <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
              Top selling data packages ranked by sales volume &amp; net revenue
            </span>
          </div>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('name')} style={{ cursor: 'pointer' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  Plan Name <ArrowUpDown size={13} />
                </div>
              </th>
              <th>Format</th>
              <th>Destination</th>
              <th onClick={() => handleSort('unitsSold')} style={{ cursor: 'pointer', textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
                  Units Sold <ArrowUpDown size={13} />
                </div>
              </th>
              <th onClick={() => handleSort('grossRevenue')} style={{ cursor: 'pointer', textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
                  Gross Sales (₹) <ArrowUpDown size={13} />
                </div>
              </th>
              <th onClick={() => handleSort('discountsGiven')} style={{ cursor: 'pointer', textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
                  Discounts (₹) <ArrowUpDown size={13} />
                </div>
              </th>
              <th onClick={() => handleSort('netRevenue')} style={{ cursor: 'pointer', textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
                  Net Revenue (₹) <ArrowUpDown size={13} />
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedProducts.map(p => (
              <tr key={p.id}>
                <td>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{p.name}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ID: #{p.id}</span>
                  </div>
                </td>
                <td>
                  <span className={`badge ${p.sim_type === 'eSIM' ? 'badge-esim' : 'badge-psim'}`}>
                    <Smartphone size={12} style={{ marginRight: '4px' }} />
                    {p.sim_type}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {p.flag && <img src={p.flag} alt={p.destination} className="country-flag" />}
                    <span>{p.destination}</span>
                  </div>
                </td>
                <td style={{ textAlign: 'right', fontWeight: 600 }}>{p.unitsSold}</td>
                <td style={{ textAlign: 'right' }}>{formatRupees(p.grossRevenue)}</td>
                <td style={{ textAlign: 'right', color: 'var(--accent-rose)' }}>
                  {formatRupees(p.discountsGiven)}
                </td>
                <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--accent-cyan)' }}>
                  {formatRupees(p.netRevenue)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
        <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
          Page {currentPage} of {totalPages} ({sortedProducts.length} total plans)
        </span>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            className="btn btn-secondary"
            style={{ padding: '6px 12px', fontSize: '0.8125rem' }}
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => prev - 1)}
          >
            <ChevronLeft size={16} /> Prev
          </button>
          <button
            className="btn btn-secondary"
            style={{ padding: '6px 12px', fontSize: '0.8125rem' }}
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => prev + 1)}
          >
            Next <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
