'use client';

import { useState } from 'react';
import { Search, X, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface Filters {
  search: string;
  listingType: 'All' | 'Sale' | 'Rent';
  bhk: 'All' | '1' | '2' | '3' | '4+';
  budgetMin?: number;
  budgetMax?: number;
}

interface FilterBarProps {
  onFilterChange: (filters: Filters) => void;
  onClear: () => void;
  className?: string;
}

export default function FilterBar({ onFilterChange, onClear, className }: FilterBarProps) {
  const [filters, setFilters] = useState<Filters>({
    search: '',
    listingType: 'All',
    bhk: 'All',
  });

  const handleChange = (newFilters: Partial<Filters>) => {
    const updated = { ...filters, ...newFilters };
    setFilters(updated);
    onFilterChange(updated);
  };

  const handleClear = () => {
    const cleared: Filters = {
      search: '',
      listingType: 'All',
      bhk: 'All',
    };
    setFilters(cleared);
    onClear();
  };

  const isFiltered =
    filters.search !== '' || filters.listingType !== 'All' || filters.bhk !== 'All';

  return (
    <div className={cn("relative z-30 max-w-6xl mx-auto px-4", className)}>
      <div className="bg-white rounded-[16px] shadow-[0_8px_40px_rgba(0,0,0,0.10)] border-l-4 border-l-accent p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
          {/* Property Type / Listing Type */}
          <div className="space-y-2">
            <label className="block text-[11px] font-sans font-bold text-text-secondary uppercase tracking-widest px-1">
              Listing Type
            </label>
            <div className="relative group">
              <select
                value={filters.listingType}
                onChange={(e) => handleChange({ listingType: e.target.value as any })}
                className="w-full h-12 pl-4 pr-10 bg-slate-50 border border-slate-100 rounded-xl appearance-none focus:bg-white focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none text-sm font-semibold text-primary transition-all cursor-pointer"
              >
                <option value="All">All Types</option>
                <option value="Sale">For Sale</option>
                <option value="Rent">For Rent</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none group-hover:text-accent transition-colors" size={18} />
            </div>
          </div>

          {/* BHK */}
          <div className="space-y-2">
            <label className="block text-[11px] font-sans font-bold text-text-secondary uppercase tracking-widest px-1">
              Select BHK
            </label>
            <div className="relative group">
              <select
                value={filters.bhk}
                onChange={(e) => handleChange({ bhk: e.target.value as any })}
                className="w-full h-12 pl-4 pr-10 bg-slate-50 border border-slate-100 rounded-xl appearance-none focus:bg-white focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none text-sm font-semibold text-primary transition-all cursor-pointer"
              >
                <option value="All">All BHK</option>
                <option value="1">1 BHK</option>
                <option value="2">2 BHK</option>
                <option value="3">3 BHK</option>
                <option value="4+">4+ BHK</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none group-hover:text-accent transition-colors" size={18} />
            </div>
          </div>

          {/* Search Input */}
          <div className="space-y-2">
            <label className="block text-[11px] font-sans font-bold text-text-secondary uppercase tracking-widest px-1">
              Search Location
            </label>
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-accent transition-colors" size={18} />
              <input
                type="text"
                placeholder="E.g. Manpada, Kasarvadavali..."
                value={filters.search}
                onChange={(e) => handleChange({ search: e.target.value })}
                className="w-full h-12 pl-12 pr-4 bg-slate-50 border border-slate-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none text-sm font-semibold text-primary transition-all"
              />
            </div>
          </div>

          {/* Action Button */}
          <div className="flex gap-2">
            <button
              onClick={() => onFilterChange(filters)}
              className="flex-1 h-12 bg-primary text-white rounded-full font-sans font-bold hover:bg-primary/90 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
            >
              <Search size={18} />
              Search
            </button>
            {isFiltered && (
              <button
                onClick={handleClear}
                className="w-12 h-12 bg-slate-100 text-slate-500 rounded-full hover:bg-slate-200 hover:text-primary transition-all flex items-center justify-center"
                title="Clear Filters"
              >
                <X size={20} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
