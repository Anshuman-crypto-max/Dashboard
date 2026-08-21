import React, { useState } from 'react';
import { Users, ShoppingBag, ArrowUpDown, ChevronLeft, ChevronRight, Mail } from 'lucide-react';

export const CustomerDirectory = ({ orders }) => {
  const [sortField, setSortField] = useState('totalSpent');
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 12;

  const formatRupees = (val) => {
    return '₹' + (val || 0).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  // Group orders by customer
  const customerMap = {};

  orders.forEach(o => {
    const email = o.customer_email || 'guest@voyx.io';
    if (!customerMap[email]) {
      customerMap[email] = {
        name: o.customer_name || 'Customer',
        email: email,
        ordersCount: 0,
        totalSpent: 0,
        lastOrderDate: o.created_at,
        preferredDestination: o.destination,
        simFormats: new Set()
      };
    }

    customerMap[email].ordersCount += 1;
    customerMap[email].totalSpent += (o.net_amount || 0);
    if (o.sim_type) customerMap[email].simFormats.add(o.sim_type);

    if (new Date(o.created_at) > new Date(customerMap[email].lastOrderDate)) {
      customerMap[email].lastOrderDate = o.created_at;
      customerMap[email].preferredDestination = o.destination;
    }
  });

  const customerList = Object.values(customerMap);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const sortedCustomers = [...customerList].sort((a, b) => {
    let aVal = a[sortField];
    let bVal = b[sortField];
    if (typeof aVal === 'string') {
      return sortDirection === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    }
    return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
  });

  const totalPages = Math.ceil(sortedCustomers.length / pageSize) || 1;
  const paginatedCustomers = sortedCustomers.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const formatDate = (isoStr) => {
    if (!isoStr) return 'N/A';
    const d = new Date(isoStr);
    return isNaN(d.getTime()) ? isoStr : d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="glass-card" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Users size={22} style={{ color: 'var(--accent-cyan)' }} />
          <div>
            <h2 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Active Customer Directory</h2>
            <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
              Aggregated customer profile accounts and total net purchase volume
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
                  Customer Profile <ArrowUpDown size={13} />
                </div>
              </th>
              <th onClick={() => handleSort('ordersCount')} style={{ cursor: 'pointer', textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
                  Total Orders <ArrowUpDown size={13} />
                </div>
              </th>
              <th>Formats Used</th>
              <th>Recent Destination</th>
              <th>Last Purchase Date</th>
              <th onClick={() => handleSort('totalSpent')} style={{ cursor: 'pointer', textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
                  Lifetime Value (₹) <ArrowUpDown size={13} />
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedCustomers.map(c => (
              <tr key={c.email}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        background: 'rgba(6, 182, 212, 0.15)',
                        border: '1px solid rgba(6, 182, 212, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        color: 'var(--accent-cyan)',
                        fontSize: '0.8125rem'
                      }}
                    >
                      {c.name.charAt(0)}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{c.name}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Mail size={11} /> {c.email}
                      </span>
                    </div>
                  </div>
                </td>
                <td style={{ textAlign: 'right', fontWeight: 600 }}>{c.ordersCount}</td>
                <td>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {Array.from(c.simFormats).map(f => (
                      <span key={f} className={`badge ${f === 'eSIM' ? 'badge-esim' : 'badge-psim'}`} style={{ fontSize: '0.7rem' }}>
                        {f}
                      </span>
                    ))}
                  </div>
                </td>
                <td>{c.preferredDestination}</td>
                <td style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>{formatDate(c.lastOrderDate)}</td>
                <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--accent-emerald)' }}>
                  {formatRupees(c.totalSpent)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
        <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
          Page {currentPage} of {totalPages} ({sortedCustomers.length} total customers)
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
