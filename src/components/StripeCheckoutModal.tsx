import React, { useState } from 'react';
import { 
  X, 
  CreditCard, 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  Globe2, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Listing, Currency } from '../types';
import { EXCHANGE_RATES, CURRENCY_SYMBOLS } from '../data/mockData';

interface StripeCheckoutModalProps {
  listing: Listing | null;
  selectedCurrency: Currency;
  onClose: () => void;
  onPaymentSuccess: (amount: number, currency: Currency, itemTitle: string) => void;
}

export const StripeCheckoutModal: React.FC<StripeCheckoutModalProps> = ({
  listing,
  selectedCurrency,
  onClose,
  onPaymentSuccess,
}) => {
  const [activeCurrency, setActiveCurrency] = useState<Currency>(selectedCurrency);
  const [paymentType, setPaymentType] = useState<'full' | 'deposit'>('deposit');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  // Form states
  const [email, setEmail] = useState('buyer@zimtrade.co.zw');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [expiry, setExpiry] = useState('08/28');
  const [cvc, setCvc] = useState('888');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'ecocash'>('card');

  if (!listing) return null;

  const basePriceUSD = paymentType === 'deposit' ? Math.round(listing.priceUSD * 0.1) : listing.priceUSD;
  const rate = EXCHANGE_RATES[activeCurrency] || 1.0;
  const symbol = CURRENCY_SYMBOLS[activeCurrency] || '$';
  const convertedAmount = (basePriceUSD * rate).toLocaleString('en-US', {
    maximumFractionDigits: activeCurrency === 'ZiG' ? 0 : 2,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setIsCompleted(true);
      setTimeout(() => {
        onPaymentSuccess(basePriceUSD, activeCurrency, listing.title);
      }, 1500);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-900 to-teal-900 p-5 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-base">Stripe Global Checkout</h2>
              <p className="text-xs text-emerald-200">PCI DSS Level 1 Certified Escrow</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-emerald-200 hover:text-white hover:bg-emerald-800/50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        {isCompleted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 animate-bounce" />
            </div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white">Payment Confirmed!</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 max-w-xs mx-auto">
              Your payment of <span className="font-bold">{symbol}{convertedAmount}</span> for "{listing.title}" has been placed in secure Stripe escrow.
            </p>
            <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-950/50 py-2 rounded-lg">
              Push Notification & Receipt dispatched to seller {listing.sellerName}
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            
            {/* Order Summary Box */}
            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-700/80 space-y-3">
              <div className="text-xs text-slate-500 font-medium">Item Details</div>
              <div className="flex items-center space-x-3">
                <img
                  src={listing.images[0]}
                  alt={listing.title}
                  className="w-12 h-12 rounded-lg object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-xs text-slate-900 dark:text-white truncate">
                    {listing.title}
                  </div>
                  <div className="text-[11px] text-slate-500">Seller: {listing.sellerName}</div>
                </div>
              </div>

              {/* Payment Type Switcher */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setPaymentType('deposit')}
                  className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all ${
                    paymentType === 'deposit'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  10% Holding Deposit
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentType('full')}
                  className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all ${
                    paymentType === 'full'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  Full Amount
                </button>
              </div>
            </div>

            {/* Currency Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center justify-between">
                <span>Select Trade Currency</span>
                <span className="text-[10px] text-emerald-600 font-normal">Real-Time Exchange Sync</span>
              </label>

              <div className="grid grid-cols-4 gap-2">
                {(['USD', 'ZiG', 'EUR', 'GBP'] as Currency[]).map((curr) => (
                  <button
                    key={curr}
                    type="button"
                    onClick={() => setActiveCurrency(curr)}
                    className={`py-2 px-2 rounded-xl text-xs font-black border transition-all ${
                      activeCurrency === curr
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 shadow-xs'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-400'
                    }`}
                  >
                    {curr}
                  </button>
                ))}
              </div>
            </div>

            {/* Total Payable Banner */}
            <div className="bg-emerald-900 text-white p-3 rounded-xl flex items-center justify-between">
              <div>
                <div className="text-[11px] text-emerald-200 font-medium">Total Amount Due</div>
                <div className="text-2xl font-black">{symbol}{convertedAmount}</div>
              </div>
              <ShieldCheck className="w-8 h-8 text-emerald-400" />
            </div>

            {/* Payment Method Switcher (Card vs EcoCash) */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Payment Gateway</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center space-x-1.5 ${
                    paymentMethod === 'card'
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Stripe Card / Apple Pay</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('ecocash')}
                  className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center space-x-1.5 ${
                    paymentMethod === 'ecocash'
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <Globe2 className="w-4 h-4" />
                  <span>EcoCash Direct</span>
                </button>
              </div>
            </div>

            {/* Card Inputs */}
            {paymentMethod === 'card' ? (
              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">Card Number</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    required
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500 font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">Expiry Date</label>
                    <input
                      type="text"
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      required
                      placeholder="MM/YY"
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">CVC / CWW</label>
                    <input
                      type="text"
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value)}
                      required
                      placeholder="123"
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500 font-mono"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">EcoCash Mobile Number</label>
                <input
                  type="text"
                  defaultValue="+263 77 411 9022"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {isProcessing ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Encrypting & Authorizing...</span>
                </div>
              ) : (
                <>
                  <span>Pay {symbol}{convertedAmount} Now</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="text-center text-[10px] text-slate-400 flex items-center justify-center space-x-1">
              <Lock className="w-3 h-3 text-emerald-500" />
              <span>Protected by Stripe 256-bit SSL Escrow Protection</span>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
