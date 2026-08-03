import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { INITIAL_LISTINGS, CATEGORIES, INITIAL_SAVED_SEARCHES, INITIAL_CHAT_THREADS, INITIAL_NOTIFICATIONS, INITIAL_SYSTEM_METRICS, EXCHANGE_RATES } from './src/data/mockData';
import { Listing, SavedSearch, ChatMessage, NotificationItem } from './src/types';

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory data state for server lifecycle
let listings: Listing[] = [...INITIAL_LISTINGS];
let savedSearches: SavedSearch[] = [...INITIAL_SAVED_SEARCHES];
let chatThreads = [...INITIAL_CHAT_THREADS];
let chatMessages: Record<string, ChatMessage[]> = {
  'thread-1': [
    {
      id: 'm-1',
      threadId: 'thread-1',
      senderId: 'user-tapiwa',
      senderName: 'Tapiwa Motors & Spares',
      senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      recipientId: 'user-current',
      text: 'Ndeipi! Is the Toyota Hilux GD-6 still available?',
      timestamp: '10:30 AM',
      isRead: true,
    },
    {
      id: 'm-2',
      threadId: 'thread-1',
      senderId: 'user-current',
      senderName: 'Tendai Moyo',
      senderAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      recipientId: 'user-tapiwa',
      text: 'Is the duty fully paid with ZIMRA customs clearance stamped?',
      timestamp: '10:42 AM',
      isRead: true,
    }
  ],
  'thread-2': [
    {
      id: 'm-3',
      threadId: 'thread-2',
      senderId: 'user-current',
      senderName: 'Tendai Moyo',
      senderAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      recipientId: 'user-solarpower',
      text: 'Does this 5kVA Felicity solar setup include installation in Avondale?',
      timestamp: 'Yesterday 14:10',
      isRead: true,
    },
    {
      id: 'm-4',
      threadId: 'thread-2',
      senderId: 'user-solarpower',
      senderName: 'SunSpark Energy Zimbabwe',
      senderAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      recipientId: 'user-current',
      text: 'Yes, installation team can be dispatched to your Harare address tomorrow morning!',
      timestamp: 'Yesterday 14:35',
      isRead: true,
    }
  ]
};

let notifications: NotificationItem[] = [...INITIAL_NOTIFICATIONS];

