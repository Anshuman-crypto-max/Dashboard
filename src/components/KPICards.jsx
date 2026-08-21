import React from 'react';

export const KPICards = ({ metrics }) => {
  const formatRupees = (val) => {
    return '₹' + (val || 0).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const cards = [
    {
      title: 'Orders',
      value: (metrics.totalOrders || 0).toLocaleString('en-IN'),
      change: '+6.2%',
    },
    {
      title: 'Customers',
      value: (metrics.activeCustomers || 0).toLocaleString('en-IN'),
      change: '+14.6%',
    },
    {
      title: 'AOV',
      value: formatRupees(metrics.aov),
      change: '+4.8%',
    },
    {
      title: 'Conversion',
      value: '8.72%',
      change: '+2.4%',
    },
  ];

  return (
    <div className="grid-kpi-row">
      {cards.map((card, idx) => (
        <div key={idx} className="kpi-mini-card">
          <div className="kpi-mini-header">
            <span className="kpi-mini-title">{card.title}</span>
            <span className="kpi-mini-tag">{card.change}</span>
          </div>
          <div className="kpi-mini-val">{card.value}</div>
        </div>
      ))}
    </div>
  );
};
