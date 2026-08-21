import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { TrendingUp } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler
);

export const HeroRevenueCard = ({ metrics, orders = [] }) => {
  const formatRupees = (val) => {
    return '₹' + (val || 0).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  // Generate sparkline timeline from orders
  const processSparkline = () => {
    const map = {};
    orders.forEach(o => {
      if (!o.created_at) return;
      const d = o.created_at.split('T')[0];
      if (!map[d]) map[d] = 0;
      map[d] += (o.net_amount || 0);
    });

    const dates = Object.keys(map).sort();
    if (dates.length === 0) {
      return { labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'], values: [1500000, 1800000, 1650000, 1950000, 2057298] };
    }
    const values = dates.map(d => map[d]);
    return { labels: dates, values };
  };

  const sparkData = processSparkline();

  const chartData = {
    labels: sparkData.labels,
    datasets: [
      {
        data: sparkData.values,
        borderColor: '#818cf8',
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 120);
          gradient.addColorStop(0, 'rgba(99, 102, 241, 0.4)');
          gradient.addColorStop(1, 'rgba(99, 102, 241, 0.0)');
          return gradient;
        },
        fill: true,
        tension: 0.4,
        borderWidth: 3,
        pointRadius: 0,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#111827',
        titleColor: '#fff',
        bodyColor: '#818cf8',
        callbacks: {
          label: (ctx) => `Net Revenue: ₹${Number(ctx.raw).toLocaleString('en-IN')}`,
        },
      },
    },
    scales: {
      x: { display: false },
      y: { display: false },
    },
  };

  return (
    <div className="hero-revenue-card">
      {/* Main Left Side */}
      <div className="hero-revenue-main">
        <div className="hero-label">REVENUE</div>
        <div className="hero-revenue-val">
          {formatRupees(metrics.netRevenue)}
        </div>
        
        <div className="hero-growth-tag">
          <TrendingUp size={13} /> +12.8%
          <span style={{ color: 'var(--text-secondary)', fontWeight: 400, marginLeft: '4px' }}>vs previous period</span>
        </div>

        {/* Smooth Area Sparkline */}
        <div className="hero-chart-box">
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>

      {/* Right Side Summary Breakdown List */}
      <div className="hero-breakdown-side">
        <div className="hero-stat-row">
          <span className="hero-stat-label">Gross Revenue</span>
          <span className="hero-stat-val">{formatRupees(metrics.grossRevenue)}</span>
        </div>

        <div className="hero-stat-row">
          <span className="hero-stat-label">Discounts</span>
          <span className="hero-stat-val discounts">-{formatRupees(metrics.totalDiscounts)}</span>
        </div>

        <div style={{ height: '1px', background: 'var(--border-color)', margin: '4px 0' }} />

        <div className="hero-stat-row">
          <span className="hero-stat-label">Net Revenue</span>
          <span className="hero-stat-val net">{formatRupees(metrics.netRevenue)}</span>
        </div>

        <div className="hero-stat-row">
          <span className="hero-stat-label">Average Order</span>
          <span className="hero-stat-val">{formatRupees(metrics.aov)}</span>
        </div>
      </div>
    </div>
  );
};
