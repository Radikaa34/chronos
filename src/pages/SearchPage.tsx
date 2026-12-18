import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { WATCH_PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { Footer } from '../components/Footer';

const SUGGESTIONS = ['Skeleton', 'Champagne Gold', 'Midnight Blue', 'Tourbillon', 'NOIR', 'Ivory'];

export const SearchPage: React.FC = () => {
  const { recentSearches, addRecentSearch, clearRecentSearches } = useStore();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return WATCH_PRODUCTS;
    return WATCH_PRODUCTS.filter((p) =>
      [
        p.name,
        p.collectionLabel,
        p.caseMaterialLabel,
        p.dialColourLabel,
        p.movementType,
        p.strapMaterialLabel,
        p.description,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      addRecentSearch(query.trim());
    }
  };

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F0EBDD] pt-20">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-14 space-y-10">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs uppercase tracking-[0.24em] text-[#C6A66B]">Catalogue Search</p>
          <h1 className="font-editorial text-4xl sm:text-6xl text-[#F0EBDD]">
            Find Your Timepiece.
          </h1>
          <form onSubmit={handleSubmit} className="relative flex items-center">
            <Search className="w-5 h-5 text-[#C6A66B] absolute left-4 pointer-events-none" />
            <label htmlFor="catalogue-search" className="sr-only">
              Search CHRONOS watches
            </label>
            <input
              id="catalogue-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, collection, case material, dial, or movement..."
              className="w-full bg-[#141518] border border-[#2A2C32] pl-12 pr-24 py-4 text-sm text-[#F0EBDD] placeholder:text-[#80694A] focus:outline-none focus:border-[#C6A66B]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-4 text-xs uppercase tracking-[0.14em] text-[#BFC1C3] hover:text-[#F0EBDD] inline-flex items-center gap-1 cursor-pointer"
              >
                <X className="w-4 h-4" /> Clear
              </button>
            )}
          </form>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#80694A] mr-1">
              Suggestions:
            </span>
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setQuery(s);
                  addRecentSearch(s);
                }}
                className="px-3 py-1 bg-[#141518] border border-[#27282C] text-xs text-[#BFC1C3] hover:border-[#C6A66B] hover:text-[#F0EBDD] cursor-pointer"
              >
                {s}
              </button>
            ))}
          </div>

          {recentSearches.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#80694A] mr-1">
                Recent:
              </span>
              {recentSearches.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="px-3 py-1 border border-[#23252A] text-xs text-[#C6A66B] hover:border-[#C6A66B] cursor-pointer"
                >
                  {term}
                </button>
              ))}
              <button
                type="button"
                onClick={clearRecentSearches}
                className="text-[11px] underline text-[#80694A] hover:text-[#F0EBDD] ml-2 cursor-pointer"
              >
                Clear history
              </button>
            </div>
          )}
        </div>

        <div className="pt-6 border-t border-[#1D1F24]">
          <p className="text-xs uppercase tracking-[0.18em] text-[#BFC1C3] mb-6">
            {query.trim()
              ? `${results.length} matching ${results.length === 1 ? 'timepiece' : 'timepieces'} for “${query}”`
              : `All ${results.length} Timepieces`}
          </p>

          {results.length === 0 ? (
            <div className="py-16 text-center bg-[#141518] border border-[#23252A] space-y-4">
              <h2 className="font-editorial text-3xl text-[#F0EBDD]">No matching timepieces.</h2>
              <p className="text-sm text-[#BFC1C3]">
                Try searching by material (Titanium, Gold, Bronze) or dial (Skeleton, Ivory, Midnight Blue).
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="px-6 py-3 border border-[#C6A66B] text-[#C6A66B] text-xs uppercase tracking-[0.16em] cursor-pointer"
              >
                Clear Search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};
