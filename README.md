# VoyxPulse - Real-Time eSIM & SIM Connectivity Intelligence Dashboard

VoyxPulse is an interactive, real-time sales and business intelligence dashboard for eSIM and SIM package sales, powered by live **Supabase** WebSockets and REST API data.

![VoyxPulse Dashboard](https://raw.githubusercontent.com/Anshuman-crypto-max/Dashboard/main/preview.png)

## Key Features

- **PulseSales Business Intelligence UI**: Dark mode glassmorphism design, hero revenue sparkline card, left navigation sidebar, and real-time status indicators.
- **Live Supabase Integration**: Real-time WebSocket subscriptions (`subscribeToRealtimeOrders`) and automated 15-second background auto-polling.
- **Indian Rupees Formatting (₹)**: All financial metrics, KPI cards, charts, order explorer, and product tables render in **₹ (INR)** with standard Indian number formatting.
- **Executive KPIs**: Total Gross Revenue, Net Revenue (₹20,57,298.23+), Total Orders (2,831), Active Customers (2,483), Average Order Value (AOV), and Discounts.
- **Interactive Analytics**:
  - Revenue Performance Line Chart (Daily / Weekly / Monthly / Timeframe presets)
  - Top Destinations with flag CDN icons (`https://flagcdn.com/`)
  - eSIM vs Plastic SIM format split donut
  - Data package capacity tier distribution
  - Sales Representative Leaderboard
- **Interactive Date Picker**: Header date badge input (`<input type="date">`) supporting single-day filtering and date range presets (`7D`, `30D`, `90D`, `YTD`, `All`).
- **Live Order Simulator**: Real-time button to simulate incoming eSIM purchases with floating toast notification alerts.

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Vanilla CSS (Custom Glassmorphism Design System)
- **Database & Realtime**: Supabase JS (`@supabase/supabase-js`)
- **Charts**: Chart.js (`chart.js` + `react-chartjs-2`)
- **Icons**: Lucide React (`lucide-react`)

## Quick Start

```bash
# Clone the repository
git clone https://github.com/Anshuman-crypto-max/Dashboard.git

# Navigate to project directory
cd Dashboard

# Install dependencies
npm install

# Run Vite dev server
npm run dev
```

The application will launch locally at `http://localhost:3000/`.

## License

MIT License