// API Routes
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// GET Listings with filtering
app.get('/api/listings', (req, res) => {
  const { query, category, city, minPrice, maxPrice, condition, sort } = req.query;

  let result = [...listings];

  if (query && typeof query === 'string') {
    const q = query.toLowerCase().trim();
    result = result.filter(item =>
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.city.toLowerCase().includes(q) ||
      item.subcategory.toLowerCase().includes(q)
    );
  }

  if (category && category !== 'all') {
    result = result.filter(item => item.category === category);
  }

  if (city && city !== 'All Zimbabwe') {
    result = result.filter(item => item.city.toLowerCase() === (city as string).toLowerCase());
  }

  if (minPrice) {
    const minP = Number(minPrice);
    if (!isNaN(minP)) result = result.filter(item => item.priceUSD >= minP);
  }

  if (maxPrice) {
    const maxP = Number(maxPrice);
    if (!isNaN(maxP)) result = result.filter(item => item.priceUSD <= maxP);
  }

  if (condition && condition !== 'any') {
    result = result.filter(item => item.condition === condition);
  }

  // Sorting
  if (sort === 'price_asc') {
    result.sort((a, b) => a.priceUSD - b.priceUSD);
  } else if (sort === 'price_desc') {
    result.sort((a, b) => b.priceUSD - a.priceUSD);
  } else if (sort === 'popular') {
    result.sort((a, b) => b.viewsCount - a.viewsCount);
  } else {
    // latest default
    result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  res.json({ listings: result, total: result.length, rates: EXCHANGE_RATES });
});

// POST new listing
app.post('/api/listings', (req, res) => {
  const body = req.body;
  const newListing: Listing = {
    id: `zw-l${Date.now().toString().slice(-4)}`,
    title: body.title || 'Untitled Listing',
    category: body.category || 'electronics',
    subcategory: body.subcategory || 'General',
    priceUSD: Number(body.priceUSD) || 100,
    city: body.city || 'Harare',
    locationDetails: body.locationDetails || 'Harare Central',
    condition: body.condition || 'used',
    description: body.description || '',
    images: body.images?.length ? body.images : ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1000&q=80'],
    sellerId: 'user-current',
    sellerName: 'Tendai Moyo',
    sellerAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    isVerifiedSeller: true,
    sellerPhone: '+263 77 411 9022',
    sellerRating: 4.9,
    sellerTotalSales: 7,
    createdAt: new Date().toISOString(),
    viewsCount: 1,
    favoritesCount: 0,
    isFeatured: !!body.isFeatured,
    attributes: body.attributes || [],
    sourceUrl: 'https://www.classifieds.co.zw/my-listings',
    status: 'active',
  };

  listings.unshift(newListing);

  // Trigger push alert for matching saved searches
  savedSearches.forEach(ss => {
    if (ss.notifyPush) {
      if (!ss.category || ss.category === newListing.category) {
        ss.newMatchesCount += 1;
        notifications.unshift({
          id: `notif-${Date.now()}`,
          type: 'saved_search',
          title: `Match for "${ss.title}"`,
          message: `New posting: "${newListing.title}" in ${newListing.city} ($${newListing.priceUSD}).`,
          timestamp: 'Just now',
          isRead: false,
          listingId: newListing.id,
        });
      }
    }
  });

  res.status(201).json(newListing);
});

// GET Categories
app.get('/api/categories', (_req, res) => {
  res.json(CATEGORIES);
});

// Saved Searches API
app.get('/api/saved-searches', (_req, res) => {
  res.json(savedSearches);
});

app.post('/api/saved-searches', (req, res) => {
  const { title, query, category, minPrice, maxPrice, city, condition, notifyPush } = req.body;
  const newSS: SavedSearch = {
    id: `ss-${Date.now()}`,
    title: title || query || 'Custom Search Alert',
    query: query || '',
    category: category || 'all',
    minPrice: minPrice ? Number(minPrice) : undefined,
    maxPrice: maxPrice ? Number(maxPrice) : undefined,
    city: city || 'All Zimbabwe',
    condition: condition || 'any',
    createdAt: new Date().toISOString(),
    notifyPush: notifyPush ?? true,
    notifyEmail: true,
    newMatchesCount: 0,
  };
  savedSearches.unshift(newSS);
  res.status(201).json(newSS);
});

// Chat API
app.get('/api/chats', (_req, res) => {
  res.json({ threads: chatThreads, messages: chatMessages });
});

app.post('/api/chats/message', (req, res) => {
  const { threadId, text, recipientId, listingId } = req.body;
  
  let targetThread = chatThreads.find(t => t.id === threadId);
  
  if (!targetThread && listingId) {
    const listing = listings.find(l => l.id === listingId);
    if (listing) {
      targetThread = {
        id: `thread-${Date.now()}`,
        listingId: listing.id,
        listingTitle: listing.title,
        listingPriceUSD: listing.priceUSD,
        listingImage: listing.images[0] || '',
        buyerId: 'user-current',
        buyerName: 'Tendai Moyo',
        buyerAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
        sellerId: listing.sellerId,
        sellerName: listing.sellerName,
        sellerAvatar: listing.sellerAvatar,
        isSellerVerified: listing.isVerifiedSeller,
        lastMessage: text,
        lastMessageTime: 'Just now',
        unreadCount: 0,
      };
      chatThreads.unshift(targetThread);
      chatMessages[targetThread.id] = [];
    }
  }

  if (!targetThread) {
    return res.status(400).json({ error: 'Thread or listing not found' });
  }

  const newMsg: ChatMessage = {
    id: `m-${Date.now()}`,
    threadId: targetThread.id,
    senderId: 'user-current',
    senderName: 'Tendai Moyo',
    senderAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    recipientId: recipientId || targetThread.sellerId,
    text,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    isRead: false,
  };

  if (!chatMessages[targetThread.id]) {
    chatMessages[targetThread.id] = [];
  }
  chatMessages[targetThread.id].push(newMsg);

  targetThread.lastMessage = text;
  targetThread.lastMessageTime = 'Just now';

  // Automated seller response simulation for real-time engagement
  setTimeout(() => {
    if (chatMessages[targetThread!.id]) {
      const autoResp: ChatMessage = {
        id: `m-auto-${Date.now()}`,
        threadId: targetThread!.id,
        senderId: targetThread!.sellerId,
        senderName: targetThread!.sellerName,
        senderAvatar: targetThread!.sellerAvatar,
        recipientId: 'user-current',
        text: `Thank you for reaching out regarding "${targetThread!.listingTitle}". I am online and can arrange a viewing or secure handover!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isRead: false,
      };
      chatMessages[targetThread!.id].push(autoResp);
      targetThread!.lastMessage = autoResp.text;
      targetThread!.lastMessageTime = 'Just now';
      targetThread!.unreadCount += 1;
      
      // Send notification push alert
      notifications.unshift({
        id: `notif-msg-${Date.now()}`,
        type: 'message',
        title: `Message from ${targetThread!.sellerName}`,
        message: autoResp.text,
        timestamp: 'Just now',
        isRead: false,
        listingId: targetThread!.listingId,
      });
    }
  }, 1200);

  res.status(201).json({ message: newMsg, thread: targetThread });
});

// Notifications API
app.get('/api/notifications', (_req, res) => {
  res.json(notifications);
});

app.post('/api/notifications/read-all', (_req, res) => {
  notifications = notifications.map(n => ({ ...n, isRead: true }));
  res.json({ success: true });
});

// Stripe Checkout Session simulation
app.post('/api/stripe/checkout-session', (req, res) => {
  const { listingId, amountUSD, currency, paymentType, buyerEmail } = req.body;
  const listing = listings.find(l => l.id === listingId);
  
  const rate = EXCHANGE_RATES[currency as keyof typeof EXCHANGE_RATES] || 1.0;
  const convertedAmount = ((amountUSD || 100) * rate).toFixed(2);

  // Return simulated Stripe Checkout session object with PCI compliance details
  res.json({
    sessionId: `cs_test_zw_${Date.now()}_${Math.random().toString(36).substring(7)}`,
    clientSecret: `pi_3MzwTest_secret_${Math.random().toString(36).substring(7)}`,
    status: 'requires_payment_method',
    amountUSD: amountUSD || 100,
    currency: currency || 'USD',
    convertedAmount: Number(convertedAmount),
    itemTitle: listing ? listing.title : 'Classifieds Secure Trade Deposit',
    sellerName: listing ? listing.sellerName : 'Verified Zimbabwean Merchant',
    paymentGateway: 'Stripe Global (PCI DSS Level 1 Certified)',
    supportedMethods: ['Visa', 'Mastercard', 'EcoCash Gateway', 'EcoCash Direct', 'Apple Pay', 'Google Pay'],
  });
});

// Analytics API
app.get('/api/analytics', (_req, res) => {
  res.json({
    summary: {
      totalViews: 4820,
      conversionRate: 4.8,
      leadsGenerated: 231,
      revenueUSD: 142500,
      totalActiveListings: listings.length,
      viewsTrendPercent: +18.4,
      leadsTrendPercent: +12.6,
    },
    categoryBreakdown: [
      { name: 'Vehicles', percentage: 42 },
      { name: 'Property', percentage: 28 },
      { name: 'Electronics', percentage: 18 },
      { name: 'Agriculture', percentage: 8 },
      { name: 'Others', percentage: 4 },
    ],
    regionalDistribution: [
      { city: 'Harare', percentage: 54 },
      { city: 'Bulawayo', percentage: 22 },
      { city: 'Mutare', percentage: 11 },
      { city: 'Victoria Falls', percentage: 7 },
      { city: 'Gweru & Others', percentage: 6 },
    ],
  });
});

// System Health API (CI/CD, Low Latency Metrics & Latency Alerts)
app.get('/api/system-health', (_req, res) => {
  res.json(INITIAL_SYSTEM_METRICS);
});

// Vite / Production Static Serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Classifieds Zimbabwe Aggregator server listening at http://localhost:${PORT}`);
  });
}

startServer();
