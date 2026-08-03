import React from 'react';
import { X, ShieldCheck, Star, Calendar, MessageSquare, Phone, MapPin } from 'lucide-react';
import { Listing, Currency } from '../types';
import { ListingCard } from './ListingCard';

interface SellerProfileModalProps {
  sellerId: string;
  sellerName: string;
  sellerAvatar: string;
  isVerifiedSeller: boolean;
  sellerPhone: string;
  sellerRating: number;
  sellerTotalSales: number;
  sellerJoinedDate?: string;
  allListings: Listing[];
  selectedCurrency: Currency;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onSelectListing: (listing: Listing) => void;
  onOpenChat: (listing: Listing) => void;
  onOpenStripeCheckout: (listing: Listing) => void;
  onClose: () => void;
}

export const SellerProfileModal: React.FC<SellerProfileModalProps> = ({
  sellerId,
  sellerName,
  sellerAvatar,
  isVerifiedSeller,
  sellerPhone,
  sellerRating,
  sellerTotalSales,
  sellerJoinedDate = 'Member since 2022',
  allListings,
  selectedCurrency,
  favorites,
  onToggleFavorite,
  onSelectListing,
  onOpenChat,
  onOpenStripeCheckout,
  onClose,
}) => {
  const sellerListings = allListings.filter((item) => item.sellerId === sellerId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Header Banner */}
        <div className="relative bg-linear-to-r from-emerald-600 to-teal-700 p-6 text-white flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img
              src={sellerAvatar}
              alt={sellerName}
              className="w-16 h-16 rounded-full object-cover ring-4 ring-white/30 shadow-md"
              referrerPolicy="no-referrer"
            />
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <h2 className="text-xl font-extrabold">{sellerName}</h2>
                {isVerifiedSeller && (
                  <span className="bg-white/20 backdrop-blur-md text-white font-bold text-xs px-2.5 py-0.5 rounded-full flex items-center space-x-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-200" />
                    <span>Verified Seller</span>
                  </span>
                )}
              </div>
              
              <div className="flex flex-wrap items-center gap-3 text-xs text-emerald-100">
                <span className="flex items-center space-x-1">
                  <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                  <span className="font-bold">{sellerRating} Rating</span>
                </span>
                <span>•</span>
                <span className="flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{sellerJoinedDate}</span>
                </span>
                <span>•</span>
                <span>{sellerTotalSales} Active & Past Trades</span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 bg-black/20 hover:bg-black/40 text-white rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Seller Inventory Stats */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
          <div className="font-bold text-slate-800 dark:text-slate-200">
            Active Storefront Inventory ({sellerListings.length} items)
          </div>

          <div className="flex items-center space-x-3 text-slate-500">
            <span className="flex items-center space-x-1">
              <Phone className="w-3.5 h-3.5 text-emerald-500" />
              <span className="font-mono font-bold text-slate-700 dark:text-slate-300">{sellerPhone}</span>
            </span>
          </div>
        </div>

        {/* Listings Grid */}
        <div className="p-6 overflow-y-auto flex-1">
          {sellerListings.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-xs">
              This seller currently has no other active listings in stock.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {sellerListings.map((item) => (
                <ListingCard
                  key={item.id}
                  listing={item}
                  selectedCurrency={selectedCurrency}
                  isFavorite={favorites.includes(item.id)}
                  onToggleFavorite={onToggleFavorite}
                  onSelectListing={(l) => {
                    onClose();
                    onSelectListing(l);
                  }}
                  onOpenChat={(l) => {
                    onClose();
                    onOpenChat(l);
                  }}
                  onOpenStripeCheckout={(l) => {
                    onClose();
                    onOpenStripeCheckout(l);
                  }}
                />
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
