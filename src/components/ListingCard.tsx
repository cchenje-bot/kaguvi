import React from 'react';
import { 
  Heart, 
  MapPin, 
  ShieldCheck, 
  Eye, 
  MessageSquare, 
  CreditCard, 
  ExternalLink,
  WifiOff,
  Sparkles,
  Zap,
  Tag,
  PhoneCall,
  UserCheck,
  Building,
  Share2,
  Megaphone
} from 'lucide-react';
import { Listing, Currency } from '../types';
import { EXCHANGE_RATES, CURRENCY_SYMBOLS } from '../data/mockData';

interface ListingCardProps {
  listing: Listing;
  selectedCurrency: Currency;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelectListing: (listing: Listing) => void;
  onOpenChat: (listing: Listing) => void;
  onOpenStripeCheckout: (listing: Listing) => void;
  onOpenPromoteModal?: (listing: Listing) => void;
  isOfflineMode?: boolean;
}

export const ListingCard: React.FC<ListingCardProps> = ({
  listing,
  selectedCurrency,
  isFavorite,
  onToggleFavorite,
  onSelectListing,
  onOpenChat,
  onOpenStripeCheckout,
  onOpenPromoteModal,
  isOfflineMode = false,
}) => {
  // Price conversion based on active currency
  const rate = EXCHANGE_RATES[selectedCurrency] || 1.0;
  const symbol = CURRENCY_SYMBOLS[selectedCurrency] || '$';
  const convertedPrice = (listing.priceUSD * rate).toLocaleString('en-US', {
    maximumFractionDigits: selectedCurrency === 'ZiG' ? 0 : 2,
  });

  return (
    <div className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col h-full">
      
      {/* Image Thumbnail Header */}
      <div className="relative aspect-4/3 w-full bg-slate-100 dark:bg-slate-800 overflow-hidden cursor-pointer" onClick={() => onSelectListing(listing)}>
        <img
          src={listing.images[0] || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1000&q=80'}
          alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Top Right Buttons: Favorite & Promote Share */}
        <div className="absolute top-3 right-3 flex items-center space-x-1.5 z-10">
          {onOpenPromoteModal && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onOpenPromoteModal(listing);
              }}
              className="p-2 rounded-full bg-slate-900/40 backdrop-blur-md text-white hover:bg-emerald-600 transition-all cursor-pointer"
              title="Social Marketing & Broadcast Booster"
            >
              <Megaphone className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(listing.id);
            }}
            className={`p-2 rounded-full backdrop-blur-md transition-all cursor-pointer ${
              isFavorite
                ? 'bg-rose-500 text-white shadow-md'
                : 'bg-slate-900/40 text-white hover:bg-rose-500'
            }`}
            title={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Top Badges: Urgent, Featured, Verified Seller */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 items-start z-10">
          {listing.isUrgent && (
            <span className="inline-flex items-center space-x-1 bg-rose-600 text-white font-black text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full shadow-md animate-pulse">
              <Zap className="w-3 h-3 fill-current" />
              <span>URGENT</span>
            </span>
          )}

          {listing.isFeatured && (
            <span className="inline-flex items-center space-x-1 bg-amber-500 text-slate-950 font-black text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full shadow-xs">
              <Sparkles className="w-3 h-3" />
              <span>Featured</span>
            </span>
          )}

          {listing.isVerifiedSeller && (
            <span className="inline-flex items-center space-x-1 bg-emerald-600/90 backdrop-blur-md text-white font-bold text-[10px] px-2 py-0.5 rounded-full shadow-xs">
              <ShieldCheck className="w-3 h-3" />
              <span>Verified Seller</span>
            </span>
          )}
        </div>

        {/* Condition Tag bottom right */}
        <div className="absolute bottom-3 right-3">
          <span className="bg-slate-900/75 backdrop-blur-md text-slate-100 font-semibold text-[10px] px-2 py-0.5 rounded-md capitalize">
            {listing.condition}
          </span>
        </div>

        {/* Offline cached badge if in offline mode */}
        {isOfflineMode && (
          <div className="absolute bottom-3 left-3">
            <span className="bg-amber-600/90 text-white font-bold text-[10px] px-2 py-0.5 rounded-md flex items-center space-x-1">
              <WifiOff className="w-3 h-3" />
              <span>Cached Listing</span>
            </span>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        
        <div className="space-y-2">
          {/* Price Tag */}
          <div className="flex items-baseline justify-between">
            <div className="flex items-center space-x-1.5">
              <span className="text-xl font-black text-emerald-600 dark:text-emerald-400">
                {symbol}{convertedPrice}
              </span>
              {listing.isNegotiable && (
                <span className="bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold px-1.5 py-0.5 rounded-md uppercase">
                  Neg.
                </span>
              )}
            </div>
            {selectedCurrency !== 'USD' && (
              <span className="text-[11px] font-medium text-slate-400">
                (${listing.priceUSD.toLocaleString()} USD)
              </span>
            )}
          </div>

          {/* Title */}
          <h3 
            onClick={() => onSelectListing(listing)}
            className="font-bold text-sm text-slate-900 dark:text-slate-100 line-clamp-2 hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer transition-colors"
          >
            {listing.title}
          </h3>

          {/* Location & Category */}
          <div className="flex items-center space-x-3 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center space-x-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-medium">{listing.city}</span>
            </div>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span className="capitalize">{listing.subcategory}</span>
          </div>
        </div>

        {/* Key Attributes snippet */}
        {listing.attributes.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {listing.attributes.slice(0, 3).map((attr, idx) => (
              <span
                key={idx}
                className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-medium px-2 py-0.5 rounded-md"
              >
                {attr.label}: {attr.value}
              </span>
            ))}
          </div>
        )}

        {/* Seller Info & Views Footer */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center space-x-2">
            <img
              src={listing.sellerAvatar}
              alt={listing.sellerName}
              className="w-5 h-5 rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
            <span className="font-semibold text-slate-700 dark:text-slate-300 text-[11px] truncate max-w-[120px]">
              {listing.sellerName}
            </span>
          </div>

          <div className="flex items-center space-x-1 text-[11px] text-slate-400">
            <Eye className="w-3.5 h-3.5" />
            <span>{listing.viewsCount} views</span>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            onClick={() => onOpenChat(listing)}
            className="flex items-center justify-center space-x-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold text-xs py-2 px-3 rounded-xl transition-all"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Chat Seller</span>
          </button>

          <button
            onClick={() => onOpenStripeCheckout(listing)}
            className="flex items-center justify-center space-x-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs py-2 px-3 rounded-xl transition-all shadow-xs"
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>Buy / Deposit</span>
          </button>
        </div>

      </div>
    </div>
  );
};
