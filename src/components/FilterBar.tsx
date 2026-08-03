import React, { useState } from 'react';
import { 
  Search, SlidersHorizontal, BellPlus, X, Car, Building2, Smartphone, Tractor, Sofa, Briefcase, Tag, Flame, History,
  Sparkles, Scissors, Shirt, ShoppingBag, Footprints, Baby, Gamepad2, Dumbbell, BookOpen, Dog, Beef, Egg, Sun, Zap,
  Hammer, Boxes, Home, Droplets, Drill, Plug, Shield, Utensils, Heart, Tent, Volume2, Camera, Truck, Bus, HardHat,
  Wrench, Cog, Bug, Flower2, Waves, PackageCheck, Package, Warehouse, Laptop, Code, Palette, Tv, GraduationCap,
  Stethoscope, Pill, Activity, Gem, Music, Image, UtensilsCrossed, Gamepad, Tablet, Printer, Wifi, Armchair,
  FileText, Cake, Pickaxe, FlaskConical, Blinds, Layers, Bed, Lightbulb, Bike, Anchor, Compass, Crosshair,
  ShoppingBasket, GlassWater, Calculator, Scale, Building, Plane, DollarSign, Recycle, Box
} from 'lucide-react';
import { Condition, Category } from '../types';
import { CATEGORIES } from '../data/mockData';

