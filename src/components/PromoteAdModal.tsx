import React, { useState } from 'react';
import { 
  X, 
  Share2, 
  MessageCircle, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Copy, 
  Check, 
  QrCode, 
  Sparkles, 
  Megaphone,
  Download,
  ExternalLink,
  Zap,
  Tag
} from 'lucide-react';
import { Listing, Currency } from '../types';
import { EXCHANGE_RATES, CURRENCY_SYMBOLS } from '../data/mockData';

interface PromoteAdModalProps {
  listing: Listing;
  selectedCurrency: Currency;
  onClose: () => void;
}

export const PromoteAdModal: React.FC<PromoteAdModalProps> = ({
  listing,
  selectedCurrency,
  onClose,
}) => {
  const [copiedText, setCopiedText] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeTab, setActiveTab] = useState<'whatsapp' | 'social' | 'poster'>('whatsapp');

  const rate = EXCHANGE_RATES[selectedCurrency] || 1;
  const convertedPrice = Math.round(listing.priceUSD * rate).toLocaleString();
  const symbol = CURRENCY_SYMBOLS[selectedCurrency] || '$';

  const shareUrl = `${window.location.origin}?ad=${listing.id}`;
  const whatsappPhone = listing.sellerWhatsapp || listing.sellerPhone.replace(/[^0-9]/g, '');

  // Pre-formatted copy for WhatsApp Groups & Statuses
  const whatsappPost = `🔥 *FOR SALE / AVAILABLE ON KAGUVI CLASSIFIEDS* 🔥
📌 *${listing.title}*
💰 *Price:* ${symbol}${convertedPrice} (${listing.isNegotiable ? 'Negotiable' : 'Fixed'})
📍 *Location:* ${listing.city} (${listing.locationDetails})
✅ *Condition:* ${listing.condition.toUpperCase()}
📞 *Contact Seller:* ${listing.sellerPhone}

📝 *Details:*
${listing.description.substring(0, 180)}...

🔗 *View Full Ad & Images:*
${shareUrl}

#KaguviClassifieds #Zimbabwe #Trade #${listing.category}`;

  const handleCopyText = () => {
    navigator.clipboard.writeText(whatsappPost);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const shareWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(whatsappPost)}`;
    window.open(url, '_blank');
  };

  const shareFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(listing.title)}`;
    window.open(url, '_blank');
  };

  const shareTwitter = () => {
    const text = `Check out this listing on Kaguvi Classifieds: ${listing.title} for ${symbol}${convertedPrice}!`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`;
    window.open(url, '_blank');
  };

  const shareLinkedIn = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-6 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-5 bg-linear-to-r from-emerald-600 to-teal-700 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-white/20 backdrop-blur-md rounded-xl">
              <Megaphone className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-extrabold text-lg">Social Marketing & Ad Booster</h2>
              <p className="text-xs text-emerald-100">Market "{listing.title}" across social media platforms</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 bg-black/20 hover:bg-black/40 text-white rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-2 gap-2 text-xs">
          <button
            onClick={() => setActiveTab('whatsapp')}
            className={`flex-1 py-2 px-3 font-bold rounded-xl flex items-center justify-center space-x-1.5 transition-all cursor-pointer ${
              activeTab === 'whatsapp'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>WhatsApp Group Broadcast</span>
          </button>

          <button
            onClick={() => setActiveTab('social')}
            className={`flex-1 py-2 px-3 font-bold rounded-xl flex items-center justify-center space-x-1.5 transition-all cursor-pointer ${
              activeTab === 'social'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <Share2 className="w-4 h-4" />
            <span>Social Platforms</span>
          </button>

          <button
            onClick={() => setActiveTab('poster')}
            className={`flex-1 py-2 px-3 font-bold rounded-xl flex items-center justify-center space-x-1.5 transition-all cursor-pointer ${
              activeTab === 'poster'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <QrCode className="w-4 h-4" />
            <span>Visual Marketing Card</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          
          {/* TAB 1: WHATSAPP GROUP BROADCAST */}
          {activeTab === 'whatsapp' && (
            <div className="space-y-4">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 rounded-xl text-xs text-emerald-900 dark:text-emerald-200 space-y-1">
                <span className="font-bold flex items-center space-x-1">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span>Optimized for WhatsApp Groups & Status Broadcasts</span>
                </span>
                <p>
                  Copy or post this pre-formatted advertisement directly to your buying & selling groups to maximize buyer reach!
                </p>
              </div>

              <div className="relative">
                <textarea
                  value={whatsappPost}
                  readOnly
                  rows={8}
                  className="w-full p-3.5 bg-slate-900 text-emerald-300 font-mono text-xs rounded-xl border border-slate-700 leading-relaxed focus:outline-hidden resize-none"
                />
                <button
                  onClick={handleCopyText}
                  className="absolute top-3 right-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3 py-1.5 rounded-lg flex items-center space-x-1 shadow-md transition-all cursor-pointer"
                >
                  {copiedText ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedText ? 'Copied Post!' : 'Copy Post Text'}</span>
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={shareWhatsApp}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3 rounded-xl flex items-center justify-center space-x-2 shadow-md transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Share directly to WhatsApp</span>
                </button>

                <button
                  onClick={handleCopyLink}
                  className="flex-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs py-3 rounded-xl flex items-center justify-center space-x-2 transition-all cursor-pointer"
                >
                  {copiedLink ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedLink ? 'Direct Link Copied!' : 'Copy Listing Web Link'}</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: SOCIAL MEDIA PLATFORMS */}
          {activeTab === 'social' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Instantly broadcast this listing across your favorite social networks to gain views, followers, and instant buyer calls:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                
                <button
                  onClick={shareFacebook}
                  className="p-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl flex items-center space-x-3 shadow-md transition-all cursor-pointer"
                >
                  <Facebook className="w-5 h-5 fill-current" />
                  <div className="text-left">
                    <div>Share on Facebook</div>
                    <span className="text-[10px] font-normal text-blue-100">Post to feed, groups & pages</span>
                  </div>
                </button>

                <button
                  onClick={shareTwitter}
                  className="p-3.5 bg-slate-900 hover:bg-black text-white font-bold text-xs rounded-xl flex items-center space-x-3 shadow-md transition-all cursor-pointer"
                >
                  <Twitter className="w-5 h-5 fill-current" />
                  <div className="text-left">
                    <div>Share on X / Twitter</div>
                    <span className="text-[10px] font-normal text-slate-400">Tweet to your audience</span>
                  </div>
                </button>

                <button
                  onClick={shareLinkedIn}
                  className="p-3.5 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs rounded-xl flex items-center space-x-3 shadow-md transition-all cursor-pointer"
                >
                  <Linkedin className="w-5 h-5 fill-current" />
                  <div className="text-left">
                    <div>Share on LinkedIn</div>
                    <span className="text-[10px] font-normal text-blue-100">Great for jobs & property</span>
                  </div>
                </button>

                <button
                  onClick={handleCopyLink}
                  className="p-3.5 bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 font-bold text-xs rounded-xl flex items-center space-x-3 transition-all cursor-pointer"
                >
                  <Copy className="w-5 h-5 text-emerald-600" />
                  <div className="text-left">
                    <div>Copy Direct Web Link</div>
                    <span className="text-[10px] font-normal text-emerald-700 dark:text-emerald-400">Share anywhere on web</span>
                  </div>
                </button>

              </div>

              {/* Meta tags preview badge */}
              <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 text-xs space-y-1">
                <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-1">
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                  <span>Rich Social Card Preview Enabled</span>
                </span>
                <p className="text-slate-500 text-[11px]">
                  When you share this link, Facebook, X, and WhatsApp will automatically generate high-resolution image thumbnails and key details.
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: VISUAL MARKETING CARD & QR CODE */}
          {activeTab === 'poster' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Visual flyer card generated for Instagram Stories, status posts, or printed flyers:
              </p>

              {/* Digital Flyer Preview */}
              <div className="p-5 bg-linear-to-br from-slate-900 via-slate-950 to-emerald-950 text-white rounded-2xl border border-emerald-500/30 shadow-xl space-y-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
                
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-7 h-7 bg-emerald-500 rounded-lg flex items-center justify-center font-black text-slate-950 text-sm">
                      K
                    </div>
                    <span className="font-black text-sm text-emerald-400">Kaguvi Classifieds</span>
                  </div>
                  <span className="text-[10px] font-bold bg-white/10 px-2.5 py-0.5 rounded-full uppercase">
                    Official Ad Poster
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <img
                    src={listing.images[0]}
                    alt={listing.title}
                    className="w-full sm:w-32 h-32 object-cover rounded-xl ring-2 ring-emerald-500/40"
                  />
                  <div className="space-y-1.5 text-left flex-1">
                    <h3 className="font-extrabold text-sm line-clamp-2">{listing.title}</h3>
                    <div className="text-lg font-black text-emerald-400">
                      {symbol}{convertedPrice} {listing.isNegotiable && <span className="text-xs font-normal text-emerald-200">(Neg.)</span>}
                    </div>
                    <p className="text-[11px] text-slate-400 line-clamp-2">{listing.description}</p>
                    <div className="text-[10px] text-slate-300 font-semibold flex items-center space-x-2">
                      <span>📍 {listing.city}</span>
                      <span>•</span>
                      <span>📞 {listing.sellerPhone}</span>
                    </div>
                  </div>
                </div>

                {/* Simulated QR Code for Print */}
                <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[11px]">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-white p-1 rounded-lg flex items-center justify-center text-slate-950">
                      <QrCode className="w-10 h-10" />
                    </div>
                    <div className="text-left space-y-0.5">
                      <span className="font-bold text-slate-200">Scan QR Code to Buy</span>
                      <p className="text-[10px] text-slate-400">Instant contact & seller verification</p>
                    </div>
                  </div>

                  <button
                    onClick={handleCopyLink}
                    className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-xs px-3 py-2 rounded-xl transition-all cursor-pointer"
                  >
                    Copy Poster Link
                  </button>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
