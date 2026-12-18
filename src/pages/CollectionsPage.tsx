import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SlidersHorizontal, RotateCcw } from 'lucide-react';
import {
  COLLECTIONS,
  CollectionSlug,
  WATCH_PRODUCTS,
} from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';
import { Footer } from '../components/Footer';

type SortOption = 'featured' | 'new-arrivals' | 'price-asc' | 'price-desc';
type PriceRangeOption = 'all' | 'under-9500' | '9500-11000' | 'over-11000';

export const CollectionsPage: React.FC = () => {
  const { collectionSlug } = useParams<{ collectionSlug?: string }>();
  const activeCollectionParam = (collectionSlug?.toLowerCase() as CollectionSlug | undefined);
  const currentCollectionInfo = COLLECTIONS.find((c) => c.slug === activeCollectionParam);

  const [selectedCollection, setSelectedCollection] = useState<string>(
    activeCollectionParam || 'all'
  );
  const [priceRange, setPriceRange] = useState<PriceRangeOption>('all');
  const [caseMaterial, setCaseMaterial] = useState<string>('all');
  const [dialColour, setDialColour] = useState<string>('all');
  const [movementType, setMovementType] = useState<string>('all');
  const [strapMaterial, setStrapMaterial] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  useEffect(() => {
    setSelectedCollection(activeCollectionParam || 'all');
  }, [activeCollectionParam]);

  const resetFilters = () => {
    setSelectedCollection(activeCollectionParam || 'all');
    setPriceRange('all');
    setCaseMaterial('all');
    setDialColour('all');
    setMovementType('all');
    setStrapMaterial('all');
    setSortBy('featured');
  };

  const filteredProducts = useMemo(() => {
    const list = WATCH_PRODUCTS.filter((p) => {
      if (selectedCollection !== 'all' && p.collection !== selectedCollection) return false;
      if (priceRange === 'under-9500' && p.price >= 9500) return false;
      if (priceRange === '9500-11000' && (p.price < 9500 || p.price > 11000)) return false;
      if (priceRange === 'over-11000' && p.price <= 11000) return false;
      if (caseMaterial !== 'all' && p.caseMaterialLabel !== caseMaterial) return false;
      if (dialColour !== 'all' && p.dialColourLabel !== dialColour) return false;
      if (movementType !== 'all' && p.movementType !== movementType) return false;
      if (strapMaterial !== 'all' && p.strapMaterialLabel !== strapMaterial) return false;
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'new-arrivals') {
      sorted.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
    } else if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else {
      sorted.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    }
    return sorted;
  }, [
    selectedCollection,
    priceRange,
    caseMaterial,
    dialColour,
    movementType,
    strapMaterial,
    sortBy,
  ]);

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F0EBDD] pt-20">
      {/* Hero */}
      <section className="relative border-b border-[#1D1F24] overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-24">
          {currentCollectionInfo ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <Link
                  to="/collections"
                  className="inline-block text-xs uppercase tracking-[0.2em] text-[#C6A66B] hover:text-[#F0EBDD]"
                >
                  ← All Collections
                </Link>
                <p className="text-xs uppercase tracking-[0.24em] text-[#BFC1C3]">
                  CHRONOS {currentCollectionInfo.title} · {currentCollectionInfo.visualNote}
                </p>
                <h1 className="font-editorial text-5xl sm:text-6xl text-[#F0EBDD]">
                  {currentCollectionInfo.title}
                </h1>
                <p className="text-base sm:text-lg text-[#BFC1C3] leading-relaxed max-w-xl">
                  {currentCollectionInfo.description}
                </p>
              </div>
              <div className="lg:col-span-6">
                <div className="aspect-[16/10] overflow-hidden border border-[#27282C]">
                  <ResilientImage
                    src={currentCollectionInfo.heroImage}
                    alt={`${currentCollectionInfo.title} Collection`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-3xl space-y-5">
              <p className="text-xs uppercase tracking-[0.28em] text-[#C6A66B]">
                CHRONOS Horology
              </p>
              <h1 className="font-editorial text-5xl sm:text-7xl text-[#F0EBDD]">
                THE ART OF TIME.
              </h1>
              <p className="text-base sm:text-lg text-[#BFC1C3] leading-relaxed max-w-xl">
                Discover timepieces shaped by precision, character and an uncompromising attention
                to detail.
              </p>
              <p className="text-xs text-[#80694A]">
                All prices and technical figures shown across CHRONOS are illustrative demonstration specifications.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Four Curated Collections Overview (on /collections root) */}
      {!currentCollectionInfo && (
        <section className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-16 border-b border-[#1D1F24]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {COLLECTIONS.map((col) => {
              const count = WATCH_PRODUCTS.filter((p) => p.collection === col.slug).length;
              return (
                <Link
                  key={col.slug}
                  to={`/collections/${col.slug}`}
                  className="group bg-[#141518] border border-[#23252A] hover:border-[#C6A66B] transition-colors flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#08090B]">
                    <ResilientImage
                      src={col.heroImage}
                      alt={col.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#C6A66B]">
                        {count} {count === 1 ? 'Timepiece' : 'Timepieces'} · {col.visualNote}
                      </p>
                      <h2 className="font-editorial text-3xl text-[#F0EBDD] mt-2 group-hover:text-[#C6A66B] transition-colors">
                        {col.title}
                      </h2>
                      <p className="text-sm text-[#BFC1C3] mt-2 leading-relaxed">
                        {col.description}
                      </p>
                    </div>
                    <span className="text-xs uppercase tracking-[0.18em] text-[#F0EBDD] group-hover:text-[#C6A66B] pt-3 border-t border-[#23252A]">
                      Explore {col.title} →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Filter & Sort Controls + Product Grid */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-14 space-y-10">
        <div className="bg-[#141518] border border-[#23252A] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#23252A]">
            <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-[#F0EBDD]">
              <SlidersHorizontal className="w-4 h-4 text-[#C6A66B]" />
              <span>Filter &amp; Sort Catalogue</span>
              <span className="text-[#80694A] font-mono tabular-nums ml-2">
                ({filteredProducts.length} shown)
              </span>
            </div>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#BFC1C3] hover:text-[#C6A66B] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
            {!currentCollectionInfo && (
              <div>
                <label htmlFor="filter-collection" className="block text-[11px] uppercase tracking-[0.16em] text-[#BFC1C3] mb-1.5">
                  Collection
                </label>
                <select
                  id="filter-collection"
                  value={selectedCollection}
                  onChange={(e) => setSelectedCollection(e.target.value)}
                  className="w-full bg-[#08090B] border border-[#2A2C32] px-3 py-2.5 text-xs text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
                >
                  <option value="all">All Collections</option>
                  <option value="noir">NOIR</option>
                  <option value="aureus">AUREUS</option>
                  <option value="meridian">MERIDIAN</option>
                  <option value="atelier">ATELIER</option>
                </select>
              </div>
            )}

            <div>
              <label htmlFor="filter-price" className="block text-[11px] uppercase tracking-[0.16em] text-[#BFC1C3] mb-1.5">
                Price
              </label>
              <select
                id="filter-price"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value as PriceRangeOption)}
                className="w-full bg-[#08090B] border border-[#2A2C32] px-3 py-2.5 text-xs text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
              >
                <option value="all">All Prices</option>
                <option value="under-9500">Under $9,500</option>
                <option value="9500-11000">$9,500 – $11,000</option>
                <option value="over-11000">Over $11,000</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-case" className="block text-[11px] uppercase tracking-[0.16em] text-[#BFC1C3] mb-1.5">
                Case Material
              </label>
              <select
                id="filter-case"
                value={caseMaterial}
                onChange={(e) => setCaseMaterial(e.target.value)}
                className="w-full bg-[#08090B] border border-[#2A2C32] px-3 py-2.5 text-xs text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
              >
                <option value="all">All Cases</option>
                <option value="Black Titanium">Black Titanium</option>
                <option value="Champagne Gold">Champagne Gold</option>
                <option value="Brushed Silver">Brushed Silver</option>
                <option value="Muted Bronze">Muted Bronze</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-dial" className="block text-[11px] uppercase tracking-[0.16em] text-[#BFC1C3] mb-1.5">
                Dial Colour
              </label>
              <select
                id="filter-dial"
                value={dialColour}
                onChange={(e) => setDialColour(e.target.value)}
                className="w-full bg-[#08090B] border border-[#2A2C32] px-3 py-2.5 text-xs text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
              >
                <option value="all">All Dials</option>
                <option value="Skeleton">Skeleton</option>
                <option value="Ivory">Ivory</option>
                <option value="Midnight Blue">Midnight Blue</option>
                <option value="Obsidian Black">Obsidian Black</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-movement" className="block text-[11px] uppercase tracking-[0.16em] text-[#BFC1C3] mb-1.5">
                Movement
              </label>
              <select
                id="filter-movement"
                value={movementType}
                onChange={(e) => setMovementType(e.target.value)}
                className="w-full bg-[#08090B] border border-[#2A2C32] px-3 py-2.5 text-xs text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
              >
                <option value="all">All Movements</option>
                <option value="Automatic Skeleton">Automatic Skeleton</option>
                <option value="Automatic Open-Heart">Automatic Open-Heart</option>
                <option value="Hand-Wound Tourbillon">Hand-Wound Tourbillon</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-strap" className="block text-[11px] uppercase tracking-[0.16em] text-[#BFC1C3] mb-1.5">
                Strap Material
              </label>
              <select
                id="filter-strap"
                value={strapMaterial}
                onChange={(e) => setStrapMaterial(e.target.value)}
                className="w-full bg-[#08090B] border border-[#2A2C32] px-3 py-2.5 text-xs text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
              >
                <option value="all">All Straps</option>
                <option value="Black Leather">Black Leather</option>
                <option value="Brown Leather">Brown Leather</option>
                <option value="Blue Leather">Blue Leather</option>
                <option value="Metal Bracelet">Metal Bracelet</option>
              </select>
            </div>

            <div>
              <label htmlFor="sort-by" className="block text-[11px] uppercase tracking-[0.16em] text-[#BFC1C3] mb-1.5">
                Sort By
              </label>
              <select
                id="sort-by"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full bg-[#08090B] border border-[#2A2C32] px-3 py-2.5 text-xs text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
              >
                <option value="featured">Featured</option>
                <option value="new-arrivals">New Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center bg-[#141518] border border-[#23252A] space-y-4">
            <h2 className="font-editorial text-3xl text-[#F0EBDD]">
              No timepieces match those criteria.
            </h2>
            <p className="text-sm text-[#BFC1C3]">
              Adjust your filters or create your own configuration in the bespoke studio.
            </p>
            <div className="flex justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={resetFilters}
                className="px-6 py-3 border border-[#C6A66B] text-[#C6A66B] text-xs uppercase tracking-[0.18em] cursor-pointer"
              >
                Reset Filters
              </button>
              <Link
                to="/customize"
                className="px-6 py-3 bg-[#C6A66B] text-[#08090B] text-xs uppercase tracking-[0.18em]"
              >
                Open Customizer
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
};
