import { createClient } from '@supabase/supabase-js';
import { REAL_ORDERS, REAL_PRODUCTS, REAL_USERS, REAL_DESTINATIONS } from './realData.js';

// Default Supabase configuration provided by user
const DEFAULT_SUPABASE_URL = 'https://vdowvazcpkargmkzvsph.supabase.co';
const DEFAULT_SUPABASE_KEY = 'sb_publishable_4sjy59vjezMeuU4rjBViMw_Is5aR9pI';

const STORAGE_URL_KEY = 'esim_dashboard_supabase_url';
const STORAGE_KEY_KEY = 'esim_dashboard_supabase_key';

export const getStoredConfig = () => {
  if (typeof localStorage === 'undefined') {
    return { url: DEFAULT_SUPABASE_URL, key: DEFAULT_SUPABASE_KEY };
  }
  return {
    url: localStorage.getItem(STORAGE_URL_KEY) || DEFAULT_SUPABASE_URL,
    key: localStorage.getItem(STORAGE_KEY_KEY) || DEFAULT_SUPABASE_KEY,
  };
};

export const saveStoredConfig = (url, key) => {
  if (typeof localStorage !== 'undefined') {
    if (url) localStorage.setItem(STORAGE_URL_KEY, url);
    if (key) localStorage.setItem(STORAGE_KEY_KEY, key);
  }
  initSupabaseClient(url, key);
};

let supabaseInstance = null;
let connectionState = {
  isLive: false,
  status: 'offline', // 'connected' | 'connecting' | 'offline'
  error: null,
};

export const initSupabaseClient = (url, key) => {
  const currentUrl = url || getStoredConfig().url;
  const currentKey = key || getStoredConfig().key;

  if (currentUrl && currentKey) {
    try {
      supabaseInstance = createClient(currentUrl, currentKey);
      connectionState.isLive = true;
      connectionState.status = 'connected';
      connectionState.error = null;
    } catch (err) {
      console.warn('Failed to initialize Supabase client:', err.message);
      supabaseInstance = null;
      connectionState.isLive = false;
      connectionState.status = 'offline';
      connectionState.error = err.message;
    }
  } else {
    supabaseInstance = null;
    connectionState.isLive = false;
    connectionState.status = 'offline';
    connectionState.error = 'No anon key configured.';
  }

  return supabaseInstance;
};

// Initialize on module load with default publishable key
initSupabaseClient();

export const getConnectionState = () => connectionState;

// Date Parser for live Supabase order_date_time strings
const parseOrderDate = (dtStr) => {
  if (!dtStr) return new Date().toISOString();
  const str = String(dtStr).trim();

  if (str.includes('T') && !isNaN(new Date(str).getTime())) {
    return new Date(str).toISOString();
  }

  let datePart = str;
  let timePart = '12:00:00';
  if (str.includes(' ')) {
    const parts = str.split(' ');
    datePart = parts[0];
    timePart = parts[1];
  }

  const delim = datePart.includes('/') ? '/' : (datePart.includes('-') ? '-' : null);
  if (delim) {
    const dp = datePart.split(delim);
    if (dp.length === 3) {
      let year, month, day;
      if (dp[0].length === 4) {
        year = dp[0];
        month = dp[1].padStart(2, '0');
        day = dp[2].padStart(2, '0');
      } else {
        month = dp[0].padStart(2, '0');
        day = dp[1].padStart(2, '0');
        year = dp[2];
      }
      return `${year}-${month}-${day}T${timePart}.000Z`;
    }
  }

  const parsed = new Date(str);
  return !isNaN(parsed.getTime()) ? parsed.toISOString() : new Date().toISOString();
};

