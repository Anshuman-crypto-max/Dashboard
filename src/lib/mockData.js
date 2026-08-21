// Pre-seeded fallback dataset for eSIM & SIM package sales dashboard

export const MOCK_DESTINATIONS = [
  { code: 'us', name: 'United States', flag: 'https://flagcdn.com/w40/us.png' },
  { code: 'jp', name: 'Japan', flag: 'https://flagcdn.com/w40/jp.png' },
  { code: 'fr', name: 'France', flag: 'https://flagcdn.com/w40/fr.png' },
  { code: 'gb', name: 'United Kingdom', flag: 'https://flagcdn.com/w40/gb.png' },
  { code: 'de', name: 'Germany', flag: 'https://flagcdn.com/w40/de.png' },
  { code: 'th', name: 'Thailand', flag: 'https://flagcdn.com/w40/th.png' },
  { code: 'it', name: 'Italy', flag: 'https://flagcdn.com/w40/it.png' },
  { code: 'es', name: 'Spain', flag: 'https://flagcdn.com/w40/es.png' },
  { code: 'ca', name: 'Canada', flag: 'https://flagcdn.com/w40/ca.png' },
  { code: 'au', name: 'Australia', flag: 'https://flagcdn.com/w40/au.png' },
  { code: 'tr', name: 'Turkey', flag: 'https://flagcdn.com/w40/tr.png' },
  { code: 'ae', name: 'United Arab Emirates', flag: 'https://flagcdn.com/w40/ae.png' },
  { code: 'ch', name: 'Switzerland', flag: 'https://flagcdn.com/w40/ch.png' },
  { code: 'kr', name: 'South Korea', flag: 'https://flagcdn.com/w40/kr.png' },
  { code: 'mx', name: 'Mexico', flag: 'https://flagcdn.com/w40/mx.png' },
];

