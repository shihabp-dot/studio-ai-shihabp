import { useState, useMemo } from 'react';
import {
  BatteryCharging,
  Cog,
  Disc3,
  Droplets,
  Search,
  Snowflake,
  ArrowUpDown,
  X,
  ArrowRight,
} from 'lucide-react';
import {
  PART_CATEGORIES,
  SHOP_INFO,
  type PartCategoryId,
  type VehicleMake,
} from '../data/shopData';
import { filterParts } from '../utils/shopLogic';

const CATEGORY_ICONS: Record<PartCategoryId, typeof Cog> = {
  engine: Cog,
  oil: Droplets,
  coolant: Snowflake,
  brakes: Disc3,
  shocks: ArrowUpDown,
  batteries: BatteryCharging,
};

const CATEGORY_TABS: { id: PartCategoryId | 'all'; label: string }[] = [
  { id: 'all', label: 'All Parts' },
  { id: 'engine', label: 'Engine' },
  { id: 'oil', label: 'Engine Oil' },
  { id: 'coolant', label: 'Coolant' },
  { id: 'brakes', label: 'Brake Pads' },
  { id: 'shocks', label: 'Shocks' },
  { id: 'batteries', label: 'Batteries' },
];

export function PartsCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<PartCategoryId | 'all'>('all');
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleMake | 'all'>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () =>
      filterParts(PART_CATEGORIES, {
        category: selectedCategory,
        vehicle: selectedVehicle,
        query,
      }),
    [selectedCategory, selectedVehicle, query]
  );

  const hasFilters = selectedCategory !== 'all' || selectedVehicle !== 'all' || query.trim() !== '';

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedVehicle('all');
    setQuery('');
  };

  return (
    <section
      id="parts"
      aria-label="What We Sell"
      className="scroll-mt-16 bg-[#0C0909] py-20 sm:py-24 px-5 sm:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#EF3B45] mb-2">
              What We Sell · Duplicate & Replacement Parts
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[0.98] text-balance">
              Parts Built for Japanese & Korean Vehicles
            </h2>
          </div>

          {/* Search input */}
          <div className="w-full lg:w-[340px]">
            <label htmlFor="parts-search" className="sr-only">
              Search spare parts or brands
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-white/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="parts-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search parts or brands (KYB, Rocky)"
                className="w-full min-h-[44px] pl-10 pr-9 rounded-lg bg-[#191313] border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#EF3B45] transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-white/50 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Filter Controls */}
        <div className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Category Segmented Bar */}
          <div
            role="tablist"
            aria-label="Filter by part category"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`min-h-[40px] px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#EF3B45] ${
                    active
                      ? 'bg-[#D61F29] text-white'
                      : 'bg-[#191313] text-white/70 hover:text-white hover:bg-[#241B1B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Vehicle Make Filter */}
          <div className="flex items-center gap-2 shrink-0 overflow-x-auto no-scrollbar">
            <span className="text-xs text-white/45 whitespace-nowrap mr-1">Vehicle:</span>
            <button
              type="button"
              onClick={() => setSelectedVehicle('all')}
              className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap transition-colors ${
                selectedVehicle === 'all'
                  ? 'bg-white text-[#0C0909]'
                  : 'text-white/65 hover:text-white border border-white/15'
              }`}
            >
              All
            </button>
            {SHOP_INFO.vehicles.map((make) => (
              <button
                key={make}
                type="button"
                onClick={() => setSelectedVehicle(make)}
                className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap transition-colors ${
                  selectedVehicle === make
                    ? 'bg-white text-[#0C0909]'
                    : 'text-white/65 hover:text-white border border-white/15'
                }`}
              >
                {make}
              </button>
            ))}
          </div>
        </div>

        {/* Count line */}
        <div className="mb-6 flex items-center justify-between text-xs text-white/55">
          <span>
            Showing <strong className="text-white tabular-nums">{filtered.length}</strong> of{' '}
            <span className="tabular-nums">{PART_CATEGORIES.length}</span> product lines
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-[#EF3B45] hover:text-white transition-colors font-medium"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Parts Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-xl bg-[#141010] border border-white/10 p-12 text-center">
            <p className="font-display text-2xl font-bold text-white">
              No matching parts found
            </p>
            <p className="text-sm text-white/60 mt-2 max-w-md mx-auto">
              Try searching a brand like Teikin, Castrol, ACDelco, MK, or KYB — or contact our sales staff directly for custom inquiries.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-lg bg-[#D61F29] hover:bg-[#B21720] text-white text-sm font-semibold transition-colors"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.id];
              return (
                <article
                  key={`${category.id}-${selectedCategory}-${selectedVehicle}-${query}`}
                  style={{ animationDelay: `${idx * 45}ms` }}
                  className="animate-card-enter group flex flex-col justify-between rounded-xl bg-[#141010] border border-white/10 p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#EF3B45]/60"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#D61F29]/15 text-[#EF3B45] shrink-0 transition-transform duration-200 group-hover:scale-105">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-mono text-white/40 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <p className="text-xs text-[#EF3B45] font-medium mb-1">
                      {category.subtitle}
                    </p>
                    <h3 className="font-display text-3xl font-bold text-white tracking-tight leading-tight">
                      {category.title}
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed mt-3">
                      {category.summary}
                    </p>

                    {/* Brands list — clean unboxed typography */}
                    <div className="mt-5 pt-4 border-t border-white/10">
                      <p className="text-xs text-white/45 mb-1.5">Available brands</p>
                      <p className="text-sm font-semibold text-white leading-relaxed">
                        {category.brands.join(' · ')}
                      </p>
                    </div>

                    {/* Items list */}
                    <div className="mt-4">
                      <p className="text-xs text-white/45 mb-1.5">Key supply</p>
                      <p className="text-xs text-white/70 leading-relaxed">
                        {category.items.join(' / ')}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/8 flex items-center justify-between gap-3">
                    <span className="text-xs text-white/50 truncate">
                      {category.vehicles.join(' · ')}
                    </span>
                    <a
                      href="#sales-team"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-white group-hover:text-[#EF3B45] transition-colors whitespace-nowrap shrink-0"
                    >
                      Ask price
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
