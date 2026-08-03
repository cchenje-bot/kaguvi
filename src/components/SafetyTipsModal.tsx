import React from 'react';
import { ShieldCheck, AlertTriangle, Lock, Eye, MapPin, X, CheckCircle2 } from 'lucide-react';

interface SafetyTipsModalProps {
  onClose: () => void;
}

export const SafetyTipsModal: React.FC<SafetyTipsModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8 p-6 space-y-5">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
                Kaguvi Classifieds Safety & Scam Prevention
              </h2>
              <p className="text-xs text-slate-500">Protecting buyers & sellers across online trade</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Core Rules List */}
        <div className="space-y-3 text-xs">
          
          <div className="flex items-start space-x-3 p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-xl">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold text-amber-900 dark:text-amber-200">Never Pay Upfront</span>
              <p className="text-amber-800 dark:text-amber-300">
                Do not transfer money via wire, EcoCash, ZiG, or bank transfer prior to inspecting the item in person.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-xl">
            <MapPin className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold text-slate-900 dark:text-slate-100">Meet in Public Places</span>
              <p className="text-slate-600 dark:text-slate-300">
                Arrange viewings in well-lit, busy public areas like shopping centers, police station parking, or busy gas stations.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-xl">
            <Eye className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold text-slate-900 dark:text-slate-100">Inspect Before Final Payment</span>
              <p className="text-slate-600 dark:text-slate-300">
                Test electronics, check vehicle registration & ZIMRA customs clearance documents, and verify serial numbers before handing over cash.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-xl">
            <Lock className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold text-slate-900 dark:text-slate-100">Beware Fake Proof of Payment</span>
              <p className="text-slate-600 dark:text-slate-300">
                Verify incoming funds directly inside your banking app or SMS rather than relying on a buyer's printed or emailed slip.
              </p>
            </div>
          </div>

        </div>

        {/* Verification guarantee */}
        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/60 rounded-xl flex items-center space-x-2 text-xs text-emerald-900 dark:text-emerald-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Look for the <strong>ID Verified Seller</strong> badge on listings for safer transactions.</span>
        </div>

        {/* Action button */}
        <button
          onClick={onClose}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 rounded-xl transition-all cursor-pointer"
        >
          I Understand & Agree
        </button>

      </div>
    </div>
  );
};
