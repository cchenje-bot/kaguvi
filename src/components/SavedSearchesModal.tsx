import React, { useState } from 'react';
import { 
  X, 
  Bookmark, 
  Bell, 
  Trash2, 
  Plus, 
  Check, 
  MapPin, 
  Search,
  Sparkles
} from 'lucide-react';
import { SavedSearch, Category } from '../types';
import { CATEGORIES, CITIES } from '../data/mockData';

interface SavedSearchesModalProps {
  savedSearches: SavedSearch[];
  onTogglePushAlert: (id: string) => void;
  onDeleteSavedSearch: (id: string) => void;
  onCreateSavedSearch: (newSearch: Omit<SavedSearch, 'id' | 'createdAt' | 'newMatchesCount'>) => void;
  onRunSearch: (ss: SavedSearch) => void;
  onClose: () => void;
}

export const SavedSearchesModal: React.FC<SavedSearchesModalProps> = ({
  savedSearches,
  onTogglePushAlert,
  onDeleteSavedSearch,
  onCreateSavedSearch,
  onRunSearch,
  onClose,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [city, setCity] = useState('Harare');
  const [maxPrice, setMaxPrice] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    onCreateSavedSearch({
      title: title || query || 'Custom Alert',
      query,
      category,
      city,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      condition: 'any',
      notifyPush: true,
      notifyEmail: true,
    });
    setShowAddForm(false);
    setTitle('');
    setQuery('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
          <div className="flex items-center space-x-2">
            <Bookmark className="w-5 h-5 text-amber-500" />
            <h2 className="font-bold text-sm text-slate-900 dark:text-white">
              Saved Searches & Real-Time Push Alerts
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
          
          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Receive instant push alerts when new listings matching your criteria are posted across Zimbabwe.
            </p>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="flex items-center space-x-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-3 py-1.5 rounded-lg transition-all shadow-xs shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>New Alert</span>
            </button>
          </div>

          {/* Add New Search Form */}
          {showAddForm && (
            <form onSubmit={handleCreate} className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
              <h3 className="font-bold text-xs text-slate-900 dark:text-white uppercase tracking-wider">
                Create Push Alert
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">Alert Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Toyota Hilux in Harare"
                    required
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3 py-1.5 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">Keywords</label>
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g. Hilux, Solar 5kVA, iPhone 15"
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3 py-1.5 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-2 py-1.5 rounded-lg text-xs text-slate-900 dark:text-white"
                  >
                    <option value="all">All</option>
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">City</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-2 py-1.5 rounded-lg text-xs text-slate-900 dark:text-white"
                  >
                    {CITIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">Max Price ($)</label>
                  <input
                    type="number"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    placeholder="25000"
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-2 py-1.5 rounded-lg text-xs text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-3 py-1.5 text-xs text-slate-500 font-medium hover:underline"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-1.5 rounded-lg shadow-xs"
                >
                  Save Push Subscription
                </button>
              </div>
            </form>
          )}

          {/* Saved Searches List */}
          <div className="space-y-2">
            {savedSearches.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400">
                No saved searches yet.
              </div>
            ) : (
              savedSearches.map((ss) => (
                <div
                  key={ss.id}
                  className="p-3.5 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-700/60 flex items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-xs text-slate-900 dark:text-white">
                        {ss.title}
                      </span>
                      {ss.newMatchesCount > 0 && (
                        <span className="bg-amber-500 text-slate-950 font-black text-[10px] px-1.5 py-0.2 rounded-full">
                          {ss.newMatchesCount} new
                        </span>
                      )}
                    </div>

                    <div className="text-[11px] text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-2">
                      <span>Query: "{ss.query || 'All'}"</span>
                      <span>•</span>
                      <span>City: {ss.city}</span>
                      {ss.maxPrice && (
                        <>
                          <span>•</span>
                          <span>Max Price: ${ss.maxPrice}</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0">
                    {/* Run Search */}
                    <button
                      onClick={() => {
                        onRunSearch(ss);
                        onClose();
                      }}
                      className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-200 text-xs font-semibold flex items-center space-x-1"
                      title="Apply search filters now"
                    >
                      <Search className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Apply</span>
                    </button>

                    {/* Toggle Push Alert */}
                    <button
                      onClick={() => onTogglePushAlert(ss.id)}
                      className={`p-1.5 rounded-lg transition-colors ${
                        ss.notifyPush
                          ? 'bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-400'
                      }`}
                      title={ss.notifyPush ? 'Push notifications active' : 'Push notifications muted'}
                    >
                      <Bell className="w-4 h-4" />
                    </button>

                    {/* Delete */}
                    <button
                      onClick={() => onDeleteSavedSearch(ss.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                      title="Delete saved search"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
