import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AlertTriangle, Bookmark, Check, RotateCcw } from 'lucide-react';
import {
  CASE_MATERIAL_OPTIONS,
  DIAL_OPTIONS,
  FINISH_OPTIONS,
  IMAGES,
  STRAP_OPTIONS,
  calculateCustomPrice,
  formatPrice,
  isCombinationUnavailable,
} from '../data/products';
import {
  CameraPreset,
  WATCH_COMPONENTS_INFO,
  WatchComponentId,
  WatchConfiguration,
} from '../three/types';
import { WatchCanvas } from '../three/WatchCanvas';
import { useStore } from '../context/StoreContext';
import { Footer } from '../components/Footer';

export const CustomizePage: React.FC = () => {
  const location = useLocation();
  const state = location.state as { initialConfig?: WatchConfiguration; sourceName?: string } | null;

  const [config, setConfig] = useState<WatchConfiguration>(
    state?.initialConfig || {
      caseMaterial: 'champagne-gold',
      dialStyle: 'skeleton',
      strapStyle: 'black-leather',
      finish: 'brushed',
    }
  );
  const [commissionName, setCommissionName] = useState(
    state?.sourceName ? `${state.sourceName} Bespoke` : 'Bespoke CHRONOS CH-01'
  );
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('hero');
  const [explode, setExplode] = useState(0);
  const [selectedPart, setSelectedPart] = useState<WatchComponentId | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const { addToBag, saveCustomization } = useStore();

  const unavailableReason = isCombinationUnavailable(config);
  const totalPrice = calculateCustomPrice(config);

  const handleSave = () => {
    if (unavailableReason) return;
    saveCustomization(commissionName, config, totalPrice);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3500);
  };

  const handleAddToBag = () => {
    if (unavailableReason) return;
    addToBag({
      productId: `custom-${config.caseMaterial}-${config.dialStyle}-${config.strapStyle}-${config.finish}`,
      slug: 'chronos-noir',
      name: commissionName.trim() || 'Bespoke CHRONOS Commission',
      collectionLabel: 'BESPOKE ATELIER',
      price: totalPrice,
      quantity: 1,
      image:
        config.caseMaterial === 'champagne-gold'
          ? IMAGES.aureus
          : config.dialStyle === 'midnight-blue'
          ? IMAGES.meridian
          : IMAGES.noir,
      configuration: config,
      customLabel: commissionName,
    });
  };

  const resetAll = () => {
    setConfig({
      caseMaterial: 'champagne-gold',
      dialStyle: 'skeleton',
      strapStyle: 'black-leather',
      finish: 'brushed',
    });
    setCameraPreset('hero');
    setExplode(0);
    setSelectedPart(null);
  };

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F0EBDD] pt-20">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-10">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1D1F24] pb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-[#C6A66B]">
              Interactive 3D Watch Studio
            </p>
            <h1 className="font-editorial text-4xl sm:text-6xl text-[#F0EBDD] mt-1">
              MAKE TIME YOURS.
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-[#BFC1C3] max-w-md">
            Every alloy, dial architecture, strap material, and surface finish updates the 3D
            mechanical watch in real time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Full Unobstructed 3D Viewport + Bottom Control Dock */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative h-[500px] sm:h-[600px] bg-[#141518] border border-[#23252A] overflow-hidden">
              <WatchCanvas
                configuration={config}
                mode="interactive"
                cameraPreset={cameraPreset}
                explodeOverride={explode}
                onSelectComponent={setSelectedPart}
                selectedComponent={selectedPart}
              />

              {/* Compact Bottom Dock */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 w-[94%] max-w-[660px] bg-[#08090B]/92 border border-[#27282C] px-4 py-3 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1">
                    {(
                      [
                        { id: 'hero', label: '3/4' },
                        { id: 'front', label: 'Front' },
                        { id: 'side', label: 'Side' },
                        { id: 'back', label: 'Back' },
                        { id: 'movement', label: 'Calibre' },
                      ] as { id: CameraPreset; label: string }[]
                    ).map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setCameraPreset(preset.id)}
                        className={`px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] cursor-pointer transition-colors ${
                          cameraPreset === preset.id
                            ? 'bg-[#C6A66B] text-[#08090B] font-medium'
                            : 'text-[#BFC1C3] hover:text-[#F0EBDD]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={resetAll}
                    className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#BFC1C3] hover:text-[#C6A66B] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset
                  </button>
                </div>

                <div className="flex items-center gap-4 pt-1 border-t border-[#1D1F24]">
                  <label
                    htmlFor="explode-slider"
                    className="text-[11px] uppercase tracking-[0.16em] text-[#C6A66B] whitespace-nowrap"
                  >
                    Exploded View
                  </label>
                  <input
                    id="explode-slider"
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={explode}
                    onChange={(e) => setExplode(parseFloat(e.target.value))}
                    className="flex-1 accent-[#C6A66B] cursor-pointer"
                  />
                  <span className="text-[11px] font-mono tabular-nums text-[#BFC1C3] w-10 text-right">
                    {Math.round(explode * 100)}%
                  </span>
                </div>
              </div>
            </div>

            {selectedPart && (
              <div className="p-4 bg-[#141518] border border-[#23252A]">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C6A66B]">
                  {WATCH_COMPONENTS_INFO[selectedPart].name} · {WATCH_COMPONENTS_INFO[selectedPart].specs}
                </p>
                <p className="text-xs text-[#BFC1C3] mt-1">
                  {WATCH_COMPONENTS_INFO[selectedPart].description}
                </p>
              </div>
            )}
          </div>

          {/* Right: Bespoke Configuration Controls & Summary */}
          <div className="lg:col-span-5 bg-[#141518] border border-[#23252A] p-6 sm:p-8 space-y-6">
            {/* Case Material */}
            <div className="space-y-2.5">
              <div className="flex justify-between text-xs">
                <span className="uppercase tracking-[0.18em] text-[#C6A66B]">01. Case Alloy</span>
                <span className="text-[#F0EBDD] capitalize">
                  {config.caseMaterial.replace('-', ' ')}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {CASE_MATERIAL_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setConfig((p) => ({ ...p, caseMaterial: opt.id }))}
                    className={`p-3 border text-left transition-colors cursor-pointer ${
                      config.caseMaterial === opt.id
                        ? 'border-[#C6A66B] bg-[#08090B]'
                        : 'border-[#27282C] bg-[#08090B]/50 hover:border-[#80694A]'
                    }`}
                  >
                    <span
                      className="block w-4 h-4 rounded-full border border-white/25 mb-2"
                      style={{ backgroundColor: opt.swatch }}
                    />
                    <span className="block text-xs text-[#F0EBDD]">{opt.label}</span>
                    <span className="block text-[11px] font-mono text-[#80694A] mt-0.5">
                      {opt.priceDelta > 0 ? `+${formatPrice(opt.priceDelta)}` : 'Included'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Dial */}
            <div className="space-y-2.5">
              <div className="flex justify-between text-xs">
                <span className="uppercase tracking-[0.18em] text-[#C6A66B]">02. Dial Architecture</span>
                <span className="text-[#F0EBDD] capitalize">{config.dialStyle.replace('-', ' ')}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {DIAL_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setConfig((p) => ({ ...p, dialStyle: opt.id }))}
                    className={`p-3 border flex items-center justify-between transition-colors cursor-pointer ${
                      config.dialStyle === opt.id
                        ? 'border-[#C6A66B] bg-[#08090B]'
                        : 'border-[#27282C] bg-[#08090B]/50 hover:border-[#80694A]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/25"
                        style={{ backgroundColor: opt.swatch }}
                      />
                      <span className="text-xs text-[#F0EBDD]">{opt.label}</span>
                    </div>
                    <span className="text-[11px] font-mono text-[#80694A]">
                      {opt.priceDelta > 0 ? `+${formatPrice(opt.priceDelta)}` : 'Std'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Strap */}
            <div className="space-y-2.5">
              <div className="flex justify-between text-xs">
                <span className="uppercase tracking-[0.18em] text-[#C6A66B]">03. Strap &amp; Bracelet</span>
                <span className="text-[#F0EBDD] capitalize">{config.strapStyle.replace('-', ' ')}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {STRAP_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setConfig((p) => ({ ...p, strapStyle: opt.id }))}
                    className={`p-3 border flex items-center justify-between transition-colors cursor-pointer ${
                      config.strapStyle === opt.id
                        ? 'border-[#C6A66B] bg-[#08090B]'
                        : 'border-[#27282C] bg-[#08090B]/50 hover:border-[#80694A]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/25"
                        style={{ backgroundColor: opt.swatch }}
                      />
                      <span className="text-xs text-[#F0EBDD]">{opt.label}</span>
                    </div>
                    <span className="text-[11px] font-mono text-[#80694A]">
                      {opt.priceDelta > 0 ? `+${formatPrice(opt.priceDelta)}` : 'Std'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Surface Finish */}
            <div className="space-y-2.5">
              <div className="flex justify-between text-xs">
                <span className="uppercase tracking-[0.18em] text-[#C6A66B]">04. Surface Finish</span>
                <span className="text-[#F0EBDD] capitalize">{config.finish}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {FINISH_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setConfig((p) => ({ ...p, finish: opt.id }))}
                    className={`p-3 border text-left transition-colors cursor-pointer ${
                      config.finish === opt.id
                        ? 'border-[#C6A66B] bg-[#08090B]'
                        : 'border-[#27282C] bg-[#08090B]/50 hover:border-[#80694A]'
                    }`}
                  >
                    <span className="block text-xs text-[#F0EBDD]">{opt.label}</span>
                    <span className="block text-[10px] text-[#80694A] mt-0.5">
                      {opt.priceDelta > 0 ? `+${formatPrice(opt.priceDelta)}` : 'Standard'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Commission Name */}
            <div>
              <label
                htmlFor="commission-name"
                className="block text-[11px] uppercase tracking-[0.18em] text-[#BFC1C3] mb-1.5"
              >
                Commission Title (Saved Locally)
              </label>
              <input
                id="commission-name"
                type="text"
                value={commissionName}
                onChange={(e) => setCommissionName(e.target.value)}
                maxLength={48}
                className="w-full bg-[#08090B] border border-[#2A2C32] px-3.5 py-2.5 text-sm text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
              />
            </div>

            {/* Unavailable Combination Warning */}
            {unavailableReason && (
              <div
                role="alert"
                className="p-4 bg-[#251618] border border-[#9E474C] text-xs text-[#F0EBDD] flex items-start gap-3"
              >
                <AlertTriangle className="w-4 h-4 text-[#E5989B] shrink-0 mt-0.5" />
                <span>{unavailableReason}</span>
              </div>
            )}

            {/* Price Summary & Actions */}
            <div className="pt-4 border-t border-[#23252A] space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-[0.18em] text-[#BFC1C3]">
                  Illustrative Total
                </span>
                <span className="font-mono text-2xl tabular-nums text-[#F0EBDD]">
                  {formatPrice(totalPrice)}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  disabled={Boolean(unavailableReason)}
                  onClick={handleSave}
                  className="px-5 py-3.5 border border-[#32353D] text-xs uppercase tracking-[0.18em] text-[#F0EBDD] hover:border-[#C6A66B] disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  {savedNotice ? (
                    <>
                      <Check className="w-4 h-4 text-[#C6A66B]" /> Saved
                    </>
                  ) : (
                    <>
                      <Bookmark className="w-4 h-4 text-[#C6A66B]" /> Save
                    </>
                  )}
                </button>
                <button
                  type="button"
                  disabled={Boolean(unavailableReason)}
                  onClick={handleAddToBag}
                  className="flex-1 py-3.5 bg-[#C6A66B] text-[#08090B] text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#D5B87E] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  Add Commission to Bag
                </button>
              </div>

              <p className="text-[11px] text-[#80694A]">
                Saved configurations persist in browser localStorage and appear inside your{' '}
                <Link to="/account" className="underline hover:text-[#F0EBDD]">
                  demo account
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
