import React, { useState, useEffect, useMemo } from 'react';
import { getOrders, getConnectionState, subscribeToRealtimeOrders, REAL_DESTINATIONS, REAL_PRODUCTS, REAL_USERS } from './lib/supabase';
import { exportOrdersToCsv } from './utils/exportCsv';
import { Sidebar } from './components/Sidebar';
import { HeaderBar } from './components/HeaderBar';
import { HeroRevenueCard } from './components/HeroRevenueCard';
import { KPICards } from './components/KPICards';
import { ChartsSection } from './components/ChartsSection';
import { FilterBar } from './components/FilterBar';
import { OrdersTable } from './components/OrdersTable';
import { ProductsTable } from './components/ProductsTable';
import { AgentsTable } from './components/AgentsTable';
import { CustomerDirectory } from './components/CustomerDirectory';
import { NewOrderModal } from './components/NewOrderModal';
import { ConnectionModal } from './components/ConnectionModal';
import { RealtimeToast } from './components/RealtimeToast';

export default function App() {
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [connState, setConnState] = useState(getConnectionState());
  const [activeToast, setActiveToast] = useState(null);

  const [isConnModalOpen, setIsConnModalOpen] = useState(false);
  const [isNewOrderModalOpen, setIsNewOrderModalOpen] = useState(false);

  // Filter state
  const [filters, setFilters] = useState({
    search: '',
    simType: 'All',
    destination: 'All',
    agent: 'All',
    datePreset: 'All',
    selectedDate: '2026-05-25',
    startDate: '',
    endDate: ''
  });

  const loadData = async (silent = false) => {
    if (!silent) setIsRefreshing(true);
    const result = await getOrders();
    setOrders(result.data || []);
    setConnState(getConnectionState());
    if (!silent) setIsRefreshing(false);
  };

  useEffect(() => {
    loadData();

    // Realtime WebSockets Listener
    const channel = subscribeToRealtimeOrders((event) => {
      if (event.order) {
        setOrders(prev => {
          const exists = prev.some(o => o.id === event.order.id);
          if (exists) return prev;
          return [event.order, ...prev];
        });
        setActiveToast(event.order);
        setTimeout(() => setActiveToast(null), 5000);
      }
    });

    // Background Auto-Sync Interval (15 seconds)
    const autoSyncTimer = setInterval(() => {
      loadData(true);
    }, 15000);

    return () => {
      if (channel) channel.unsubscribe();
      clearInterval(autoSyncTimer);
    };
  }, []);

  const handleFilterChange = (key, val) => {
    setFilters(prev => ({ ...prev, [key]: val }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      simType: 'All',
      destination: 'All',
      agent: 'All',
      datePreset: 'All',
      selectedDate: '2026-05-25',
      startDate: '',
      endDate: ''
    });
  };

  // Simulate Live Order Creation Event
  const handleSimulateOrder = () => {
    const randomOrderNum = Math.floor(3832 + Math.random() * 5000);
    const randomProduct = REAL_PRODUCTS[Math.floor(Math.random() * REAL_PRODUCTS.length)] || REAL_PRODUCTS[0];
    const randomDest = REAL_DESTINATIONS[Math.floor(Math.random() * REAL_DESTINATIONS.length)] || REAL_DESTINATIONS[0];
    const staffAgents = REAL_USERS.filter(u => u.user_role === '2');
    const randomAgent = staffAgents[Math.floor(Math.random() * staffAgents.length)] || staffAgents[0];

    const gross = parseFloat(randomProduct.amount || 507.63);
    const disc = Math.random() > 0.7 ? 50 : 0;
    const net = Math.max(0, gross - disc);

    const simulatedOrder = {
      id: `ORD-${randomOrderNum}`,
      order_number: `ESIM-${randomOrderNum}`,
      created_at: new Date().toISOString(),
      customer_name: `Customer #${Math.floor(2000 + Math.random() * 800)}`,
      customer_email: `customer.${randomOrderNum}@voyx.io`,
      product_id: randomProduct.prod_id || '1001',
      product_name: randomProduct.productName || 'Thailand - 5 GB for 7 Days',
      sim_type: Math.random() > 0.2 ? 'eSIM' : 'Plastic SIM',
      data_tier: randomProduct.fupLimit ? `${randomProduct.fupLimit}GB` : '5GB',
      destination: randomDest.destination_name || 'United States of America',
      destination_code: randomDest.destination_id || 'USA',
      flag: randomDest.flag_path || 'https://flagcdn.com/w320/us.png',
      quantity: 1,
      unit_price: gross,
      gross_amount: gross,
      discount_amount: disc,
      net_amount: net,
      status: 'Completed',
      created_by: randomAgent ? randomAgent.name : 'Sanika',
      agent_id: randomAgent ? randomAgent.user_id : '1002',
      payment_method: 'Online Payment'
    };

    setOrders(prev => [simulatedOrder, ...prev]);
    setActiveToast(simulatedOrder);
    setTimeout(() => setActiveToast(null), 5000);
  };

  // Filter orders based on active controls
  const filteredOrders = useMemo(() => {
    return orders.filter(o => {
      if (filters.search) {
        const q = filters.search.toLowerCase();
        const matchId = (o.id || '').toLowerCase().includes(q);
        const matchCustomer = (o.customer_name || '').toLowerCase().includes(q);
        const matchEmail = (o.customer_email || '').toLowerCase().includes(q);
        const matchProduct = (o.product_name || '').toLowerCase().includes(q);
        const matchDest = (o.destination || '').toLowerCase().includes(q);
        if (!matchId && !matchCustomer && !matchEmail && !matchProduct && !matchDest) return false;
      }

      if (filters.simType !== 'All') {
        if (filters.simType === 'eSIM' && !o.sim_type?.toLowerCase().includes('esim')) return false;
        if (filters.simType === 'Plastic SIM' && o.sim_type?.toLowerCase().includes('esim')) return false;
      }

      if (filters.destination !== 'All' && o.destination !== filters.destination) return false;
      if (filters.agent !== 'All' && o.created_by !== filters.agent) return false;

      // Date Filtering Logic
      if (filters.datePreset !== 'All') {
        const orderDate = new Date(o.created_at);
        const now = new Date();

        if (filters.datePreset === 'Single' && filters.selectedDate) {
          const orderDateStr = orderDate.toISOString().split('T')[0];
          if (orderDateStr !== filters.selectedDate) return false;
        } else if (filters.datePreset === '7D') {
          const past7 = new Date();
          past7.setDate(now.getDate() - 7);
          if (orderDate < past7) return false;
        } else if (filters.datePreset === '30D') {
          const past30 = new Date();
          past30.setDate(now.getDate() - 30);
          if (orderDate < past30) return false;
        } else if (filters.datePreset === '90D') {
          const past90 = new Date();
          past90.setDate(now.getDate() - 90);
          if (orderDate < past90) return false;
        } else if (filters.datePreset === 'YTD') {
          const startOfYear = new Date(now.getFullYear(), 0, 1);
          if (orderDate < startOfYear) return false;
        }
      }

      return true;
    });
  }, [orders, filters]);

  // Derived Metrics
  const metrics = useMemo(() => {
    let gross = 0;
    let net = 0;
    let discounts = 0;
    const customerEmails = new Set();

    filteredOrders.forEach(o => {
      gross += (o.gross_amount || 0);
      net += (o.net_amount || 0);
      discounts += (o.discount_amount || 0);
      if (o.customer_email) customerEmails.add(o.customer_email);
    });

    const totalOrders = filteredOrders.length;
    const aov = totalOrders > 0 ? net / totalOrders : 0;

    return {
      grossRevenue: gross,
      netRevenue: net,
      totalOrders: totalOrders,
      activeCustomers: customerEmails.size,
      aov: aov,
      totalDiscounts: discounts
    };
  }, [filteredOrders]);

  const handleOrderAdded = (newOrder) => {
    setOrders(prev => [newOrder, ...prev]);
    setActiveToast(newOrder);
    setTimeout(() => setActiveToast(null), 5000);
  };

  const getHeaderTitle = () => {
    switch (activeTab) {
      case 'orders': return 'Sales Orders Directory';
      case 'customers': return 'Customer Directory';
      case 'products': return 'Product Performance';
      case 'agents': return 'Agent Leaderboard';
      case 'destinations': return 'Destinations Analytics';
      case 'analytics': return 'Real-Time Data Analytics';
      case 'insights': return 'Live System Insights';
      case 'forecast': return 'Predictive Revenue Forecast';
      default: return 'Overview';
    }
  };

  return (
    <div className="app-layout">
      {/* Left Sidebar Navigation */}
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content Area */}
      <div className="main-wrapper">
        <HeaderBar
          title={getHeaderTitle()}
          subtitle="Real-time global eSIM & SIM connectivity data analytics"
          connectionState={connState}
          selectedDate={filters.selectedDate}
          onDateChange={(newDate) => {
            handleFilterChange('selectedDate', newDate);
            handleFilterChange('datePreset', 'Single');
          }}
          datePreset={filters.datePreset}
          onPresetChange={(preset) => handleFilterChange('datePreset', preset)}
          onOpenSettings={() => setIsConnModalOpen(true)}
          onRefresh={() => loadData(false)}
          onExportCsv={() => exportOrdersToCsv(filteredOrders)}
          onOpenNewOrderModal={() => setIsNewOrderModalOpen(true)}
          onSimulateOrder={handleSimulateOrder}
          isRefreshing={isRefreshing}
        />

        <div className="page-content">
          {activeTab === 'overview' && (
            <>
              {/* VoyxPulse Hero Revenue Sparkline Card */}
              <HeroRevenueCard metrics={metrics} orders={filteredOrders} />

              {/* Row 2: 4 Mini KPI Cards */}
              <KPICards metrics={metrics} />

              {/* Row 3: Revenue Performance & Sales Breakdown */}
              <ChartsSection orders={filteredOrders} />

              {/* Row 4: Recent Transactions Table */}
              <OrdersTable orders={filteredOrders} />
            </>
          )}

          {activeTab === 'orders' && (
            <>
              <FilterBar
                filters={filters}
                onFilterChange={handleFilterChange}
                onResetFilters={handleResetFilters}
                totalMatching={filteredOrders.length}
              />
              <OrdersTable orders={filteredOrders} />
            </>
          )}

          {activeTab === 'products' && (
            <ProductsTable orders={filteredOrders} />
          )}

          {activeTab === 'customers' && (
            <CustomerDirectory orders={filteredOrders} />
          )}

          {activeTab === 'agents' && (
            <AgentsTable orders={filteredOrders} />
          )}

          {(activeTab === 'destinations' || activeTab === 'analytics' || activeTab === 'insights' || activeTab === 'forecast') && (
            <>
              <HeroRevenueCard metrics={metrics} orders={filteredOrders} />
              <ChartsSection orders={filteredOrders} />
              <OrdersTable orders={filteredOrders} />
            </>
          )}
        </div>
      </div>

      {/* Modals & Real-time Toast Notifications */}
      <ConnectionModal
        isOpen={isConnModalOpen}
        onClose={() => setIsConnModalOpen(false)}
        onSaved={() => loadData(false)}
      />

      <NewOrderModal
        isOpen={isNewOrderModalOpen}
        onClose={() => setIsNewOrderModalOpen(false)}
        onOrderAdded={handleOrderAdded}
      />

      <RealtimeToast
        toast={activeToast}
        onClose={() => setActiveToast(null)}
      />
    </div>
  );
}
