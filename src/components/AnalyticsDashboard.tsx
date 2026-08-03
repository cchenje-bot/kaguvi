import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Eye, 
  Users, 
  DollarSign, 
  PieChart, 
  MapPin, 
  ArrowUpRight,
  Sparkles
} from 'lucide-react';
import { AnalyticsMetric, Currency } from '../types';
import { CURRENCY_SYMBOLS, EXCHANGE_RATES } from '../data/mockData';

interface AnalyticsDashboardProps {
  selectedCurrency: Currency;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ selectedCurrency }) => {
  const rate = EXCHANGE_RATES[selectedCurrency] || 1.0;
  const symbol = CURRENCY_SYMBOLS[selectedCurrency] || '$';

  const revenueUSD = 142500;
  const convertedRevenue = (revenueUSD * rate).toLocaleString('en-US', {
    maximumFractionDigits: selectedCurrency === 'ZiG' ? 0 : 2,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 p-6 rounded-2xl text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-emerald-900/50">
        <div>
          <div className="flex items-center space-x-2">
            <BarChart3 className="w-6 h-6 text-emerald-400" />
            <h1 className="text-2xl font-black tracking-tight">Seller Performance & Conversion Analytics</h1>
          </div>
          <p className="text-xs text-emerald-200 mt-1 max-w-xl">
            Real-time insight metrics tracking buyer inquiry conversions, listing view heatmaps, and multi-currency sales performance across Zimbabwe.
          </p>
        </div>

        <div className="bg-emerald-900/80 border border-emerald-500/30 px-4 py-2 rounded-xl text-right">
          <div className="text-[10px] text-emerald-300 uppercase font-bold tracking-wider">Gross Trade Revenue</div>
          <div className="text-2xl font-black text-white">{symbol}{convertedRevenue}</div>
        </div>
      </div>

      {/* 4 Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Listing Views */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Views</span>
            <div className="p-2 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <Eye className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">4,820</div>
          <div className="flex items-center text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <ArrowUpRight className="w-4 h-4 mr-0.5" />
            <span>+18.4% vs last week</span>
          </div>
        </div>

        {/* Conversion Rate */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Inquiry Conversion</span>
            <div className="p-2 bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 rounded-xl">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">4.8%</div>
          <div className="flex items-center text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <ArrowUpRight className="w-4 h-4 mr-0.5" />
            <span>Top 5% of verified sellers</span>
          </div>
        </div>

        {/* Leads Generated */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Buyer Leads</span>
            <div className="p-2 bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 rounded-xl">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">231</div>
          <div className="flex items-center text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <ArrowUpRight className="w-4 h-4 mr-0.5" />
            <span>+12.6% chat response rate</span>
          </div>
        </div>

        {/* Total Active Ads */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Active Ad Postings</span>
            <div className="p-2 bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-xl">
              <BarChart3 className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">8 Active</div>
          <div className="text-xs text-slate-500 font-medium">All indexed on Classifieds.co.zw</div>
        </div>

      </div>

      {/* Breakdown Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Category Share Progress */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <h2 className="font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-2">
            <PieChart className="w-4 h-4 text-emerald-500" />
            <span>Listing Inquiries by Category</span>
          </h2>

          <div className="space-y-3">
            {[
              { name: 'Vehicles & Automotive', percent: 42, color: 'bg-emerald-600' },
              { name: 'Property & Real Estate', percent: 28, color: 'bg-teal-500' },
              { name: 'Electronics & Solar', percent: 18, color: 'bg-amber-500' },
              { name: 'Agriculture & Farming', percent: 8, color: 'bg-sky-500' },
              { name: 'Home & Furnishings', percent: 4, color: 'bg-indigo-500' },
            ].map((cat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <span>{cat.name}</span>
                  <span>{cat.percent}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full ${cat.color} rounded-full transition-all duration-1000`} style={{ width: `${cat.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Regional Heat Breakdown */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <h2 className="font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-emerald-500" />
            <span>Regional Buyer Engagement Distribution</span>
          </h2>

          <div className="space-y-3">
            {[
              { city: 'Harare (Central, Avondale, Borrowdale)', percent: 54, leads: 125 },
              { city: 'Bulawayo (CBD, Hillside, Kumalo)', percent: 22, leads: 51 },
              { city: 'Mutare & Eastern Highlands', percent: 11, leads: 25 },
              { city: 'Victoria Falls & Hwange', percent: 7, leads: 16 },
              { city: 'Gweru & Masvingo', percent: 6, leads: 14 },
            ].map((reg, idx) => (
              <div key={idx} className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                <div>
                  <div className="font-bold text-xs text-slate-900 dark:text-white">{reg.city}</div>
                  <div className="text-[10px] text-slate-500">{reg.leads} verified buyer leads</div>
                </div>
                <span className="font-black text-xs text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 rounded-md">
                  {reg.percent}%
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