// Universal order enrichment function to normalize live Supabase DB rows
export const enrichOrderRow = (row) => {
  const ono = String(row.order_no || row.id || '1000').replace(/^ORD-/, '').replace(/^ESIM-/, '');
  const pid = String(row.product_id || '');
  const uid = String(row.user_id || '');
  const agentId = String(row.created_by || row.agent_id || '');

  // 1. Amount & Discounts
  const grossAmt = parseFloat(row.amount || row.gross_amount || row.unit_price || 0);
  const discAmt = parseFloat(row.discount_amount || 0);
  const netAmt = (row.net_amount !== undefined && row.net_amount !== null && !isNaN(parseFloat(row.net_amount)) && parseFloat(row.net_amount) > 0)
    ? parseFloat(row.net_amount)
    : Math.max(0, grossAmt - discAmt);

  // 2. Product Lookup
  const prod = REAL_PRODUCTS.find(p => String(p.prod_id) === pid) || {};
  let productName = row.product_name || prod.productName;
  if (!productName || productName.startsWith('Plan #')) {
    productName = prod.productName || `Package Plan #${pid}`;
  }
  productName = productName.replace(/^\\"/, '').replace(/\\"$/, '').replace(/^"/, '').replace(/"$/, '').trim();

  // 3. SIM Format
  let simType = row.sim_type;
  if (!simType) {
    const simMode = String(prod.simMode || '2');
    if (simMode === '1' || productName.includes('Plastic SIM') || productName.includes('pSIM')) {
      simType = 'Plastic SIM';
    } else {
      simType = 'eSIM';
    }
  }

  // 4. Data Tier
  let dataTier = row.data_tier;
  if (!dataTier) {
    const limit = String(prod.data_limit || '0').trim();
    const fup = String(prod.fupLimit || '0').trim();
    if (productName.includes('Unlimited') || (limit === '0' && (fup === '0' || !fup))) {
      dataTier = 'Unlimited';
    } else if (limit !== '0') {
      dataTier = `${limit}GB`;
    } else if (fup !== '0' && fup) {
      dataTier = `${fup}GB`;
    } else {
      dataTier = '1GB';
    }
  }

  // 5. Customer & Agent Lookup
  const user = REAL_USERS.find(u => String(u.user_id) === uid) || {};
  let customerName = row.customer_name;
  if (!customerName || customerName.startsWith('Customer #') || customerName.startsWith('User #')) {
    customerName = user.name || `Customer #${uid}`;
  }
  customerName = customerName.trim();

  let customerEmail = row.customer_email;
  if (!customerEmail || customerEmail.includes('user_') || customerEmail.includes('guest@')) {
    customerEmail = user.name ? `${user.name.toLowerCase().replace(/\s+/g, '.')}@voyx.io` : `user_${uid}@voyx.io`;
  }

  const agentUser = REAL_USERS.find(u => String(u.user_id) === agentId) || {};
  let agentName = row.created_by;
  if (!agentName || !isNaN(Number(agentName)) || agentName.startsWith('Agent #')) {
    agentName = agentUser.name || (agentId ? `Agent #${agentId}` : 'Sanika');
  }
  agentName = agentName.trim();

  // 6. Destination & Flag Lookup
  let destCode = row.destination_code;
  if (!destCode) {
    const alloc = prod.allocatedDestinations || prod.coverageDestinations || 'USA';
    destCode = alloc.split(',')[0].trim().replace(/"/g, '');
  }

  const destObj = REAL_DESTINATIONS.find(d => d.destination_id === destCode) || {};
  let destName = row.destination;
  if (!destName || destName === 'Unknown' || destName === 'Global') {
    destName = destObj.destination_name;
  }
  if (!destName) {
    if (productName.includes('-')) {
      destName = productName.split('-')[1].trim();
    } else {
      destName = 'United States of America';
    }
  }

  let flagUrl = row.flag || destObj.flag_path;
  if (!flagUrl || !flagUrl.startsWith('http')) {
    const codeLower = destCode.toLowerCase().substring(0, 2) || 'us';
    flagUrl = `https://flagcdn.com/w320/${codeLower}.png`;
  }

  // 7. Date Parsing
  let createdAt = row.created_at;
  if (!createdAt && row.order_date_time) {
    createdAt = parseOrderDate(row.order_date_time);
  } else if (!createdAt) {
    createdAt = new Date().toISOString();
  }

  return {
    id: `ORD-${ono}`,
    order_number: `ESIM-${ono}`,
    created_at: createdAt,
    customer_name: customerName,
    customer_email: customerEmail,
    product_id: pid,
    product_name: productName,
    sim_type: simType,
    data_tier: dataTier,
    destination: destName,
    destination_code: destCode,
    flag: flagUrl,
    quantity: parseInt(row.quantity || 1),
    unit_price: grossAmt,
    gross_amount: grossAmt,
    discount_amount: discAmt,
    net_amount: netAmt,
    status: row.status || 'Completed',
    created_by: agentName,
    agent_id: agentId,
    payment_method: row.payment_method || 'Online Payment'
  };
};

export const testSupabaseConnection = async (url, key) => {
  const testUrl = url || getStoredConfig().url;
  const testKey = key || getStoredConfig().key;

  if (!testKey) {
    return { success: false, error: 'Anon key is missing' };
  }

  try {
    const tempClient = createClient(testUrl, testKey);
    const { data, error } = await tempClient.from('orders').select('count', { count: 'exact', head: true });
    if (error && error.code !== 'PGRST116') {
      return { success: false, error: error.message };
    }
    return { success: true, message: 'Successfully connected to Supabase live instance!' };
  } catch (err) {
    return { success: false, error: err.message };
  }
};

// Fetch ALL orders from Supabase live using page loop, deduplicate by order_no
export const getOrders = async () => {
  if (supabaseInstance && connectionState.isLive) {
    try {
      let allLiveRows = [];
      let page = 0;
      const pageSize = 1000;
      let hasMore = true;

      while (hasMore && page < 6) {
        const from = page * pageSize;
        const to = from + pageSize - 1;
        const { data, error } = await supabaseInstance
          .from('orders')
          .select('*')
          .range(from, to)
          .order('order_date_time', { ascending: false });

        if (!error && data && data.length > 0) {
          allLiveRows = [...allLiveRows, ...data];
          if (data.length < pageSize) {
            hasMore = false;
          } else {
            page++;
          }
        } else {
          hasMore = false;
        }
      }

      if (allLiveRows.length > 0) {
        const orderMap = {};
        allLiveRows.forEach(row => {
          const ono = String(row.order_no || row.id || '');
          if (ono && !orderMap[ono]) {
            orderMap[ono] = row;
          }
        });

        const uniqueRows = Object.values(orderMap);
        const enrichedData = uniqueRows.map(enrichOrderRow);
        return { data: enrichedData, isLive: true };
      }
    } catch (err) {
      console.warn('Supabase query error, serving real dataset:', err.message);
    }
  }

  // Fallback enriched dataset (2,831 real orders)
  const enrichedFallback = (REAL_ORDERS || []).map(enrichOrderRow);
  return { data: enrichedFallback, isLive: connectionState.isLive };
};

// Supabase Realtime Subscription for Live Changes
export const subscribeToRealtimeOrders = (onEvent) => {
  if (!supabaseInstance || !connectionState.isLive) return null;

  try {
    const channel = supabaseInstance
      .channel('public:orders')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'orders' },
        (payload) => {
          if (payload.new) {
            const enriched = enrichOrderRow(payload.new);
            onEvent({ type: payload.eventType, order: enriched });
          }
        }
      )
      .subscribe();

    return channel;
  } catch (err) {
    console.warn('Realtime subscription error:', err.message);
    return null;
  }
};

// Writeback: Insert new order into Supabase
export const insertOrderToDb = async (newOrder) => {
  if (supabaseInstance && connectionState.isLive) {
    try {
      const { data, error } = await supabaseInstance
        .from('orders')
        .insert([{
          order_no: newOrder.id.replace('ORD-', ''),
          order_date_time: new Date().toISOString(),
          user_id: '1011',
          product_id: newOrder.product_id,
          amount: newOrder.gross_amount,
          discount_amount: newOrder.discount_amount,
          created_by: newOrder.agent_id || '1002'
        }])
        .select();

      if (!error && data) {
        return { success: true, data: enrichOrderRow(data[0]), isLive: true };
      } else {
        console.warn('Supabase insert error:', error?.message);
        return { success: false, error: error?.message, isLive: true };
      }
    } catch (err) {
      return { success: false, error: err.message, isLive: false };
    }
  }

  return { success: true, data: enrichOrderRow(newOrder), isLive: false, note: 'Appended to active session' };
};

export { REAL_PRODUCTS, REAL_USERS, REAL_DESTINATIONS };
