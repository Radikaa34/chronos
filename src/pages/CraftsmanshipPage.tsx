import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { IMAGES, WATCH_PRODUCTS } from '../data/products';
import { WatchCanvas } from '../three/WatchCanvas';
import { WATCH_COMPONENTS_INFO, WatchComponentId } from '../three/types';
import { ResilientImage } from '../components/ResilientImage';
import { Footer } from '../components/Footer';

const CHAPTERS = [
  {
    num: '01',
    title: 'The Movement',
    summary:
      'Every mechanical watch begins with stored energy. Inside the openworked mainspring barrel, a coiled alloy ribbon unwinds steadily, transferring torque across a five-wheel going train toward the regulating organ.',
    image: IMAGES.macro,
  },
  {
    num: '02',
    title: 'The Balance',
    summary:
      'The balance wheel is the heartbeat of mechanical timekeeping. Paired with an ultra-fine concentric hairspring, it oscillates back and forth at 28,800 vibrations per hour, dividing continuous torque into equal intervals.',
    image: IMAGES.noir,
  },
  {
    num: '03',
    title: 'The Escapement',
    summary:
      'Bridging the gear train and the balance wheel, the Swiss lever pallet fork locks and releases the 15-tooth escape wheel eight times each second—delivering tiny impulses that sustain oscillation without halting motion.',
    image: IMAGES.atelier,
  },
  {
    num: '04',
    title: 'The Assembly',
    summary:
      'Bridges, jewels, and gears are brought together incrementally under binocular magnification. Endshake—the microscopic axial freedom of every wheel—is checked by hand so friction stays minimal.',
    image: IMAGES.bench,
  },
  {
    num: '05',
    title: 'The Finishing',
    summary:
      'Even hidden internal surfaces receive Côtes de Genève striping, circular perlage graining, and mirror-chamfered anglage. Finishing serves both visual depth and debris-free mechanical longevity.',
    image: IMAGES.macro,
  },
  {
    num: '06',
    title: 'The Final Inspection',
    summary:
      'Once cased behind domed synthetic sapphire and an exhibition rear crystal, the assembled timepiece undergoes visual inspection for seal integrity, hand alignment, and beat regularity.',
    image: IMAGES.meridian,
  },
];

const INSPECTABLE_PARTS: WatchComponentId[] = [
  'balance-wheel',
  'escapement',
  'gear-train',
  'mainspring',
  'crystal',
  'case-back',
];

export const CraftsmanshipPage: React.FC = () => {
  const [selectedPart, setSelectedPart] = useState<WatchComponentId>('balance-wheel');
  const [explode, setExplode] = useState(0.25);

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F0EBDD] pt-20">
      {/* Hero */}
      <section className="border-b border-[#1D1F24]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs uppercase tracking-[0.26em] text-[#C6A66B]">
              Haute Horology &amp; Mechanics
            </p>
            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl text-[#F0EBDD] leading-[1.04]">
              PRECISION IS NEVER AN ACCIDENT.
            </h1>
            <p className="text-base sm:text-lg text-[#BFC1C3] leading-relaxed max-w-xl">
              Behind every movement lies a world of patience, skill and extraordinary attention to
              detail.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[16/9] overflow-hidden border border-[#27282C]">
              <ResilientImage
                src={IMAGES.bench}
                alt="Watchmaker workbench craftsmanship"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 3D Mechanical Movement Explorer */}
      <section className="bg-[#141518] border-b border-[#1D1F24] py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#C6A66B]">
                Interactive Calibre Study
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl text-[#F0EBDD] mt-1">
                Explore Calibre CH-01 in 3D
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <label htmlFor="craft-explode" className="text-xs uppercase tracking-[0.16em] text-[#BFC1C3]">
                Layer Separation
              </label>
              <input
                id="craft-explode"
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={explode}
                onChange={(e) => setExplode(parseFloat(e.target.value))}
                className="w-36 accent-[#C6A66B] cursor-pointer"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 h-[460px] sm:h-[540px] bg-[#08090B] border border-[#27282C] relative">
              <WatchCanvas
                configuration={WATCH_PRODUCTS[0].configuration}
                mode="interactive"
                cameraPreset="movement"
                explodeOverride={explode}
                onSelectComponent={(id) => id && setSelectedPart(id)}
                selectedComponent={selectedPart}
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between bg-[#08090B] border border-[#27282C] p-7 space-y-6">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.18em] text-[#C6A66B]">
                  Select Mechanism Layer
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {INSPECTABLE_PARTS.map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSelectedPart(id)}
                      className={`px-3 py-2.5 text-left text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                        selectedPart === id
                          ? 'bg-[#C6A66B] text-[#08090B] border-[#C6A66B] font-medium'
                          : 'bg-[#141518] text-[#BFC1C3] border-[#27282C] hover:border-[#80694A]'
                      }`}
                    >
                      {WATCH_COMPONENTS_INFO[id].name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-[#23252A] space-y-3">
                <p className="text-xs uppercase tracking-[0.18em] text-[#C6A66B]">
                  {WATCH_COMPONENTS_INFO[selectedPart].subtitle}
                </p>
                <h3 className="font-editorial text-3xl text-[#F0EBDD]">
                  {WATCH_COMPONENTS_INFO[selectedPart].name}
                </h3>
                <p className="text-sm text-[#BFC1C3] leading-relaxed">
                  {WATCH_COMPONENTS_INFO[selectedPart].description}
                </p>
                <p className="text-xs font-mono text-[#80694A]">
                  {WATCH_COMPONENTS_INFO[selectedPart].specs}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Six Stages of Mechanical Watchmaking */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-20 space-y-16">
        {CHAPTERS.map((ch, idx) => (
          <div
            key={ch.num}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-16 border-b border-[#1D1F24] last:border-b-0 last:pb-0"
          >
            <div className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C6A66B]">
                Stage {ch.num}
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl text-[#F0EBDD]">{ch.title}</h2>
              <p className="text-base text-[#BFC1C3] leading-relaxed">{ch.summary}</p>
            </div>
            <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
              <div className="aspect-[16/10] overflow-hidden border border-[#27282C]">
                <ResilientImage src={ch.image} alt={ch.title} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        ))}

        <div className="pt-4 text-center">
          <Link
            to="/customize"
            className="inline-block px-8 py-4 bg-[#C6A66B] text-[#08090B] text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#D5B87E] transition-colors"
          >
            Configure Your Timepiece
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};