interface FilterBarProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  minPrice: string;
  setMinPrice: (p: string) => void;
  maxPrice: string;
  setMaxPrice: (p: string) => void;
  condition: Condition;
  setCondition: (c: Condition) => void;
  sortBy: string;
  setSortBy: (s: string) => void;
  currencySymbol: string;
  onSaveSearchAlert: () => void;
  onClearFilters: () => void;
  sellerTypeFilter?: string;
  setSellerTypeFilter?: (st: string) => void;
  urgentOnly?: boolean;
  setUrgentOnly?: (u: boolean) => void;
  onOpenSafetyTips?: () => void;
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  accommodation: <Bed className="w-4 h-4 text-emerald-500" />,
  jobs: <Briefcase className="w-4 h-4 text-blue-500" />,
  massages: <Sparkles className="w-4 h-4 text-emerald-500" />,
  vehicles: <Car className="w-4 h-4" />,
  property: <Building2 className="w-4 h-4" />,
  electronics: <Smartphone className="w-4 h-4" />,
  agriculture: <Tractor className="w-4 h-4" />,
  home: <Sofa className="w-4 h-4" />,
  'beauty-spa': <Scissors className="w-4 h-4" />,
  'fashion-men': <Shirt className="w-4 h-4" />,
  'fashion-women': <ShoppingBag className="w-4 h-4" />,
  'shoes-footwear': <Footprints className="w-4 h-4" />,
  'baby-kids': <Baby className="w-4 h-4" />,
  'toys-games': <Gamepad2 className="w-4 h-4" />,
  'sports-fitness': <Dumbbell className="w-4 h-4" />,
  'books-media': <BookOpen className="w-4 h-4" />,
  'pets-dogs': <Dog className="w-4 h-4" />,
  livestock: <Beef className="w-4 h-4" />,
  poultry: <Egg className="w-4 h-4" />,
  'solar-energy': <Sun className="w-4 h-4" />,
  generators: <Zap className="w-4 h-4" />,
  'building-supplies': <Hammer className="w-4 h-4" />,
  'cement-bricks': <Boxes className="w-4 h-4" />,
  'roofing-timber': <Home className="w-4 h-4" />,
  'plumbing-water': <Droplets className="w-4 h-4" />,
  'borehole-drilling': <Drill className="w-4 h-4" />,
  'electrical-fitting': <Plug className="w-4 h-4" />,
  'security-cctv': <Shield className="w-4 h-4" />,
  'catering-events': <Utensils className="w-4 h-4" />,
  'weddings-bridal': <Heart className="w-4 h-4" />,
  'event-equipment': <Tent className="w-4 h-4" />,
  'dj-sound': <Volume2 className="w-4 h-4" />,
  photography: <Camera className="w-4 h-4" />,
  'car-rentals': <Car className="w-4 h-4" />,
  'trucks-commercial': <Truck className="w-4 h-4" />,
  'buses-coaches': <Bus className="w-4 h-4" />,
  'heavy-machinery': <HardHat className="w-4 h-4" />,
  'auto-parts': <Wrench className="w-4 h-4" />,
  'auto-repairs': <Cog className="w-4 h-4" />,
  'car-wash': <Sparkles className="w-4 h-4" />,
  'cleaning-services': <Sparkles className="w-4 h-4" />,
  'fumigation-pest': <Bug className="w-4 h-4" />,
  'landscaping-gardening': <Flower2 className="w-4 h-4" />,
  'swimming-pools': <Waves className="w-4 h-4" />,
  'welding-fabrication': <Flame className="w-4 h-4" />,
  'borehole-water': <Truck className="w-4 h-4" />,
  'freight-logistics': <PackageCheck className="w-4 h-4" />,
  'removals-moving': <Package className="w-4 h-4" />,
  'storage-warehousing': <Warehouse className="w-4 h-4" />,
  'it-computer-repairs': <Laptop className="w-4 h-4" />,
  'web-software-dev': <Code className="w-4 h-4" />,
  'graphic-design': <Palette className="w-4 h-4" />,
  'signage-billboards': <Tv className="w-4 h-4" />,
  'tutoring-lessons': <GraduationCap className="w-4 h-4" />,
  'driving-schools': <Car className="w-4 h-4" />,
  'medical-health': <Stethoscope className="w-4 h-4" />,
  'pharmacy-wellness': <Pill className="w-4 h-4" />,
  'fitness-training': <Activity className="w-4 h-4" />,
  'jewelry-watches': <Gem className="w-4 h-4" />,
  'bags-luggage': <ShoppingBag className="w-4 h-4" />,
  'musical-instruments': <Music className="w-4 h-4" />,
  'art-antiques': <Image className="w-4 h-4" />,
  'handicrafts-curios': <Sparkles className="w-4 h-4" />,
  'kitchen-appliances': <UtensilsCrossed className="w-4 h-4" />,
  'laundry-washing': <Shirt className="w-4 h-4" />,
  'tv-home-audio': <Tv className="w-4 h-4" />,
  'gaming-consoles': <Gamepad className="w-4 h-4" />,
  'cameras-optics': <Camera className="w-4 h-4" />,
  'mobile-phones': <Smartphone className="w-4 h-4" />,
  'tablets-ereaders': <Tablet className="w-4 h-4" />,
  'laptops-computers': <Laptop className="w-4 h-4" />,
  'printers-scanners': <Printer className="w-4 h-4" />,
  'networking-wifi': <Wifi className="w-4 h-4" />,
  'office-furniture': <Armchair className="w-4 h-4" />,
  'stationery-supplies': <FileText className="w-4 h-4" />,
  'restaurant-equipment': <Flame className="w-4 h-4" />,
  'commercial-fridges': <Box className="w-4 h-4" />,
  'bakery-equipment': <Cake className="w-4 h-4" />,
  'butchery-equipment': <Utensils className="w-4 h-4" />,
  'mining-equipment': <Pickaxe className="w-4 h-4" />,
  'industrial-machinery': <Cog className="w-4 h-4" />,
  'safety-protective-gear': <Shield className="w-4 h-4" />,
  'chemicals-raw-materials': <FlaskConical className="w-4 h-4" />,
  'packaging-containers': <Package className="w-4 h-4" />,
  'tailoring-sewing': <Scissors className="w-4 h-4" />,
  'curtains-blinds': <Blinds className="w-4 h-4" />,
  'carpets-rugs': <Layers className="w-4 h-4" />,
  'bedding-linen': <Bed className="w-4 h-4" />,
  'lighting-fixtures': <Lightbulb className="w-4 h-4" />,
  'bicycles-cycling': <Bike className="w-4 h-4" />,
  'motorbikes-scooters': <Bike className="w-4 h-4" />,
  'quads-atv': <Car className="w-4 h-4" />,
  'boats-marine': <Anchor className="w-4 h-4" />,
  'camping-outdoor': <Compass className="w-4 h-4" />,
  'hunting-archery': <Crosshair className="w-4 h-4" />,
  'food-catering-supplies': <ShoppingBasket className="w-4 h-4" />,
  'beverages-drinks': <GlassWater className="w-4 h-4" />,
  'financial-accounting': <Calculator className="w-4 h-4" />,
  'legal-services': <Scale className="w-4 h-4" />,
  'real-estate-agents': <Building className="w-4 h-4" />,
  'travel-tourism': <Plane className="w-4 h-4" />,
  'forex-financial': <DollarSign className="w-4 h-4" />,
  'waste-recycling': <Recycle className="w-4 h-4" />,
  'fire-protection': <Flame className="w-4 h-4" />,
  'solar-geysers': <Sun className="w-4 h-4" />,
  'general-services': <Wrench className="w-4 h-4" />,
};

interface TrendingTag {
  label: string;
  category?: string;
  query?: string;
}

