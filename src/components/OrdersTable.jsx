import React, { useState } from 'react';
import { Search, ChevronLeft, ChevronRight, Eye, ArrowUpDown, Smartphone, ShieldCheck, Tag } from 'lucide-react';

export const OrdersTable = ({ orders }) => {
  const [sortField, setSortField] = useState('created_at');
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const pageSize = 10;

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const formatRupees = (val) => {
    return '₹' + (val || 0).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const sortedOrders = [...orders].sort((a, b) => {
    let aVal = a[sortField];
    let bVal = b[sortField];

    if (sortField === 'created_at') {
      aVal = new Date(a.created_at).getTime();
      bVal = new Date(b.created_at).getTime();
    }

    if (typeof aVal === 'string') {
      return sortDirection === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    }
    return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
  });

  const totalPages = Math.ceil(sortedOrders.length / pageSize) || 1;
  const paginatedOrders = sortedOrders.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const formatDate = (isoStr) => {
    if (!isoStr) return 'N/A';
    const d = new Date(isoStr);
    if (isNaN(d.getTime())) return isoStr;
    return d.toLocaleString('en-IN', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="glass-card" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Sales Orders Directory</h2>
          <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
            Showing {sortedOrders.length} order transactions matching active filters
          </span>
        </div>
      </div>

      {/* Orders Table */}
      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('id')} style={{ cursor: 'pointer' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  Order ID <ArrowUpDown size={13} />
                </div>
              </th>
              <th onClick={() => handleSort('created_at')} style={{ cursor: 'pointer' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  Date &amp; Time <ArrowUpDown size={13} />
                </div>
              </th>
              <th onClick={() => handleSort('customer_name')} style={{ cursor: 'pointer' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  Customer <ArrowUpDown size={13} />
                </div>
              </th>
              <th>Format</th>
              <th>Destination</th>
              <th>Plan Name</th>
              <th onClick={() => handleSort('created_by')} style={{ cursor: 'pointer' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  Agent <ArrowUpDown size={13} />
                </div>
              </th>
              <th onClick={() => handleSort('gross_amount')} style={{ cursor: 'pointer', textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
                  Gross <ArrowUpDown size={13} />
                </div>
              </th>
              <th onClick={() => handleSort('discount_amount')} style={{ cursor: 'pointer', textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
                  Discount <ArrowUpDown size={13} />
                </div>
              </th>
              <th onClick={() => handleSort('net_amount')} style={{ cursor: 'pointer', textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
                  Net (₹) <ArrowUpDown size={13} />
                </div>
              </th>
              <th style={{ textAlign: 'center' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {paginatedOrders.length === 0 ? (
              <tr>
                <td colSpan="11" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                  No order records match your current search and filter criteria.
                </td>
              </tr>
            ) : (
              paginatedOrders.map((order) => (
                <tr key={order.id}>
                  <td>
                    <span style={{ fontWeight: 600, color: 'var(--accent-cyan)' }}>{order.id}</span>
                  </td>
                  <td style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                    {formatDate(order.created_at)}
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontWeight: 500 }}>{order.customer_name}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{order.customer_email}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${order.sim_type === 'eSIM' ? 'badge-esim' : 'badge-psim'}`}>
                      <Smartphone size={12} style={{ marginRight: '4px' }} />
                      {order.sim_type}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {order.flag && <img src={order.flag} alt={order.destination} className="country-flag" />}
                      <span>{order.destination}</span>
                    </div>
                  </td>
                  <td style={{ maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={order.product_name}>
                    {order.product_name}
                  </td>
                  <td>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>{order.created_by}</span>
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 500 }}>
                    {formatRupees(order.gross_amount)}
                  </td>
                  <td style={{ textAlign: 'right', color: 'var(--accent-rose)', fontWeight: 500 }}>
                    {order.discount_amount > 0 ? `-${formatRupees(order.discount_amount)}` : '₹0.00'}
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--accent-cyan)' }}>
                    {formatRupees(order.net_amount)}
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <button
                      className="btn btn-secondary"
                      style={{ padding: '4px 8px', fontSize: '0.75rem' }}
                      onClick={() => setSelectedOrder(order)}
                    >
                      <Eye size={13} /> Detail
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
          Page <strong style={{ color: 'var(--text-primary)' }}>{currentPage}</strong> of {totalPages} ({sortedOrders.length} total orders)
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

      {/* Receipt Detail Modal */}
      {selectedOrder && (
        <div className="modal-backdrop" onClick={() => setSelectedOrder(null)}>
          <div className="glass-card modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '520px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <ShieldCheck size={22} style={{ color: 'var(--accent-emerald)' }} />
                <div>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Order Receipt #{selectedOrder.id}</h3>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{formatDate(selectedOrder.created_at)}</span>
                </div>
              </div>
              <button onClick={() => setSelectedOrder(null)} className="btn btn-secondary" style={{ padding: '4px 8px' }}>✕</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.875rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Customer Name</span>
                <strong>{selectedOrder.customer_name}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Customer Email</span>
                <span>{selectedOrder.customer_email}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Sales Representative</span>
                <span>{selectedOrder.created_by}</span>
              </div>
              
              <hr style={{ borderColor: 'var(--border-color)', margin: '8px 0' }} />

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Package Plan</span>
                <strong style={{ color: 'var(--accent-cyan)' }}>{selectedOrder.product_name}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>SIM Format</span>
                <span className={`badge ${selectedOrder.sim_type === 'eSIM' ? 'badge-esim' : 'badge-psim'}`}>{selectedOrder.sim_type}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Data Tier</span>
                <span>{selectedOrder.data_tier}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Destination</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  {selectedOrder.flag && <img src={selectedOrder.flag} alt="" className="country-flag" />}
                  <span>{selectedOrder.destination}</span>
                </div>
              </div>

              <hr style={{ borderColor: 'var(--border-color)', margin: '8px 0' }} />

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Gross Price</span>
                <span>{formatRupees(selectedOrder.gross_amount)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--accent-rose)' }}>
                <span>Discount Applied</span>
                <span>-{formatRupees(selectedOrder.discount_amount)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.125rem', paddingTop: '8px', borderTop: '1px dashed var(--border-color)' }}>
                <strong>Net Paid Amount</strong>
                <strong style={{ color: 'var(--accent-emerald)' }}>{formatRupees(selectedOrder.net_amount)}</strong>
              </div>
            </div>

            <div style={{ marginTop: '24px', textAlign: 'right' }}>
              <button className="btn btn-primary" onClick={() => setSelectedOrder(null)}>Close Receipt</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
