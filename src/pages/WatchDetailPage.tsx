import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Heart, Minus, Plus, RotateCcw, ZoomIn, X } from 'lucide-react';
import {
  CASE_MATERIAL_OPTIONS,
  IMAGES,
  STRAP_OPTIONS,
  WATCH_PRODUCTS,
  formatPrice,
  getProductBySlug,
} from '../data/products';
import {
  CameraPreset,
  WATCH_COMPONENTS_INFO,
  WatchComponentId,
  WatchConfiguration,
} from '../three/types';
import { WatchCanvas } from '../three/WatchCanvas';
import { useStore } from '../context/StoreContext';
import { ResilientImage } from '../components/ResilientImage';
import { ProductCard } from '../components/ProductCard';
import { Footer } from '../components/Footer';

export const WatchDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const product = getProductBySlug(slug || '') || WATCH_PRODUCTS[0];

  const { addToBag, isWishlisted, toggleWishlist } = useStore();
  const wishlisted = isWishlisted(product.id);

  const [config, setConfig] = useState<WatchConfiguration>(product.configuration);
  const [quantity, setQuantity] = useState(1);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('hero');
  const [viewMode, setViewMode] = useState<'3d' | 'photo'>('3d');
  const [activePhoto, setActivePhoto] = useState(product.image);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedPart, setSelectedPart] = useState<WatchComponentId | null>(null);

  useEffect(() => {
    setConfig(product.configuration);
    setQuantity(1);
    setCameraPreset('hero');
    setViewMode('3d');
    setActivePhoto(product.image);
    setSelectedPart(null);
    window.scrollTo(0, 0);
  }, [product]);

  const related = WATCH_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const handleCustomize = () => {
    navigate('/customize', { state: { initialConfig: config, sourceName: product.name } });
  };

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F0EBDD] pt-20">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-[#80694A] mb-8 flex items-center gap-2">
          <Link to="/" className="hover:text-[#F0EBDD]">Home</Link>
          <span>/</span>
          <Link to="/collections" className="hover:text-[#F0EBDD]">Collections</Link>
          <span>/</span>
          <Link to={`/collections/${product.collection}`} className="hover:text-[#F0EBDD] uppercase">
            {product.collectionLabel}
          </Link>
          <span>/</span>
          <span className="text-[#F0EBDD]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Interactive 3D Viewer & Studio Gallery */}
          <div className="lg:col-span-7 space-y-5">
            <div className="relative aspect-[4/3] bg-[#141518] border border-[#23252A] overflow-hidden">
              {viewMode === '3d' ? (
                <>
                  <WatchCanvas
                    configuration={config}
                    mode="interactive"
                    cameraPreset={cameraPreset}
                    onSelectComponent={setSelectedPart}
                    selectedComponent={selectedPart}
                  />
                  {/* Bottom Viewport Control Bar */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex flex-wrap items-center justify-center gap-1.5 bg-[#08090B]/92 border border-[#27282C] p-1.5 max-w-[94%]">
                    {(
                      [
                        { id: 'front', label: 'Front' },
                        { id: 'side', label: 'Side' },
                        { id: 'back', label: 'Case Back' },
                        { id: 'movement', label: 'Movement' },
                        { id: 'exploded', label: 'Exploded' },
                      ] as { id: CameraPreset; label: string }[]
                    ).map((btn) => (
                      <button
                        key={btn.id}
                        type="button"
                        onClick={() => setCameraPreset(btn.id)}
                        className={`px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap ${
                          cameraPreset === btn.id
                            ? 'bg-[#C6A66B] text-[#08090B] font-medium'
                            : 'text-[#BFC1C3] hover:text-[#F0EBDD]'
                        }`}
                      >
                        {btn.label}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        setCameraPreset('hero');
                        setSelectedPart(null);
                      }}
                      title="Reset camera"
                      className="px-2.5 py-1.5 text-[#BFC1C3] hover:text-[#C6A66B] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="relative w-full h-full">
                  <ResilientImage
                    src={activePhoto}
                    alt={`${product.name} editorial view`}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Zoom photograph"
                    className="absolute bottom-4 right-4 px-4 py-2 bg-[#08090B]/90 border border-[#32353D] text-xs uppercase tracking-[0.16em] text-[#F0EBDD] inline-flex items-center gap-2 hover:border-[#C6A66B] cursor-pointer"
                  >
                    <ZoomIn className="w-4 h-4 text-[#C6A66B]" /> Zoom
                  </button>
                </div>
              )}
            </div>

            {/* Selected 3D Part Inspector Note */}
            {viewMode === '3d' && (
              <div className="p-4 bg-[#141518] border border-[#23252A] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                {selectedPart ? (
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#C6A66B]">
                      {WATCH_COMPONENTS_INFO[selectedPart].name} · {WATCH_COMPONENTS_INFO[selectedPart].specs}
                    </p>
                    <p className="text-xs text-[#BFC1C3] mt-1">
                      {WATCH_COMPONENTS_INFO[selectedPart].description}
                    </p>
                  </div>
                ) : (
                  <p className="text-xs text-[#BFC1C3]">
                    Drag to rotate 360°, scroll to zoom, or click any watch component in the 3D viewport to inspect its horology.
                  </p>
                )}
              </div>
            )}

            {/* Gallery Thumbnails switching between 3D Viewer and Studio Photos */}
            <div className="grid grid-cols-4 gap-3">
              <button
                type="button"
                onClick={() => setViewMode('3d')}
                className={`p-3 border text-center transition-colors cursor-pointer ${
                  viewMode === '3d'
                    ? 'bg-[#141518] border-[#C6A66B] text-[#C6A66B]'
                    : 'bg-[#08090B] border-[#23252A] text-[#BFC1C3] hover:border-[#80694A]'
                }`}
              >
                <span className="block font-editorial text-lg">3D</span>
                <span className="block text-[10px] uppercase tracking-[0.16em] mt-0.5">
                  Interactive
                </span>
              </button>

              {[
                { label: 'Studio View', src: product.image },
                { label: 'Movement', src: IMAGES.macro },
                { label: 'Atelier', src: product.secondaryImage },
              ].map((thumb) => (
                <button
                  key={thumb.label}
                  type="button"
                  onClick={() => {
                    setActivePhoto(thumb.src);
                    setViewMode('photo');
                  }}
                  className={`relative aspect-[4/3] overflow-hidden border transition-colors cursor-pointer ${
                    viewMode === 'photo' && activePhoto === thumb.src
                      ? 'border-[#C6A66B]'
                      : 'border-[#23252A] hover:border-[#80694A]'
                  }`}
                >
                  <ResilientImage
                    src={thumb.src}
                    alt={thumb.label}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Sticky Purchase Module */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-[#141518] border border-[#23252A] p-7 sm:p-9 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#C6A66B]">
                {product.collectionLabel} Collection · {product.shortTag}
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl text-[#F0EBDD] mt-2">
                {product.name}
              </h1>
              <div className="mt-3 flex items-baseline gap-4">
                <span className="font-mono text-2xl tabular-nums text-[#F0EBDD]">
                  {formatPrice(product.price)}
                </span>
                <span className="text-xs text-[#80694A]">Illustrative demonstration price</span>
              </div>
            </div>

            <p className="text-sm text-[#BFC1C3] leading-relaxed">{product.description}</p>

            {/* Case Material Selection */}
            <div className="space-y-2.5 pt-2 border-t border-[#23252A]">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#BFC1C3]">
                Case Material:{' '}
                <span className="text-[#F0EBDD] capitalize">
                  {config.caseMaterial.replace('-', ' ')}
                </span>
              </p>
              <div className="flex flex-wrap gap-2">
                {CASE_MATERIAL_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setConfig((prev) => ({ ...prev, caseMaterial: opt.id }))}
                    className={`px-3.5 py-2 border text-xs flex items-center gap-2 transition-colors cursor-pointer ${
                      config.caseMaterial === opt.id
                        ? 'border-[#C6A66B] bg-[#08090B] text-[#F0EBDD]'
                        : 'border-[#2A2C32] text-[#BFC1C3] hover:border-[#80694A]'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-white/20"
                      style={{ backgroundColor: opt.swatch }}
                    />
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Strap Selection */}
            <div className="space-y-2.5">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#BFC1C3]">
                Strap:{' '}
                <span className="text-[#F0EBDD] capitalize">
                  {config.strapStyle.replace('-', ' ')}
                </span>
              </p>
              <div className="flex flex-wrap gap-2">
                {STRAP_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setConfig((prev) => ({ ...prev, strapStyle: opt.id }))}
                    className={`px-3.5 py-2 border text-xs flex items-center gap-2 transition-colors cursor-pointer ${
                      config.strapStyle === opt.id
                        ? 'border-[#C6A66B] bg-[#08090B] text-[#F0EBDD]'
                        : 'border-[#2A2C32] text-[#BFC1C3] hover:border-[#80694A]'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-white/20"
                      style={{ backgroundColor: opt.swatch }}
                    />
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + Primary Actions */}
            <div className="space-y-3 pt-3 border-t border-[#23252A]">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-[#2A2C32] bg-[#08090B] h-12">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-full flex items-center justify-center text-[#BFC1C3] hover:text-[#F0EBDD] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-mono tabular-nums text-[#F0EBDD]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-10 h-full flex items-center justify-center text-[#BFC1C3] hover:text-[#F0EBDD] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    addToBag({
                      productId: product.id,
                      slug: product.slug,
                      name: product.name,
                      collectionLabel: product.collectionLabel,
                      price: product.price,
                      quantity,
                      image: product.image,
                      configuration: config,
                    })
                  }
                  className="flex-1 h-12 bg-[#C6A66B] text-[#08090B] text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#D5B87E] transition-colors cursor-pointer"
                >
                  Add to Bag
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                  className="w-12 h-12 border border-[#2A2C32] bg-[#08090B] flex items-center justify-center hover:border-[#C6A66B] transition-colors cursor-pointer"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      wishlisted ? 'fill-[#C6A66B] text-[#C6A66B]' : 'text-[#BFC1C3]'
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={handleCustomize}
                className="w-full py-3.5 border border-[#32353D] text-xs uppercase tracking-[0.18em] text-[#F0EBDD] hover:border-[#C6A66B] hover:text-[#C6A66B] transition-colors cursor-pointer"
              >
                Customize in 3D Studio
              </button>
            </div>

            <p className="text-[11px] text-[#80694A] leading-relaxed">
              CHRONOS is a fictional demonstration watch house. The 3D timepiece is procedurally
              engineered in Three.js, and all technical specifications are illustrative.
            </p>
          </div>
        </div>

        {/* Movement Story & Illustrative Specifications */}
        <div className="mt-20 pt-14 border-t border-[#1D1F24] grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C6A66B]">
              Movement Architecture
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#F0EBDD]">
              {product.specs.calibre}
            </h2>
            <p className="text-base text-[#BFC1C3] leading-relaxed">{product.movementStory}</p>
            <div className="aspect-[16/9] overflow-hidden border border-[#23252A] mt-4">
              <ResilientImage
                src={IMAGES.macro}
                alt="Macro view of mechanical movement"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#141518] border border-[#23252A] p-7 sm:p-9">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C6A66B] mb-2">
              Illustrative Technical Specifications
            </p>
            <h3 className="font-editorial text-2xl text-[#F0EBDD] mb-6">Calibre &amp; Case Data</h3>
            <dl className="divide-y divide-[#23252A] text-sm">
              {Object.entries({
                Calibre: product.specs.calibre,
                'Case Diameter': product.specs.diameter,
                'Case Thickness': product.specs.thickness,
                'Beat Frequency': product.specs.frequency,
                'Power Reserve': product.specs.powerReserve,
                'Jewel Bearings': product.specs.jewels,
                Crystal: product.specs.crystal,
                'Water Resistance': product.specs.waterResistance,
              }).map(([label, value]) => (
                <div key={label} className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="text-[#BFC1C3]">{label}</dt>
                  <dd className="font-mono text-xs sm:text-sm tabular-nums text-[#F0EBDD] text-right">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Related Watches */}
        <section className="mt-20 pt-14 border-t border-[#1D1F24] space-y-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#C6A66B]">
                You May Also Like
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#F0EBDD] mt-1">
                Companion Timepieces
              </h2>
            </div>
            <Link
              to="/collections"
              className="text-xs uppercase tracking-[0.18em] text-[#C6A66B] hover:text-[#F0EBDD]"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>

      {/* Lightbox Zoom Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/92 flex items-center justify-center p-6"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close zoom modal"
            className="absolute top-6 right-6 w-11 h-11 border border-[#32353D] bg-[#08090B] flex items-center justify-center text-[#F0EBDD] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="max-w-5xl w-full aspect-[4/3] border border-[#27282C] overflow-hidden">
            <ResilientImage
              src={activePhoto}
              alt={`${product.name} zoomed view`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};
