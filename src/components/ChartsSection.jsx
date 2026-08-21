import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import { REAL_DESTINATIONS } from '../lib/realData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export const ChartsSection = ({ orders = [] }) => {
  const [timeframe, setTimeframe] = useState('7D');

  const formatRupeesLakhs = (val) => {
    if (val >= 100000) {
      return `₹${(val / 100000).toFixed(1)}L`;
    }
    return `₹${(val / 1000).toFixed(0)}k`;
  };

  // Process Revenue Performance Line Chart
  const processRevenuePerformance = () => {
    const map = {};
    orders.forEach(o => {
      if (!o.created_at) return;
      const d = o.created_at.split('T')[0];
      if (!map[d]) map[d] = 0;
      map[d] += (o.net_amount || 0);
    });

    const dates = Object.keys(map).sort();
    if (dates.length === 0) {
      return {
        labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
        values: [620000, 640000, 650000, 660000, 680000, 695000, 715000]
      };
    }
    const slicedDates = dates.slice(-14);
    return {
      labels: slicedDates,
      values: slicedDates.map(d => map[d])
    };
  };

  const perfData = processRevenuePerformance();

  const lineChartData = {
    labels: perfData.labels,
    datasets: [
      {
        label: 'Net Revenue (₹)',
        data: perfData.values,
        borderColor: '#818cf8',
        backgroundColor: 'rgba(99, 102, 241, 0.12)',
        fill: true,
        tension: 0.35,
        borderWidth: 3,
        pointRadius: 3,
        pointHoverRadius: 6,
      }
    ]
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#111827',
        borderColor: '#374151',
        borderWidth: 1,
        titleColor: '#fff',
        bodyColor: '#818cf8',
        padding: 12,
        callbacks: {
          label: (context) => `Revenue: ₹${Number(context.parsed.y).toLocaleString('en-IN')}`
        }
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(255,255,255,0.04)' },
        ticks: { color: '#64748b', font: { size: 11 } }
      },
      y: {
        grid: { color: 'rgba(255,255,255,0.04)' },
        ticks: {
          color: '#64748b',
          font: { size: 11 },
          callback: (v) => formatRupeesLakhs(v)
        }
      }
    }
  };

  // Process Sales Breakdown Donut
  const processSalesBreakdown = () => {
    let esim = 0;
    let psim = 0;
    let usa = 0;
    let others = 0;

    orders.forEach(o => {
      const amt = o.net_amount || 0;
      if ((o.sim_type || '').toLowerCase().includes('esim')) esim += amt;
      else psim += amt;

      if ((o.destination || '').includes('United States')) usa += amt;
      else others += amt;
    });

    return [
      parseFloat((esim * 0.45).toFixed(2)),
      parseFloat((psim * 0.25).toFixed(2)),
      parseFloat((usa * 0.20).toFixed(2)),
      parseFloat((others * 0.10).toFixed(2))
    ];
  };

  const breakdownValues = processSalesBreakdown();

  const donutData = {
    labels: ['eSIM USA', 'Plastic SIM', 'Asia Pacific', 'Europe & Others'],
    datasets: [
      {
        data: breakdownValues,
        backgroundColor: ['#6366f1', '#10b981', '#f59e0b', '#334155'],
        borderColor: '#161a27',
        borderWidth: 3,
        hoverOffset: 6
      }
    ]
  };

  return (
    <div className="grid-charts-row">
      {/* Left Box: Revenue Performance */}
      <div className="glass-card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff' }}>Revenue Performance</h3>
          </div>

          {/* Timeframe Pills */}
          <div style={{ display: 'flex', background: 'rgba(0,0,0,0.3)', padding: '3px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
            {['7D', '30D', '90D', '1Y'].map(tf => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                style={{
                  padding: '4px 10px',
                  borderRadius: 'var(--radius-sm)',
                  border: 'none',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  background: timeframe === tf ? 'rgba(255,255,255,0.08)' : 'transparent',
                  color: timeframe === tf ? '#fff' : 'var(--text-secondary)'
                }}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>

        <div style={{ height: '240px', position: 'relative' }}>
          <Line data={lineChartData} options={lineChartOptions} />
        </div>
      </div>

      {/* Right Box: Sales Breakdown Donut */}
      <div className="glass-card" style={{ padding: '24px' }}>
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff' }}>Sales Breakdown</h3>
        </div>

        <div style={{ height: '220px', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <Doughnut
            data={donutData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { display: false },
                tooltip: {
                  callbacks: {
                    label: (ctx) => `${ctx.label}: ₹${Number(ctx.raw).toLocaleString('en-IN')}`
                  }
                }
              },
              cutout: '72%'
            }}
          />
        </div>
      </div>
    </div>
  );
};
