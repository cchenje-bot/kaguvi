import React from 'react';
import { 
  Search, 
  Bell, 
  Heart, 
  MessageSquare, 
  Bookmark, 
  Sun, 
  Moon, 
  ShieldCheck, 
  PlusCircle, 
  BarChart3, 
  Activity, 
  Globe, 
  CheckCircle2,
  Wifi,
  WifiOff
} from 'lucide-react';
import { Currency, UserProfile } from '../types';
import { CURRENCY_SYMBOLS, CITIES } from '../data/mockData';

interface HeaderProps {
  activeTab: 'explore' | 'messages' | 'analytics' | 'system';
  setActiveTab: (tab: 'explore' | 'messages' | 'analytics' | 'system') => void;
  selectedCurrency: Currency;
  setSelectedCurrency: (c: Currency) => void;
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
  unreadNotifsCount: number;
  unreadChatsCount: number;
  favoritesCount: number;
  savedSearchesCount: number;
  onOpenNotifications: () => void;
  onOpenSavedSearches: () => void;
  onOpenPostAd: () => void;
  onOpenVerification: () => void;
  user: UserProfile;
  isOfflineMode: boolean;
  setIsOfflineMode: (off: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  selectedCurrency,
  setSelectedCurrency,
  selectedCity,
  setSelectedCity,
  isDarkMode,
  setIsDarkMode,
  unreadNotifsCount,
  unreadChatsCount,
  favoritesCount,
  savedSearchesCount,
  onOpenNotifications,
  onOpenSavedSearches,
  onOpenPostAd,
  onOpenVerification,
  user,
  isOfflineMode,
  setIsOfflineMode,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md transition-colors duration-200">
      {/* Top Utility Bar */}
      <div className="bg-emerald-900 dark:bg-emerald-950 text-emerald-100 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-3">
            <span className="inline-flex items-center font-medium bg-emerald-800 dark:bg-emerald-900 text-emerald-200 px-2 py-0.5 rounded text-[11px]">
              <Globe className="w-3 h-3 mr-1" /> Kaguvi Classifieds
            </span>
            <span className="hidden sm:inline text-emerald-300">
              Zimbabwe's trusted marketplace for jobs, rooms, cars, electronics & trade
            </span>
          </div>

          <div className="flex items-center space-x-4">
            {/* Multi-Currency Switcher */}
            <div className="flex items-center space-x-1">
              <span className="text-emerald-300 text-[11px] mr-1 hidden md:inline">Currency:</span>
              {(['USD', 'ZiG', 'EUR', 'GBP'] as Currency[]).map((curr) => (
                <button
                  key={curr}
                  onClick={() => setSelectedCurrency(curr)}
                  className={`px-1.5 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                    selectedCurrency === curr
                      ? 'bg-amber-400 text-slate-950 shadow-xs'
                      : 'text-emerald-200 hover:bg-emerald-800'
                  }`}
                  title={`Switch pricing to ${curr}`}
                >
                  {curr}
                </button>
              ))}
            </div>

            {/* Simulated Offline Mode Toggle */}
            <button
              onClick={() => setIsOfflineMode(!isOfflineMode)}
              className={`flex items-center space-x-1 px-2 py-0.5 rounded text-[11px] transition-colors ${
                isOfflineMode
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'bg-emerald-800 text-emerald-200 hover:bg-emerald-700'
              }`}
              title={isOfflineMode ? 'Viewing Offline Cached Listings' : 'Simulate Offline Mode'}
            >
              {isOfflineMode ? <WifiOff className="w-3 h-3 text-slate-950" /> : <Wifi className="w-3 h-3 text-emerald-300" />}
              <span>{isOfflineMode ? 'Offline Mode' : 'Online Sync'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-4">
          
          {/* Brand Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('explore')}>
            <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white font-black text-xl shadow-md shadow-emerald-500/20">
              K
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                  Kaguvi <span className="text-emerald-600 dark:text-emerald-400">Classifieds</span>
                </span>
                <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider border border-emerald-200 dark:border-emerald-800">
                  Zimbabwe
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">
                Jobs, Accommodation, Vehicles, Property & Local Trade
              </p>
            </div>
          </div>

          {/* Location Selector */}
          <div className="hidden lg:flex items-center space-x-2 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Location:</span>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="bg-transparent text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-hidden cursor-pointer"
            >
              {CITIES.map((c) => (
                <option key={c} value={c} className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200">
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Right Action Icons & User Profile */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Post Ad Button */}
            <button
              onClick={onOpenPostAd}
              className="flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-3.5 py-2 rounded-xl shadow-xs transition-all transform active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Post Free Ad</span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Saved Searches */}
            <button
              onClick={onOpenSavedSearches}
              className="relative p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Saved Search Alerts"
            >
              <Bookmark className="w-5 h-5" />
              {savedSearchesCount > 0 && (
                <span className="absolute top-1 right-1 bg-amber-500 text-slate-950 font-extrabold text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {savedSearchesCount}
                </span>
              )}
            </button>

            {/* Notifications Bell */}
            <button
              onClick={onOpenNotifications}
              className="relative p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Push Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadNotifsCount > 0 && (
                <span className="absolute top-1 right-1 bg-rose-500 text-white font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {unreadNotifsCount}
                </span>
              )}
            </button>

            {/* Chat Messages */}
            <button
              onClick={() => setActiveTab('messages')}
              className={`relative p-2 rounded-xl transition-colors ${
                activeTab === 'messages'
                  ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title="Buyer-Seller Messages"
            >
              <MessageSquare className="w-5 h-5" />
              {unreadChatsCount > 0 && (
                <span className="absolute top-1 right-1 bg-emerald-600 text-white font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {unreadChatsCount}
                </span>
              )}
            </button>

            {/* User Profile Avatar / Verification Badge */}
            <div
              onClick={onOpenVerification}
              className="flex items-center space-x-2 pl-2 border-l border-slate-200 dark:border-slate-800 cursor-pointer group"
              title="View Profile & Verification Status"
            >
              <div className="relative">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-9 h-9 rounded-full object-cover ring-2 ring-emerald-500/30 group-hover:ring-emerald-500 transition-all"
                  referrerPolicy="no-referrer"
                />
                {user.isVerified && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 bg-white dark:bg-slate-900 rounded-full absolute -bottom-1 -right-1" />
                )}
              </div>
              <div className="hidden xl:block text-left">
                <div className="text-xs font-semibold text-slate-900 dark:text-white flex items-center space-x-1">
                  <span>{user.name}</span>
                  {user.isVerified && <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />}
                </div>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                  {user.isVerified ? 'Verified Trader' : 'Pending Verification'}
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <nav className="flex items-center space-x-1 sm:space-x-2 mt-3 pt-2 border-t border-slate-100 dark:border-slate-800/80 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('explore')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'explore'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>Explore Listings</span>
          </button>

          <button
            onClick={() => setActiveTab('messages')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'messages'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Buyer-Seller Chat</span>
          </button>

          <button
            onClick={() => setActiveTab('analytics')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'analytics'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Seller Analytics</span>
          </button>

          <button
            onClick={() => setActiveTab('system')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'system'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Activity className="w-3.5 h-3.5 text-amber-400" />
            <span>Cluster Health & Latency</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
