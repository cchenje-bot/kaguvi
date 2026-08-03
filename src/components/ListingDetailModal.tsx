import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  ShieldCheck, 
  Phone, 
  MessageSquare, 
  CreditCard, 
  Share2, 
  Heart, 
  CheckCircle2, 
  Calendar, 
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Shield,
  Zap,
  Flag,
  MessageCircle,
  Store,
  AlertTriangle,
  Megaphone
} from 'lucide-react';
import { Listing, Currency } from '../types';
import { EXCHANGE_RATES, CURRENCY_SYMBOLS } from '../data/mockData';

interface ListingDetailModalProps {
  listing: Listing | null;
  selectedCurrency: Currency;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onClose: () => void;
  onOpenChat: (listing: Listing, initialText?: string) => void;
  onOpenStripeCheckout: (listing: Listing) => void;
  onOpenSellerProfile?: (listing: Listing) => void;
  onOpenReportModal?: (listing: Listing) => void;
  onOpenSafetyTips?: () => void;
  onOpenPromoteModal?: (listing: Listing) => void;
}

export const ListingDetailModal: React.FC<ListingDetailModalProps> = ({
  listing,
  selectedCurrency,
  isFavorite,
  onToggleFavorite,
  onClose,
  onOpenChat,
  onOpenStripeCheckout,
  onOpenSellerProfile,
  onOpenReportModal,
  onOpenSafetyTips,
  onOpenPromoteModal,
}) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [showPhone, setShowPhone] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!listing) return null;

  const rate = EXCHANGE_RATES[selectedCurrency] || 1.0;
  const symbol = CURRENCY_SYMBOLS[selectedCurrency] || '$';
  const convertedPrice = (listing.priceUSD * rate).toLocaleString('en-US', {
    maximumFractionDigits: selectedCurrency === 'ZiG' ? 0 : 2,
  });

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const quickPrompts = [
    `Is this "${listing.title}" still available?`,
    `Can we arrange a viewing in ${listing.city}?`,
    `What is your best cash price in USD or ZiG?`,
  ];

  const whatsappPhoneClean = listing.sellerWhatsapp || listing.sellerPhone.replace(/[^0-9]/g, '');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
          <div className="flex items-center space-x-2">
            <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold px-2.5 py-1 rounded-lg uppercase">
              {listing.subcategory}
            </span>
            {listing.isUrgent && (
              <span className="bg-rose-600 text-white font-extrabold text-[10px] uppercase px-2 py-0.5 rounded-full flex items-center space-x-1 animate-pulse">
                <Zap className="w-3 h-3 fill-current" />
                <span>URGENT</span>
              </span>
            )}
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Listing ID: #{listing.id}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            {onOpenReportModal && (
              <button
                onClick={() => onOpenReportModal(listing)}
                className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors text-xs font-medium flex items-center space-x-1 cursor-pointer"
                title="Report this ad"
              >
                <Flag className="w-4 h-4" />
                <span className="hidden sm:inline">Report Ad</span>
              </button>
            )}

            {onOpenPromoteModal && (
              <button
                onClick={() => onOpenPromoteModal(listing)}
                className="bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 p-2 sm:px-3 sm:py-2 rounded-xl transition-all text-xs font-bold flex items-center space-x-1 cursor-pointer"
                title="Social Marketing & Broadcast Booster"
              >
                <Megaphone className="w-4 h-4 text-emerald-600" />
                <span className="hidden sm:inline">Boost / Share</span>
              </button>
            )}

            <button
              onClick={handleShare}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-xs font-semibold flex items-center space-x-1 cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span className="hidden sm:inline">{copied ? 'Copied Link!' : 'Share'}</span>
            </button>

            <button
              onClick={() => onToggleFavorite(listing.id)}
              className={`p-2 rounded-xl transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-rose-500 text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Gumtree Safety Notice Banner */}
          <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-xl flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2 text-amber-900 dark:text-amber-200">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              <span><strong>Kaguvi Safety First:</strong> Never pay upfront or send deposits before inspecting items in person.</span>
            </div>
            {onOpenSafetyTips && (
              <button
                onClick={onOpenSafetyTips}
                className="font-bold text-amber-800 dark:text-amber-300 underline hover:text-amber-950 dark:hover:text-amber-100 shrink-0 cursor-pointer"
              >
                Safety Guide
              </button>
            )}
          </div>

          {/* Main Grid: Gallery & Basic Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Gallery Section */}
            <div className="space-y-3">
              <div className="relative aspect-4/3 w-full bg-slate-900 rounded-xl overflow-hidden group">
                <img
                  src={listing.images[activeImageIdx] || listing.images[0]}
                  alt={listing.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />

                {listing.images.length > 1 && (
                  <>
                    <button
                      onClick={() => setActiveImageIdx((prev) => (prev > 0 ? prev - 1 : listing.images.length - 1))}
                      className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-slate-900/60 text-white hover:bg-slate-900 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setActiveImageIdx((prev) => (prev < listing.images.length - 1 ? prev + 1 : 0))}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-slate-900/60 text-white hover:bg-slate-900 transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              {listing.images.length > 1 && (
                <div className="flex space-x-2 overflow-x-auto pb-1">
                  {listing.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIdx(idx)}
                      className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                        activeImageIdx === idx ? 'border-emerald-500 scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="thumb" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Price & Summary Info */}
            <div className="space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-black text-emerald-600 dark:text-emerald-400">
                    {symbol}{convertedPrice}
                  </span>
                  {listing.isNegotiable && (
                    <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold px-2 py-0.5 rounded-md uppercase">
                      Price Negotiable
                    </span>
                  )}
                  <span className="text-sm font-semibold text-slate-400">
                    (${listing.priceUSD.toLocaleString()} USD)
                  </span>
                </div>

                <h1 className="text-xl font-bold text-slate-900 dark:text-white mt-2 leading-snug">
                  {listing.title}
                </h1>

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mt-3">
                  <span className="flex items-center space-x-1 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{listing.locationDetails}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center space-x-1 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>Posted {new Date(listing.createdAt).toLocaleDateString()}</span>
                  </span>
                </div>
              </div>

              {/* Verified Seller Box */}
              <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={listing.sellerAvatar}
                      alt={listing.sellerName}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-emerald-500/20"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="flex items-center space-x-1.5 font-bold text-sm text-slate-900 dark:text-white">
                        <span>{listing.sellerName}</span>
                        {listing.isVerifiedSeller && (
                          <ShieldCheck className="w-4 h-4 text-emerald-500" />
                        )}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center space-x-2">
                        <span>★ {listing.sellerRating} rating</span>
                        <span>•</span>
                        <span>{listing.sellerTotalSales} trades</span>
                      </div>
                    </div>
                  </div>

                  {onOpenSellerProfile && (
                    <button
                      onClick={() => onOpenSellerProfile(listing)}
                      className="bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-950 dark:hover:bg-emerald-900 text-emerald-800 dark:text-emerald-300 text-xs font-bold px-3 py-1.5 rounded-xl transition-all flex items-center space-x-1 cursor-pointer"
                    >
                      <Store className="w-3.5 h-3.5" />
                      <span>View Storefront</span>
                    </button>
                  )}
                </div>

                {/* Phone Contact Reveal & WhatsApp */}
                <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2">
                  <button
                    onClick={() => setShowPhone(!showPhone)}
                    className="flex items-center space-x-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{showPhone ? listing.sellerPhone : 'Show Seller Phone Number'}</span>
                  </button>

                  <a
                    href={`https://wa.me/${whatsappPhoneClean}?text=Hi%20${encodeURIComponent(listing.sellerName)},%20I%20am%20interested%20in%20your%20Kaguvi%20Classifieds%20ad:%20${encodeURIComponent(listing.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3 py-1.5 rounded-xl flex items-center space-x-1.5 shadow-xs transition-all"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-current" />
                    <span>WhatsApp Chat</span>
                  </a>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                <button
                  onClick={() => onOpenStripeCheckout(listing)}
                  className="w-full flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-3 px-4 rounded-xl shadow-md transition-all cursor-pointer"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Secure Escrow Deposit / Buy via Stripe ({symbol}{convertedPrice})</span>
                </button>

                {onOpenPromoteModal && (
                  <button
                    onClick={() => onOpenPromoteModal(listing)}
                    className="w-full flex items-center justify-center space-x-2 bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-bold text-xs py-2.5 px-4 rounded-xl transition-all cursor-pointer"
                  >
                    <Megaphone className="w-4 h-4 text-emerald-600" />
                    <span>Social Media Marketing & Broadcast Kit</span>
                  </button>
                )}

                <a
                  href={listing.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white py-1.5"
                >
                  <span>View Original Listing on Classifieds.co.zw</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>
          </div>

          {/* Detailed Attributes Specification Grid */}
          {listing.attributes.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider text-xs">
                Key Specifications
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {listing.attributes.map((attr, idx) => (
                  <div key={idx} className="bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700/60">
                    <div className="text-[10px] text-slate-400 font-medium uppercase">{attr.label}</div>
                    <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-0.5">{attr.value}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Description Section */}
          <div className="space-y-2">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider text-xs">
              Item Description
            </h3>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line bg-slate-50 dark:bg-slate-800/30 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              {listing.description}
            </p>
          </div>

          {/* In-App Direct Buyer-Seller Chat Prompts */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center space-x-2">
              <MessageSquare className="w-4 h-4 text-emerald-500" />
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                Start Instant Direct Message with {listing.sellerName}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {quickPrompts.map((promptText, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    onClose();
                    onOpenChat(listing, promptText);
                  }}
                  className="bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-medium py-2 px-3 rounded-xl transition-all"
                >
                  "{promptText}"
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
