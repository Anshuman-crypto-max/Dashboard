import React from 'react';
import {
  LayoutDashboard,
  BarChart2,
  ShoppingCart,
  Users,
  Globe,
  Package,
  Zap,
  TrendingUp,
  Activity,
  Radio
} from 'lucide-react';

export const Sidebar = ({ activeTab, onTabChange }) => {
  const mainNav = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'analytics', label: 'Analytics', icon: BarChart2 },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'destinations', label: 'Destinations', icon: Globe },
    { id: 'products', label: 'Products', icon: Package },
  ];

  const intelligenceNav = [
    { id: 'insights', label: 'Insights', icon: Zap },
    { id: 'forecast', label: 'Forecast', icon: TrendingUp },
    { id: 'agents', label: 'Performance', icon: Activity },
  ];

  return (
    <aside className="sidebar">
      <div>
        {/* Logo Header */}
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <Radio size={20} />
          </div>
          <div>
            <div className="sidebar-logo-title">VoyxPulse</div>
            <div className="sidebar-logo-tag">CONNECTIVITY BI</div>
          </div>
        </div>

        {/* Main Navigation */}
        <nav>
          {mainNav.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
                onClick={() => onTabChange(item.id)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Intelligence Section */}
        <div className="sidebar-section-label">INTELLIGENCE</div>
        <nav>
          {intelligenceNav.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
                onClick={() => onTabChange(item.id)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Systems Operational Status */}
      <div className="sidebar-status">
        <div className="live-dot" />
        <span>Systems operational</span>
      </div>
    </aside>
  );
};
