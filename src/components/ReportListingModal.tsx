import React, { useState } from 'react';
import { Flag, X, AlertOctagon, CheckCircle2 } from 'lucide-react';
import { Listing } from '../types';

interface ReportListingModalProps {
  listing: Listing;
  onClose: () => void;
}

export const ReportListingModal: React.FC<ReportListingModalProps> = ({ listing, onClose }) => {
  const [reason, setReason] = useState<string>('fraud');
  const [details, setDetails] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden p-6 space-y-4">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 rounded-xl">
              <Flag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
                Report Ad
              </h2>
              <p className="text-xs text-slate-500 truncate max-w-[200px]">{listing.title}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Report Submitted</h3>
            <p className="text-xs text-slate-500">
              Thank you for keeping Gumtree safe. Our moderation team will review this listing within 2 hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            
            <div className="space-y-1.5">
              <label className="font-bold text-slate-700 dark:text-slate-300">
                Reason for reporting:
              </label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full py-2 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 font-medium focus:outline-hidden cursor-pointer"
              >
                <option value="fraud">Suspected Fraud / Scam / Upfront Fee</option>
                <option value="prohibited">Illegal / Prohibited Item or Service</option>
                <option value="sold">Item is already sold</option>
                <option value="duplicate">Spam or Duplicate Listing</option>
                <option value="wrong_category">Misleading / Wrong Category</option>
                <option value="offensive">Inappropriate or Offensive Content</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700 dark:text-slate-300">
                Additional details (optional):
              </label>
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                rows={3}
                placeholder="Explain why this listing breaks rules or seems suspicious..."
                className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden resize-none"
              />
            </div>

            <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 rounded-xl flex items-start space-x-2 text-[11px] text-rose-800 dark:text-rose-300">
              <AlertOctagon className="w-4 h-4 shrink-0 mt-0.5" />
              <span>False reports are taken seriously. Only report listings that violate guidelines.</span>
            </div>

            <div className="flex items-center space-x-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl cursor-pointer shadow-md transition-all"
              >
                Submit Flag
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
