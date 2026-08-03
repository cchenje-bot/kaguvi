export type Currency = 'USD' | 'ZiG' | 'EUR' | 'GBP';

export type Condition = 'new' | 'like-new' | 'used' | 'refurbished' | 'any';

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
  subcategories: string[];
}

export interface ListingAttribute {
  label: string;
  value: string;
}

export interface Listing {
  id: string;
  title: string;
  category: string;
  subcategory: string;
  priceUSD: number;
  city: string;
  locationDetails: string;
  condition: Condition;
  description: string;
  images: string[];
  sellerId: string;
  sellerName: string;
  sellerAvatar: string;
  isVerifiedSeller: boolean;
  sellerPhone: string;
  sellerRating: number;
  sellerTotalSales: number;
  createdAt: string;
  viewsCount: number;
  favoritesCount: number;
  isFeatured: boolean;
  isUrgent?: boolean;
  isNegotiable?: boolean;
  sellerType?: 'private' | 'dealer';
  sellerWhatsapp?: string;
  sellerJoinedDate?: string;
  attributes: ListingAttribute[];
  sourceUrl: string;
  status: 'active' | 'sold' | 'pending';
}

export interface SavedSearch {
  id: string;
  title: string;
  query: string;
  category: string;
  minPrice?: number;
  maxPrice?: number;
  city: string;
  condition: string;
  createdAt: string;
  notifyPush: boolean;
  notifyEmail: boolean;
  newMatchesCount: number;
}

export interface ChatMessage {
  id: string;
  threadId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  recipientId: string;
  text: string;
  timestamp: string;
  listingId?: string;
  listingTitle?: string;
  listingImage?: string;
  isRead: boolean;
}

export interface ChatThread {
  id: string;
  listingId: string;
  listingTitle: string;
  listingPriceUSD: number;
  listingImage: string;
  buyerId: string;
  buyerName: string;
  buyerAvatar: string;
  sellerId: string;
  sellerName: string;
  sellerAvatar: string;
  isSellerVerified: boolean;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

export interface NotificationItem {
  id: string;
  type: 'saved_search' | 'price_drop' | 'message' | 'order_status' | 'verification' | 'system';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  listingId?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  isVerified: boolean;
  verificationStatus: 'unverified' | 'pending' | 'verified' | 'rejected';
  verificationDocType?: 'national_id' | 'passport' | 'drivers_license';
  avatar: string;
  joinedDate: string;
  totalListings: number;
  rating: number;
  responseRate: string;
}

export interface AnalyticsMetric {
  totalViews: number;
  conversionRate: number; // percentage e.g. 4.2
  leadsGenerated: number;
  revenueUSD: number;
  totalActiveListings: number;
  viewsTrendPercent: number;
  leadsTrendPercent: number;
}

export interface SystemMetrics {
  currentLatencyMs: number;
  uptimePercent: number;
  activeNodes: {
    region: string;
    city: string;
    status: 'healthy' | 'degraded';
    latencyMs: number;
  }[];
  dbPartitionStatus: {
    table: string;
    partitionStrategy: string;
    queryLatencyMs: number;
    rowCount: number;
  }[];
  ciCdPipeline: {
    stage: 'Lint & Build' | 'E2E Testing' | 'Stripe Compliance Check' | 'Edge Deployment';
    status: 'success' | 'running' | 'queued';
    duration: string;
    timestamp: string;
  }[];
  recentErrorLogs: {
    id: string;
    level: 'INFO' | 'WARN' | 'ERROR';
    service: string;
    message: string;
    timestamp: string;
  }[];
}