const TRENDING_TAGS: TrendingTag[] = [
  { label: 'Solar', query: 'Solar', category: 'electronics' },
  { label: 'Vehicles', category: 'vehicles' },
  { label: 'Property', category: 'property' },
  { label: 'Toyota Hilux', query: 'Toyota Hilux', category: 'vehicles' },
  { label: 'Agriculture', category: 'agriculture' },
  { label: 'iPhone', query: 'iPhone', category: 'electronics' },
  { label: 'Generators', query: 'Generator' },
];

export const FilterBar: React.FC<FilterBarProps> = ({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  condition,
  setCondition,
  sortBy,
  setSortBy,
  currencySymbol,
  onSaveSearchAlert,
  onClearFilters,
  sellerTypeFilter = 'all',
  setSellerTypeFilter,
  urgentOnly = false,
  setUrgentOnly,
  onOpenSafetyTips,
}) => {
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('zw_classifieds_recent_searches');
      return saved ? JSON.parse(saved) : ['Toyota Hilux', 'Solar Package', '3 Bed House Harare'];
    } catch {
      return ['Toyota Hilux', 'Solar Package', '3 Bed House Harare'];
    }
  });

  const saveRecentSearch = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    setRecentSearches((prev) => {
      const filtered = prev.filter((item) => item.toLowerCase() !== trimmed.toLowerCase());
      const updated = [trimmed, ...filtered].slice(0, 5);
      try {
        localStorage.setItem('zw_classifieds_recent_searches', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  const removeRecentSearch = (qToRemove: string) => {
    setRecentSearches((prev) => {
      const updated = prev.filter((item) => item.toLowerCase() !== qToRemove.toLowerCase());
      try {
        localStorage.setItem('zw_classifieds_recent_searches', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    try {
      localStorage.removeItem('zw_classifieds_recent_searches');
    } catch (e) {
      console.error(e);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      saveRecentSearch(searchQuery);
    }
  };

  const hasActiveFilters = searchQuery || selectedCategory !== 'all' || minPrice || maxPrice || condition !== 'any' || sortBy !== 'latest';

  return (
    <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-4 px-4 sm:px-6 lg:px-8 space-y-3">
      
      {/* Top Search & Filter Bar */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        
        {/* Search Input Box */}
        <form onSubmit={handleSearchSubmit} className="relative flex-1">
          <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && searchQuery.trim()) {
                saveRecentSearch(searchQuery);
              }
            }}
            placeholder="Search Toyota Hilux, 4bed house, Solar inverters, iPhone 15..."
            className="w-full pl-10 pr-10 py-2.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </form>

        {/* Quick Filter Inputs: Category, Price, Condition, Sort */}
        <div className="flex flex-wrap items-center gap-2">

          {/* Category Dropdown */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-medium py-2 px-3 rounded-xl focus:outline-hidden cursor-pointer max-w-[180px] truncate"
          >
            <option value="all">Category: All ({CATEGORIES.length})</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name} ({cat.count})
              </option>
            ))}
          </select>
          
          {/* Price Range */}
          <div className="flex items-center space-x-1.5 bg-slate-50 dark:bg-slate-800/80 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
            <span className="text-xs text-slate-500 font-semibold">{currencySymbol}</span>
            <input
              type="number"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="Min"
              className="w-16 bg-transparent text-xs text-slate-800 dark:text-slate-100 focus:outline-hidden"
            />
            <span className="text-slate-300 text-xs">-</span>
            <input
              type="number"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="Max"
              className="w-16 bg-transparent text-xs text-slate-800 dark:text-slate-100 focus:outline-hidden"
            />
          </div>

          {/* Condition Dropdown */}
          <select
            value={condition}
            onChange={(e) => setCondition(e.target.value as Condition)}
            className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-medium py-2 px-3 rounded-xl focus:outline-hidden cursor-pointer"
          >
            <option value="any">Condition: Any</option>
            <option value="new">Brand New</option>
            <option value="like-new">Like New</option>
            <option value="used">Used</option>
            <option value="refurbished">Refurbished</option>
          </select>

          {/* Seller Type Dropdown */}
          {setSellerTypeFilter && (
            <select
              value={sellerTypeFilter}
              onChange={(e) => setSellerTypeFilter(e.target.value)}
              className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-medium py-2 px-3 rounded-xl focus:outline-hidden cursor-pointer"
            >
              <option value="all">Seller: All</option>
              <option value="private">Private Sellers</option>
              <option value="dealer">Dealers & Businesses</option>
            </select>
          )}

          {/* Urgent Ads Toggle Button */}
          {setUrgentOnly && (
            <button
              type="button"
              onClick={() => setUrgentOnly(!urgentOnly)}
              className={`flex items-center space-x-1 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                urgentOnly
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-rose-500 hover:text-rose-600'
              }`}
            >
              <Zap className={`w-3.5 h-3.5 ${urgentOnly ? 'fill-current' : 'text-rose-500'}`} />
              <span>URGENT Ads</span>
            </button>
          )}

          {/* Sort By Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-medium py-2 px-3 rounded-xl focus:outline-hidden cursor-pointer"
          >
            <option value="latest">Sort: Latest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="popular">Most Popular</option>
          </select>

          {/* Safety Center Guide Button */}
          {onOpenSafetyTips && (
            <button
              type="button"
              onClick={onOpenSafetyTips}
              className="flex items-center space-x-1.5 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-bold text-xs px-3 py-2 rounded-xl transition-all cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5 text-emerald-600" />
              <span className="hidden lg:inline">Safety First</span>
            </button>
          )}

          {/* Save Search Push Alert Trigger */}
          <button
            onClick={onSaveSearchAlert}
            className="flex items-center space-x-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-3 py-2 rounded-xl transition-all shadow-xs cursor-pointer"
            title="Save this search to receive push notifications when new matching listings are posted"
          >
            <BellPlus className="w-4 h-4" />
            <span className="hidden sm:inline">Save Alert</span>
          </button>

          {/* Clear Filters Button */}
          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="text-xs text-rose-600 dark:text-rose-400 hover:underline px-2 font-medium cursor-pointer"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* Recent Searches Row */}
      {recentSearches.length > 0 && (
        <div className="max-w-7xl mx-auto flex items-center space-x-2 text-xs overflow-x-auto scrollbar-none py-0.5">
          <div className="flex items-center space-x-1 text-slate-500 dark:text-slate-400 font-bold shrink-0 mr-1 text-[11px] uppercase tracking-wider">
            <History className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span>Recent:</span>
          </div>

          <div className="flex items-center space-x-1.5 overflow-x-auto scrollbar-none flex-1">
            {recentSearches.map((query) => (
              <div
                key={query}
                className="inline-flex items-center bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80 rounded-lg text-xs font-medium px-2.5 py-1 space-x-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all shrink-0"
              >
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery(query);
                    saveRecentSearch(query);
                  }}
                  className="hover:underline flex items-center space-x-1 cursor-pointer"
                >
                  <span>{query}</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeRecentSearch(query);
                  }}
                  className="text-slate-400 hover:text-rose-500 p-0.5 cursor-pointer rounded-full hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
                  title="Remove search"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={clearRecentSearches}
              className="text-[10px] text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 underline ml-1 shrink-0 cursor-pointer"
            >
              Clear history
            </button>
          </div>
        </div>
      )}

      {/* Trending Tags Row */}
      <div className="max-w-7xl mx-auto flex items-center space-x-2 text-xs overflow-x-auto scrollbar-none py-0.5">
        <div className="flex items-center space-x-1 text-slate-500 dark:text-slate-400 font-bold shrink-0 mr-1 text-[11px] uppercase tracking-wider">
          <Flame className="w-3.5 h-3.5 text-amber-500 shrink-0" />
          <span>Trending:</span>
        </div>

        <div className="flex items-center space-x-1.5 overflow-x-auto scrollbar-none">
          {TRENDING_TAGS.map((tag) => {
            const isActive =
              (tag.query && searchQuery.toLowerCase().includes(tag.query.toLowerCase())) ||
              (!tag.query && tag.category && selectedCategory === tag.category);

            return (
              <button
                key={tag.label}
                onClick={() => {
                  if (tag.query) {
                    setSearchQuery(tag.query);
                    saveRecentSearch(tag.query);
                  } else {
                    setSearchQuery('');
                  }
                  if (tag.category) {
                    setSelectedCategory(tag.category);
                  } else {
                    setSelectedCategory('all');
                  }
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex items-center space-x-1 cursor-pointer ${
                  isActive
                    ? 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700 shadow-2xs'
                    : 'bg-slate-100 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-transparent'
                }`}
              >
                <span>#{tag.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Pills Slider */}
      <div className="max-w-7xl mx-auto flex items-center space-x-2 overflow-x-auto scrollbar-none pt-1">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950 shadow-xs'
              : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <Tag className="w-3.5 h-3.5" />
          <span>All Categories</span>
        </button>

        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                isSelected
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {CATEGORY_ICONS[cat.id] || <Tag className="w-3.5 h-3.5" />}
              <span>{cat.name}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isSelected ? 'bg-emerald-700 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}`}>
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
