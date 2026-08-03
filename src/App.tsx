import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { ListingCard } from './components/ListingCard';
import { ListingDetailModal } from './components/ListingDetailModal';
import { StripeCheckoutModal } from './components/StripeCheckoutModal';
import { ChatModal } from './components/ChatModal';
import { SavedSearchesModal } from './components/SavedSearchesModal';
import { NotificationsDrawer } from './components/NotificationsDrawer';
import { PostAdModal } from './components/PostAdModal';
import { SellerVerificationModal } from './components/SellerVerificationModal';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { SystemHealthDashboard } from './components/SystemHealthDashboard';
import { OfflineBanner } from './components/OfflineBanner';
import { SafetyTipsModal } from './components/SafetyTipsModal';
import { ReportListingModal } from './components/ReportListingModal';
import { SellerProfileModal } from './components/SellerProfileModal';
import { PromoteAdModal } from './components/PromoteAdModal';

import { 
  Listing, 
  Category, 
  Currency, 
  Condition, 
  SavedSearch, 
  ChatThread, 
  ChatMessage, 
  NotificationItem, 
  UserProfile, 
  SystemMetrics 
} from './types';

import { 
  INITIAL_LISTINGS, 
  INITIAL_SAVED_SEARCHES, 
  INITIAL_CHAT_THREADS, 
  INITIAL_NOTIFICATIONS, 
  DEMO_USER, 
  INITIAL_SYSTEM_METRICS,
  EXCHANGE_RATES,
  CURRENCY_SYMBOLS
} from './data/mockData';

