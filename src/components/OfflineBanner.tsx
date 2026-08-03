import React from 'react';
import { WifiOff, RefreshCw, CheckCircle2 } from 'lucide-react';

interface OfflineBannerProps {
  isOffline: boolean;
  cachedCount: number;
  onSyncNow: () => void;
}

export const OfflineBanner: React.FC<OfflineBannerProps> = ({ isOffline, cachedCount, onSyncNow }) => {
  if (!isOffline) return null;

  return (
    <div className="bg-amber-500 text-slate-950 font-medium text-xs px-4 py-2 border-b border-amber-600 shadow-xs">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center space-x-2">
          <WifiOff className="w-4 h-4 text-slate-950 shrink-0" />
          <span>
            <strong className="font-extrabold">Offline Mode Active:</strong> Browsing {cachedCount} local cached listings from Classifieds.co.zw. Offline search index available.
          </span>
        </div>

        <button
          onClick={onSyncNow}
          className="bg-slate-950 text-white hover:bg-slate-800 font-bold px-3 py-1 rounded-lg text-[11px] transition-all flex items-center space-x-1 shadow-xs"
        >
          <RefreshCw className="w-3 h-3" />
          <span>Sync Real-Time Feed</span>
        </button>
      </div>
    </div>
  );
};
