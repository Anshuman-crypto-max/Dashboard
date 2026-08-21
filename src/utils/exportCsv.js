// Utility to export orders data to CSV file

export const exportOrdersToCsv = (orders, filename = 'esim_sales_report.csv') => {
  if (!orders || orders.length === 0) {
    alert('No order data available to export.');
    return;
  }

  const headers = [
    'Order ID',
    'Order Number',
    'Date',
    'Customer Name',
    'Customer Email',
    'Product Name',
    'SIM Type',
    'Data Tier',
    'Destination',
    'Quantity',
    'Unit Price ($)',
    'Gross Amount ($)',
    'Discount Amount ($)',
    'Net Amount ($)',
    'Status',
    'Agent / Creator',
    'Payment Method'
  ];

  const rows = orders.map(o => [
    `"${o.id || ''}"`,
    `"${o.order_number || ''}"`,
    `"${o.created_at ? new Date(o.created_at).toLocaleString() : ''}"`,
    `"${(o.customer_name || '').replace(/"/g, '""')}"`,
    `"${(o.customer_email || '').replace(/"/g, '""')}"`,
    `"${(o.product_name || '').replace(/"/g, '""')}"`,
    `"${o.sim_type || ''}"`,
    `"${o.data_tier || ''}"`,
    `"${o.destination || ''}"`,
    o.quantity || 1,
    (o.unit_price || 0).toFixed(2),
    (o.gross_amount || 0).toFixed(2),
    (o.discount_amount || 0).toFixed(2),
    (o.net_amount || 0).toFixed(2),
    `"${o.status || ''}"`,
    `"${(o.created_by || '').replace(/"/g, '""')}"`,
    `"${o.payment_method || ''}"`
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(r => r.join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