export default function App() {
  // Navigation & Theme
  const [activeTab, setActiveTab] = useState<'explore' | 'messages' | 'analytics' | 'system'>('explore');
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>('USD');
  const [selectedCity, setSelectedCity] = useState<string>('All Zimbabwe');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [isOfflineMode, setIsOfflineMode] = useState<boolean>(false);

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [condition, setCondition] = useState<Condition>('any');
  const [sortBy, setSortBy] = useState<string>('latest');
  const [sellerTypeFilter, setSellerTypeFilter] = useState<string>('all');
  const [urgentOnly, setUrgentOnly] = useState<boolean>(false);

  // Application Data State
  const [listings, setListings] = useState<Listing[]>(INITIAL_LISTINGS);
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('zw_classifieds_favorites');
      return saved ? JSON.parse(saved) : ['zw-l101', 'zw-l104'];
    } catch {
      return ['zw-l101', 'zw-l104'];
    }
  });

  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>(INITIAL_SAVED_SEARCHES);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [chatThreads, setChatThreads] = useState<ChatThread[]>(INITIAL_CHAT_THREADS);
  const [messages, setMessages] = useState<Record<string, ChatMessage[]>>({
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
    ]
  });

  const [user, setUser] = useState<UserProfile>(DEMO_USER);
  const [systemMetrics] = useState<SystemMetrics>(INITIAL_SYSTEM_METRICS);

  // Modals state
  const [selectedListingDetail, setSelectedListingDetail] = useState<Listing | null>(null);
  const [selectedStripeListing, setSelectedStripeListing] = useState<Listing | null>(null);
  const [isSavedSearchesOpen, setIsSavedSearchesOpen] = useState<boolean>(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState<boolean>(false);
  const [isPostAdOpen, setIsPostAdOpen] = useState<boolean>(false);
  const [isVerificationOpen, setIsVerificationOpen] = useState<boolean>(false);
  const [isSafetyTipsOpen, setIsSafetyTipsOpen] = useState<boolean>(false);
  const [reportModalListing, setReportModalListing] = useState<Listing | null>(null);
  const [sellerProfileListing, setSellerProfileListing] = useState<Listing | null>(null);
  const [promoteModalListing, setPromoteModalListing] = useState<Listing | null>(null);
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);

  // Sync dark mode class with root html
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Sync favorites with localStorage
  useEffect(() => {
    try {
      localStorage.setItem('zw_classifieds_favorites', JSON.stringify(favorites));
    } catch (e) {
      console.error(e);
    }
  }, [favorites]);

  // Fetch listings from backend API
  const fetchListings = async () => {
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.append('query', searchQuery);
      if (selectedCategory && selectedCategory !== 'all') params.append('category', selectedCategory);
      if (selectedCity && selectedCity !== 'All Zimbabwe') params.append('city', selectedCity);
      if (minPrice) params.append('minPrice', minPrice);
      if (maxPrice) params.append('maxPrice', maxPrice);
      if (condition && condition !== 'any') params.append('condition', condition);
      if (sortBy) params.append('sort', sortBy);

      const res = await fetch(`/api/listings?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        if (data.listings) {
          setListings(data.listings);
        }
      }
    } catch (err) {
      console.warn('Using client memory for listings:', err);
    }
  };

  useEffect(() => {
    fetchListings();
  }, [searchQuery, selectedCategory, selectedCity, minPrice, maxPrice, condition, sortBy]);

  // Favorite toggle
  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Open direct buyer-seller chat for a given listing
  const handleOpenChatForListing = (listing: Listing, initialText?: string) => {
    let thread = chatThreads.find((t) => t.listingId === listing.id);

    if (!thread) {
      thread = {
        id: `thread-${Date.now()}`,
        listingId: listing.id,
        listingTitle: listing.title,
        listingPriceUSD: listing.priceUSD,
        listingImage: listing.images[0] || '',
        buyerId: user.id,
        buyerName: user.name,
        buyerAvatar: user.avatar,
        sellerId: listing.sellerId,
        sellerName: listing.sellerName,
        sellerAvatar: listing.sellerAvatar,
        isSellerVerified: listing.isVerifiedSeller,
        lastMessage: initialText || 'Is this still available?',
        lastMessageTime: 'Just now',
        unreadCount: 0,
      };

      setChatThreads((prev) => [thread!, ...prev]);
      setMessages((prev) => ({
        ...prev,
        [thread!.id]: [
          {
            id: `m-${Date.now()}`,
            threadId: thread!.id,
            senderId: user.id,
            senderName: user.name,
            senderAvatar: user.avatar,
            recipientId: listing.sellerId,
            text: initialText || `Hi ${listing.sellerName}, I am interested in "${listing.title}". Is it available?`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isRead: true,
          }
        ]
      }));
    } else if (initialText) {
      handleSendMessage(thread.id, initialText);
    }

    setActiveThreadId(thread.id);
    setActiveTab('messages');
  };

  // Send Chat Message
  const handleSendMessage = async (threadId: string, text: string) => {
    try {
      const res = await fetch('/api/chats/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ threadId, text }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.message) {
          setMessages((prev) => ({
            ...prev,
            [threadId]: [...(prev[threadId] || []), data.message],
          }));

          setChatThreads((prev) =>
            prev.map((t) =>
              t.id === threadId
                ? { ...t, lastMessage: text, lastMessageTime: 'Just now' }
                : t
            )
          );
        }
      }
    } catch {
      // Fallback local append
      const newMsg: ChatMessage = {
        id: `m-loc-${Date.now()}`,
        threadId,
        senderId: user.id,
        senderName: user.name,
        senderAvatar: user.avatar,
        recipientId: 'seller',
        text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isRead: true,
      };

      setMessages((prev) => ({
        ...prev,
        [threadId]: [...(prev[threadId] || []), newMsg],
      }));

      setChatThreads((prev) =>
        prev.map((t) =>
          t.id === threadId ? { ...t, lastMessage: text, lastMessageTime: 'Just now' } : t
        )
      );
    }
  };

  // Post new Ad
  const handlePostAd = async (listingData: Partial<Listing>) => {
    try {
      const res = await fetch('/api/listings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(listingData),
      });

      if (res.ok) {
        const newListing = await res.json();
        setListings((prev) => [newListing, ...prev]);
      }
    } catch {
      const mockListing: Listing = {
        id: `zw-l${Date.now().toString().slice(-4)}`,
        title: listingData.title || 'Untitled Listing',
        category: listingData.category || 'electronics',
        subcategory: listingData.subcategory || 'General',
        priceUSD: Number(listingData.priceUSD) || 100,
        city: listingData.city || 'Harare',
        locationDetails: listingData.locationDetails || 'Harare Central',
        condition: listingData.condition || 'used',
        description: listingData.description || '',
        images: listingData.images?.length ? listingData.images : ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1000&q=80'],
        sellerId: user.id,
        sellerName: user.name,
        sellerAvatar: user.avatar,
        isVerifiedSeller: user.isVerified,
        sellerPhone: user.phone,
        sellerRating: user.rating,
        sellerTotalSales: user.totalListings,
        createdAt: new Date().toISOString(),
        viewsCount: 1,
        favoritesCount: 0,
        isFeatured: !!listingData.isFeatured,
        attributes: [],
        sourceUrl: 'https://www.classifieds.co.zw/my-listings',
        status: 'active',
      };
      setListings((prev) => [mockListing, ...prev]);
    }

    // Trigger push alert
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        type: 'system',
        title: 'Listing Published Successfully',
        message: `Your listing "${listingData.title}" is now active and indexed across Classifieds.co.zw.`,
        timestamp: 'Just now',
        isRead: false,
      },
      ...prev,
    ]);
  };

  // Payment Success handler
  const handlePaymentSuccess = (amount: number, currency: Currency, itemTitle: string) => {
    setSelectedStripeListing(null);

    setNotifications((prev) => [
      {
        id: `notif-pay-${Date.now()}`,
        type: 'order_status',
        title: 'Stripe Escrow Confirmed',
        message: `Holding deposit / payment of ${CURRENCY_SYMBOLS[currency]}${amount} for "${itemTitle}" confirmed with receipt.`,
        timestamp: 'Just now',
        isRead: false,
      },
      ...prev,
    ]);
  };

  // Save Search Alert Creator
  const handleCreateSavedSearch = async (newSearchData: Omit<SavedSearch, 'id' | 'createdAt' | 'newMatchesCount'>) => {
    try {
      const res = await fetch('/api/saved-searches', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSearchData),
      });

      if (res.ok) {
        const saved = await res.json();
        setSavedSearches((prev) => [saved, ...prev]);
      }
    } catch {
      const newSS: SavedSearch = {
        ...newSearchData,
        id: `ss-${Date.now()}`,
        createdAt: new Date().toISOString(),
        newMatchesCount: 0,
      };
      setSavedSearches((prev) => [newSS, ...prev]);
    }
  };

  // Apply saved search filters
  const handleRunSearch = (ss: SavedSearch) => {
    setSearchQuery(ss.query);
    if (ss.category) setSelectedCategory(ss.category);
    if (ss.city) setSelectedCity(ss.city);
    if (ss.maxPrice) setMaxPrice(String(ss.maxPrice));
    setActiveTab('explore');
  };

  const displayedListings = listings.filter((item) => {
    if (sellerTypeFilter !== 'all' && item.sellerType && item.sellerType !== sellerTypeFilter) {
      return false;
    }
    if (urgentOnly && !item.isUrgent) {
      return false;
    }
    return true;
  });

  const unreadNotifsCount = notifications.filter((n) => !n.isRead).length;
  const unreadChatsCount = chatThreads.reduce((acc, t) => acc + t.unreadCount, 0);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200 font-sans flex flex-col">
      
      {/* Offline Status Bar */}
      <OfflineBanner
        isOffline={isOfflineMode}
        cachedCount={listings.length}
        onSyncNow={fetchListings}
      />

      {/* Primary Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedCurrency={selectedCurrency}
        setSelectedCurrency={setSelectedCurrency}
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        unreadNotifsCount={unreadNotifsCount}
        unreadChatsCount={unreadChatsCount}
        favoritesCount={favorites.length}
        savedSearchesCount={savedSearches.length}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onOpenSavedSearches={() => setIsSavedSearchesOpen(true)}
        onOpenPostAd={() => setIsPostAdOpen(true)}
        onOpenVerification={() => setIsVerificationOpen(true)}
        user={user}
        isOfflineMode={isOfflineMode}
        setIsOfflineMode={setIsOfflineMode}
      />

      {/* Main View Area */}
      <main className="flex-1">
        {activeTab === 'explore' && (
          <div className="space-y-6">
            
            {/* Search Filter Bar */}
            <FilterBar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              minPrice={minPrice}
              setMinPrice={setMinPrice}
              maxPrice={maxPrice}
              setMaxPrice={setMaxPrice}
              condition={condition}
              setCondition={setCondition}
              sortBy={sortBy}
              setSortBy={setSortBy}
              currencySymbol={CURRENCY_SYMBOLS[selectedCurrency]}
              onSaveSearchAlert={() => setIsSavedSearchesOpen(true)}
              sellerTypeFilter={sellerTypeFilter}
              setSellerTypeFilter={setSellerTypeFilter}
              urgentOnly={urgentOnly}
              setUrgentOnly={setUrgentOnly}
              onOpenSafetyTips={() => setIsSafetyTipsOpen(true)}
              onClearFilters={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setMinPrice('');
                setMaxPrice('');
                setCondition('any');
                setSortBy('latest');
                setSellerTypeFilter('all');
                setUrgentOnly(false);
              }}
            />

            {/* Listing Grid Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-extrabold text-lg text-slate-900 dark:text-white flex items-center space-x-2">
                  <span>Kaguvi Classifieds Marketplace</span>
                  <span className="text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 px-2.5 py-0.5 rounded-full">
                    {displayedListings.length} Results
                  </span>
                </h2>
              </div>

              {displayedListings.length === 0 ? (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center space-y-3">
                  <div className="text-3xl font-bold text-slate-400">No Listings Found</div>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    Try clearing your search query or expanding the filters.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                      setMinPrice('');
                      setMaxPrice('');
                      setSellerTypeFilter('all');
                      setUrgentOnly(false);
                    }}
                    className="bg-emerald-600 text-white font-bold text-xs px-4 py-2 rounded-xl cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                  {displayedListings.map((item) => (
                    <ListingCard
                      key={item.id}
                      listing={item}
                      selectedCurrency={selectedCurrency}
                      isFavorite={favorites.includes(item.id)}
                      onToggleFavorite={handleToggleFavorite}
                      onSelectListing={setSelectedListingDetail}
                      onOpenChat={handleOpenChatForListing}
                      onOpenStripeCheckout={setSelectedStripeListing}
                      onOpenPromoteModal={(l) => setPromoteModalListing(l)}
                      isOfflineMode={isOfflineMode}
                    />
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

        {/* Seller Analytics Dashboard Tab */}
        {activeTab === 'analytics' && (
          <AnalyticsDashboard selectedCurrency={selectedCurrency} />
        )}

        {/* System & Low Latency Telemetry Tab */}
        {activeTab === 'system' && (
          <SystemHealthDashboard metrics={systemMetrics} />
        )}

        {/* Direct Messages Tab */}
        {activeTab === 'messages' && (
          <div className="py-6">
            <ChatModal
              threads={chatThreads}
              messages={messages}
              activeThreadId={activeThreadId}
              setActiveThreadId={setActiveThreadId}
              onSendMessage={handleSendMessage}
              onClose={() => setActiveTab('explore')}
              user={user}
            />
          </div>
        )}
      </main>

      {/* Modals & Drawers */}
      {selectedListingDetail && (
        <ListingDetailModal
          listing={selectedListingDetail}
          selectedCurrency={selectedCurrency}
          isFavorite={favorites.includes(selectedListingDetail.id)}
          onToggleFavorite={handleToggleFavorite}
          onClose={() => setSelectedListingDetail(null)}
          onOpenChat={handleOpenChatForListing}
          onOpenStripeCheckout={setSelectedStripeListing}
          onOpenSellerProfile={(l) => setSellerProfileListing(l)}
          onOpenReportModal={(l) => setReportModalListing(l)}
          onOpenSafetyTips={() => setIsSafetyTipsOpen(true)}
          onOpenPromoteModal={(l) => setPromoteModalListing(l)}
        />
      )}

      {promoteModalListing && (
        <PromoteAdModal
          listing={promoteModalListing}
          selectedCurrency={selectedCurrency}
          onClose={() => setPromoteModalListing(null)}
        />
      )}

      {isSafetyTipsOpen && (
        <SafetyTipsModal onClose={() => setIsSafetyTipsOpen(false)} />
      )}

      {reportModalListing && (
        <ReportListingModal
          listing={reportModalListing}
          onClose={() => setReportModalListing(null)}
        />
      )}

      {sellerProfileListing && (
        <SellerProfileModal
          sellerId={sellerProfileListing.sellerId}
          sellerName={sellerProfileListing.sellerName}
          sellerAvatar={sellerProfileListing.sellerAvatar}
          isVerifiedSeller={sellerProfileListing.isVerifiedSeller}
          sellerPhone={sellerProfileListing.sellerPhone}
          sellerRating={sellerProfileListing.sellerRating}
          sellerTotalSales={sellerProfileListing.sellerTotalSales}
          sellerJoinedDate={sellerProfileListing.sellerJoinedDate}
          allListings={listings}
          selectedCurrency={selectedCurrency}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onSelectListing={setSelectedListingDetail}
          onOpenChat={handleOpenChatForListing}
          onOpenStripeCheckout={setSelectedStripeListing}
          onClose={() => setSellerProfileListing(null)}
        />
      )}

      {selectedStripeListing && (
        <StripeCheckoutModal
          listing={selectedStripeListing}
          selectedCurrency={selectedCurrency}
          onClose={() => setSelectedStripeListing(null)}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}

      {isSavedSearchesOpen && (
        <SavedSearchesModal
          savedSearches={savedSearches}
          onTogglePushAlert={(id) =>
            setSavedSearches((prev) =>
              prev.map((s) => (s.id === id ? { ...s, notifyPush: !s.notifyPush } : s))
            )
          }
          onDeleteSavedSearch={(id) =>
            setSavedSearches((prev) => prev.filter((s) => s.id !== id))
          }
          onCreateSavedSearch={handleCreateSavedSearch}
          onRunSearch={handleRunSearch}
          onClose={() => setIsSavedSearchesOpen(false)}
        />
      )}

      {isNotificationsOpen && (
        <NotificationsDrawer
          notifications={notifications}
          onMarkAllAsRead={() =>
            setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })))
          }
          onSelectNotificationListing={(listingId) => {
            const found = listings.find((l) => l.id === listingId);
            if (found) {
              setSelectedListingDetail(found);
              setIsNotificationsOpen(false);
            }
          }}
          onClose={() => setIsNotificationsOpen(false)}
        />
      )}

      {isPostAdOpen && (
        <PostAdModal
          onClose={() => setIsPostAdOpen(false)}
          onSubmitListing={handlePostAd}
        />
      )}

      {isVerificationOpen && (
        <SellerVerificationModal
          user={user}
          onClose={() => setIsVerificationOpen(false)}
          onUpdateVerification={(updatedUser) => setUser(updatedUser)}
        />
      )}

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-8 border-t border-slate-800 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center md:text-left">
            <div className="font-bold text-white text-sm">Classifieds.co.zw Aggregator</div>
            <p className="text-[11px] text-slate-500">
              Aggregating trade, vehicle, property, and solar listings across Harare, Bulawayo, Mutare, Gweru & Victoria Falls.
            </p>
          </div>

          <div className="flex items-center space-x-4 text-[11px] text-slate-400">
            <span>Stripe PCI DSS Level 1</span>
            <span>•</span>
            <span>ZIMRA Compliance Verified</span>
            <span>•</span>
            <span>Multi-Currency (USD / ZiG / EUR / GBP)</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