export const MOCK_AGENTS = [
  { id: 'agent_1', name: 'Alex Rivera', email: 'alex@esimpro.io', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80' },
  { id: 'agent_2', name: 'Sophia Chen', email: 'sophia@esimpro.io', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80' },
  { id: 'agent_3', name: 'Marcus Vance', email: 'marcus@esimpro.io', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80' },
  { id: 'agent_4', name: 'Elena Rostova', email: 'elena@esimpro.io', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80' },
  { id: 'agent_5', name: 'Liam Davies', email: 'liam@esimpro.io', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80' },
  { id: 'agent_0', name: 'Direct Web', email: 'checkout@esimpro.io', avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=80' },
];

export const MOCK_PRODUCTS = [
  { id: 'prod_1', name: 'USA Unlimited Pass', tier: 'Unlimited', validity_days: 7, price: 29.99, sim_type: 'eSIM', destination: 'United States', flag: 'https://flagcdn.com/w40/us.png' },
  { id: 'prod_2', name: 'Japan Ultra 10GB', tier: '10GB', validity_days: 15, price: 19.99, sim_type: 'eSIM', destination: 'Japan', flag: 'https://flagcdn.com/w40/jp.png' },
  { id: 'prod_3', name: 'Europe Regional 20GB', tier: '20GB', validity_days: 30, price: 34.99, sim_type: 'eSIM', destination: 'France', flag: 'https://flagcdn.com/w40/fr.png' },
  { id: 'prod_4', name: 'Global Traveler 5GB', tier: '5GB', validity_days: 30, price: 24.99, sim_type: 'Plastic SIM', destination: 'United Kingdom', flag: 'https://flagcdn.com/w40/gb.png' },
  { id: 'prod_5', name: 'Thailand Tourist 3GB', tier: '3GB', validity_days: 8, price: 9.99, sim_type: 'eSIM', destination: 'Thailand', flag: 'https://flagcdn.com/w40/th.png' },
  { id: 'prod_6', name: 'UK & Europe 10GB', tier: '10GB', validity_days: 14, price: 18.50, sim_type: 'Plastic SIM', destination: 'United Kingdom', flag: 'https://flagcdn.com/w40/gb.png' },
  { id: 'prod_7', name: 'USA Starter 1GB', tier: '1GB', validity_days: 7, price: 4.99, sim_type: 'eSIM', destination: 'United States', flag: 'https://flagcdn.com/w40/us.png' },
  { id: 'prod_8', name: 'APAC Roaming 10GB', tier: '10GB', validity_days: 30, price: 28.00, sim_type: 'eSIM', destination: 'South Korea', flag: 'https://flagcdn.com/w40/kr.png' },
  { id: 'prod_9', name: 'Germany HighSpeed 5GB', tier: '5GB', validity_days: 14, price: 12.99, sim_type: 'eSIM', destination: 'Germany', flag: 'https://flagcdn.com/w40/de.png' },
  { id: 'prod_10', name: 'France Holiday 10GB', tier: '10GB', validity_days: 15, price: 16.99, sim_type: 'Plastic SIM', destination: 'France', flag: 'https://flagcdn.com/w40/fr.png' },
  { id: 'prod_11', name: 'Turkey Voyager 20GB', tier: '20GB', validity_days: 30, price: 22.99, sim_type: 'eSIM', destination: 'Turkey', flag: 'https://flagcdn.com/w40/tr.png' },
  { id: 'prod_12', name: 'Global Unlimited Ultra', tier: 'Unlimited', validity_days: 30, price: 59.99, sim_type: 'eSIM', destination: 'Switzerland', flag: 'https://flagcdn.com/w40/ch.png' },
];

const CUSTOMER_NAMES = [
  'John Smith', 'Emma Watson', 'Carlos Gomez', 'Yuki Tanaka', 'Hannah Mueller',
  'David Miller', 'Chloe Dubois', 'Oliver Taylor', 'Aarav Patel', 'Sofia Rossi',
  'Lucas Silva', 'Benjamin Wright', 'Mia Andersen', 'Amir Khan', 'Isabella Santos'
];

// Helper to generate dates relative to today
const getDateDaysAgo = (days, hour = 12) => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(hour, Math.floor(Math.random() * 60), Math.floor(Math.random() * 60));
  return d.toISOString();
};

export const generateMockOrders = () => {
  const orders = [];
  let orderCounter = 1001;

  // Generate orders spread across past 90 days
  for (let daysAgo = 89; daysAgo >= 0; daysAgo--) {
    // 0 to 3 orders per day
    const count = Math.floor(Math.random() * 3) + 1;
    for (let i = 0; i < count; i++) {
      const prod = MOCK_PRODUCTS[Math.floor(Math.random() * MOCK_PRODUCTS.length)];
      const agent = MOCK_AGENTS[Math.floor(Math.random() * MOCK_AGENTS.length)];
      const customer = CUSTOMER_NAMES[Math.floor(Math.random() * CUSTOMER_NAMES.length)];
      const quantity = Math.random() > 0.85 ? 2 : 1;
      
      const isDiscounted = Math.random() > 0.6;
      const discount = isDiscounted ? parseFloat((prod.price * quantity * 0.15).toFixed(2)) : 0;
      const gross = parseFloat((prod.price * quantity).toFixed(2));
      const net = parseFloat((gross - discount).toFixed(2));
      
      const statuses = ['Completed', 'Completed', 'Completed', 'Completed', 'Pending', 'Refunded'];
      const status = statuses[Math.floor(Math.random() * statuses.length)];

      orders.push({
        id: `ORD-${orderCounter++}`,
        order_number: `ESIM-${orderCounter}`,
        created_at: getDateDaysAgo(daysAgo, 9 + i * 3),
        customer_name: customer,
        customer_email: `${customer.toLowerCase().replace(' ', '.')}@example.com`,
        product_id: prod.id,
        product_name: prod.name,
        sim_type: prod.sim_type,
        data_tier: prod.tier,
        destination: prod.destination,
        destination_code: MOCK_DESTINATIONS.find(d => d.name === prod.destination)?.code || 'us',
        flag: prod.flag,
        quantity: quantity,
        unit_price: prod.price,
        gross_amount: gross,
        discount_amount: discount,
        net_amount: net,
        status: status,
        created_by: agent.name,
        agent_id: agent.id,
        payment_method: Math.random() > 0.5 ? 'Credit Card' : (Math.random() > 0.5 ? 'Apple Pay' : 'PayPal')
      });
    }
  }

  return orders.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
};

export const INITIAL_ORDERS = generateMockOrders();
