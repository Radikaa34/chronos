import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, Check } from 'lucide-react';
import {
  DEFAULT_SCROLL_WATCH_STATE,
  ScrollWatchState,
  WatchCanvas,
} from '../three/WatchCanvas';
import {
  WATCH_COMPONENTS_INFO,
  WatchComponentId,
  WatchConfiguration,
} from '../three/types';
import { IMAGES, WATCH_PRODUCTS, formatPrice } from '../data/products';
import { ResilientImage } from '../components/ResilientImage';
import { Footer } from '../components/Footer';

gsap.registerPlugin(ScrollTrigger);

const HEART_ANNOTATIONS: {
  id: WatchComponentId;
  label: string;
  posClass: string;
}[] = [
  { id: 'balance-wheel', label: 'Balance Wheel', posClass: 'top-[24%] right-[8%] lg:right-[14%]' },
  { id: 'escapement', label: 'Escapement', posClass: 'bottom-[34%] right-[6%] lg:right-[12%]' },
  { id: 'gear-train', label: 'Gear Train', posClass: 'bottom-[24%] left-[8%] lg:left-[48%]' },
  { id: 'mainspring', label: 'Mainspring', posClass: 'top-[28%] left-[8%] lg:left-[46%]' },
];

const EXPLODED_LAYERS: {
  id: WatchComponentId;
  title: string;
  summary: string;
}[] = [
  {
    id: 'crystal',
    title: '01. Sapphire Crystal',
    summary: 'Double-domed synthetic sapphire crystal with anti-reflective coating.',
  },
  {
    id: 'hands',
    title: '02. Dauphine Hands',
    summary: 'Faceted hour, minute, and sweep second hands balanced to milligram tolerances.',
  },
  {
    id: 'dial',
    title: '03. Openworked Dial',
    summary: '60-minute precision chapter ring and twelve applied faceted baton markers.',
  },
  {
    id: 'gear-train',
    title: '04. Internal Movement',
    summary: 'Coordinated brass and steel going train with 4 Hz free-sprung balance wheel.',
  },
  {
    id: 'case',
    title: '05. Sculpted Case & Crown',
    summary: 'Lathe-turned middle case, curved lugs, fluted crown, and sapphire case back.',
  },
  {
    id: 'strap',
    title: '06. Articulated Strap',
    summary: 'Ergonomic wrist-curved strap or integrated three-link metallic bracelet.',
  },
];

const ASSEMBLY_STAGES = [
  {
    title: 'Watchmakers Working',
    detail: 'Every bridge and wheel is positioned by hand under binocular magnification.',
  },
  {
    title: 'Precision Machining',
    detail: 'Micro-milled recesses hold synthetic ruby bearings within micron tolerances.',
  },
  {
    title: 'Movement Assembly',
    detail: 'Gear train endshake and escapement pallet engagement are verified step by step.',
  },
  {
    title: 'Hand Polishing',
    detail: 'Chamfered bevels and satin flanks alternate to sculpt ambient light.',
  },
  {
    title: 'Dial Finishing',
    detail: 'Openworked chapter rings receive fine radial brushing and applied indices.',
  },
  {
    title: 'Quality Inspection',
    detail: 'Multi-position timing tests verify smooth 28,800 vph beat stability.',
  },
];

const COLLECTION_SHOWCASE = WATCH_PRODUCTS.slice(0, 3); // NOIR, AUREUS, MERIDIAN

export const HomePage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const scrollStateRef = useRef<ScrollWatchState>({ ...DEFAULT_SCROLL_WATCH_STATE });

  const [activeModelIdx, setActiveModelIdx] = useState(0);
  const [customPreviewConfig, setCustomPreviewConfig] = useState<WatchConfiguration>(
    COLLECTION_SHOWCASE[0].configuration
  );
  const [activeAnnotation, setActiveAnnotation] = useState<WatchComponentId>('balance-wheel');
  const [activeExplodedLayer, setActiveExplodedLayer] = useState<WatchComponentId>('crystal');
  const [watchOpacity, setWatchOpacity] = useState(1);
  const [activeSceneLabel, setActiveSceneLabel] = useState('01 · The Arrival');

  // Newsletter state
  const [email, setEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  // Sync active showcase model to 3D watch
  const handleSelectShowcaseModel = (idx: number) => {
    setActiveModelIdx(idx);
    setCustomPreviewConfig(COLLECTION_SHOWCASE[idx].configuration);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const s = scrollStateRef.current;

      // Scene 01 -> Scene 02: Arrival into Heart of Time (zoom closer to skeleton dial)
      gsap.timeline({
        scrollTrigger: {
          trigger: '#scene-02',
          start: 'top bottom',
          end: 'center center',
          scrub: 1.1,
          onEnter: () => setActiveSceneLabel('02 · The Heart of Time'),
          onLeaveBack: () => setActiveSceneLabel('01 · The Arrival'),
        },
      }).to(s, {
        watchRotX: 0.04,
        watchRotY: 0.08,
        watchRotZ: 0,
        watchPosX: 0.9,
        camPosX: 0.4,
        camPosY: 0.12,
        camPosZ: 3.8,
        explode: 0,
        autoSpinSpeed: 0.03,
        keyLightIntensity: 3.0,
        ease: 'power2.inOut',
      });

      // Scene 03: Beyond the Surface (3D Exploded View)
      gsap.timeline({
        scrollTrigger: {
          trigger: '#scene-03',
          start: 'top bottom',
          end: 'center center',
          scrub: 1.2,
          onEnter: () => setActiveSceneLabel('03 · Beyond the Surface'),
          onLeaveBack: () => setActiveSceneLabel('02 · The Heart of Time'),
        },
      }).to(s, {
        watchRotX: 0.18,
        watchRotY: -0.78,
        watchRotZ: 0.08,
        watchPosX: 0.85,
        camPosX: 2.2,
        camPosY: 0.75,
        camPosZ: 6.2,
        explode: 1.0,
        autoSpinSpeed: 0.02,
        ease: 'power2.inOut',
      });

      // Scene 04: The Art of Assembly (Reassemble watch)
      gsap.timeline({
        scrollTrigger: {
          trigger: '#scene-04',
          start: 'top bottom',
          end: 'center center',
          scrub: 1.1,
          onEnter: () => setActiveSceneLabel('04 · The Art of Assembly'),
          onLeaveBack: () => setActiveSceneLabel('03 · Beyond the Surface'),
        },
      }).to(s, {
        watchRotX: -0.15,
        watchRotY: 0.42,
        watchRotZ: -0.05,
        watchPosX: -1.1,
        camPosX: -0.5,
        camPosY: 0.35,
        camPosZ: 5.5,
        explode: 0,
        autoSpinSpeed: 0.08,
        ease: 'power2.inOut',
      });

      // Scene 05: The Collection
      gsap.timeline({
        scrollTrigger: {
          trigger: '#scene-05',
          start: 'top bottom',
          end: 'center center',
          scrub: 1.0,
          onEnter: () => setActiveSceneLabel('05 · The Collection'),
          onLeaveBack: () => setActiveSceneLabel('04 · The Art of Assembly'),
        },
      }).to(s, {
        watchRotX: -0.1,
        watchRotY: -0.32,
        watchRotZ: 0.04,
        watchPosX: 1.05,
        camPosX: 0.4,
        camPosY: 0.2,
        camPosZ: 5.4,
        explode: 0,
        autoSpinSpeed: 0.14,
        ease: 'power2.inOut',
      });

      // Scene 06: Make It Yours
      gsap.timeline({
        scrollTrigger: {
          trigger: '#scene-06',
          start: 'top bottom',
          end: 'center center',
          scrub: 1.0,
          onEnter: () => setActiveSceneLabel('06 · Make It Yours'),
          onLeaveBack: () => setActiveSceneLabel('05 · The Collection'),
        },
      }).to(s, {
        watchRotX: 0.08,
        watchRotY: 0.36,
        watchRotZ: -0.04,
        watchPosX: -1.0,
        camPosX: -0.3,
        camPosY: 0.2,
        camPosZ: 5.1,
        explode: 0,
        autoSpinSpeed: 0.16,
        ease: 'power2.inOut',
      });

      // Scene 07 & 08: Fade watch gently during pure editorial Philosophy & Newsletter
      ScrollTrigger.create({
        trigger: '#scene-07',
        start: 'top 65%',
        end: 'bottom 35%',
        onEnter: () => {
          setWatchOpacity(0.18);
          setActiveSceneLabel('07 · The Philosophy');
        },
        onLeaveBack: () => {
          setWatchOpacity(1);
          setActiveSceneLabel('06 · Make It Yours');
        },
      });

      ScrollTrigger.create({
        trigger: '#scene-08',
        start: 'top 70%',
        end: 'bottom 40%',
        onEnter: () => {
          setWatchOpacity(0.12);
          setActiveSceneLabel('08 · Journal');
        },
        onLeaveBack: () => {
          setWatchOpacity(0.18);
          setActiveSceneLabel('07 · The Philosophy');
        },
      });

      // Scene 09: Final Moment — Return watch facing forward
      gsap.timeline({
        scrollTrigger: {
          trigger: '#scene-09',
          start: 'top bottom',
          end: 'center center',
          scrub: 1.0,
          onEnter: () => {
            setWatchOpacity(1);
            setActiveSceneLabel('09 · Engineered to Last');
          },
          onLeaveBack: () => {
            setWatchOpacity(0.12);
            setActiveSceneLabel('08 · Journal');
          },
        },
      }).to(s, {
        watchRotX: 0,
        watchRotY: 0,
        watchRotZ: 0,
        watchPosX: 0,
        watchPosY: 0.15,
        camPosX: 0,
        camPosY: 0,
        camPosZ: 5.6,
        explode: 0,
        autoSpinSpeed: 0.04,
        keyLightIntensity: 2.8,
        ease: 'power2.inOut',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterSubmitted(true);
  };

  const scrollToScene2 = () => {
    document.getElementById('scene-02')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={containerRef} className="relative bg-[#08090B] text-[#F0EBDD]">
      {/* Persistent Fixed 3D Mechanical Watch Stage */}
      <div
        className="fixed inset-0 z-10 pointer-events-none transition-opacity duration-700"
        style={{ opacity: watchOpacity }}
      >
        <div className="w-full h-full pointer-events-auto">
          <WatchCanvas
            configuration={customPreviewConfig}
            mode="scroll"
            scrollStateRef={scrollStateRef}
            enableZoom={false}
          />
        </div>
      </div>

      {/* Subtle Bottom-Left Chapter Indicator (pointer-events-none) */}
      <div className="fixed bottom-6 left-6 z-20 hidden md:flex items-center gap-3 pointer-events-none">
        <span className="w-6 h-px bg-[#C6A66B]" />
        <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#BFC1C3]">
          {activeSceneLabel}
        </span>
      </div>

      {/* SCENE 01 — THE ARRIVAL */}
      <section
        id="scene-01"
        className="relative z-20 min-h-screen flex items-center pointer-events-none"
      >
        <div className="max-w-[1440px] mx-auto w-full px-6 sm:px-8 lg:px-12 pt-24 pb-16">
          <div className="max-w-xl space-y-6 pointer-events-auto bg-gradient-to-r from-[#08090B]/85 via-[#08090B]/60 to-transparent p-6 sm:p-8 -mx-6 sm:-mx-8">
            <p className="text-xs uppercase tracking-[0.28em] text-[#C6A66B]">
              CHRONOS · Calibre CH-01
            </p>
            <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[68px] leading-[1.02] tracking-tight text-[#F0EBDD]">
              TIME IS NOT MEASURED.
              <span className="block italic text-[#C6A66B] mt-2">IT IS CRAFTED.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#BFC1C3] leading-relaxed max-w-md">
              Precision, patience and mechanical artistry. A legacy engineered into every second.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToScene2}
                className="px-7 py-3.5 bg-[#C6A66B] text-[#08090B] text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#D5B87E] transition-colors inline-flex items-center gap-3 cursor-pointer"
              >
                Explore the Movement
                <ArrowDown className="w-4 h-4" />
              </button>
              <Link
                to="/collections"
                className="px-6 py-3.5 border border-[#32353D] text-[#F0EBDD] text-xs uppercase tracking-[0.2em] hover:border-[#C6A66B] transition-colors"
              >
                View Collections
              </Link>
            </div>
            <p className="text-[11px] text-[#80694A] pt-1">
              Drag the 3D watch to inspect · Scroll to explore the mechanism
            </p>
          </div>
        </div>
      </section>

      {/* SCENE 02 — THE HEART OF TIME */}
      <section
        id="scene-02"
        className="relative z-20 min-h-[115vh] flex items-center pointer-events-none"
      >
        <div className="max-w-[1440px] mx-auto w-full px-6 sm:px-8 lg:px-12 py-24 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-6 pointer-events-auto bg-[#08090B]/88 border border-[#22242A] p-7 sm:p-9">
              <p className="text-xs uppercase tracking-[0.24em] text-[#C6A66B]">
                02. The Heart of Time
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl text-[#F0EBDD] leading-tight">
                Exposed Architecture in Motion.
              </h2>
              <p className="text-sm sm:text-base text-[#BFC1C3] leading-relaxed">
                Every gear, bridge, and ruby bearing works in calibrated equilibrium. Select an
                annotated mechanism below to inspect its horological role.
              </p>

              {/* Interactive component selector synced with annotations */}
              <div className="grid grid-cols-2 gap-2 pt-2">
                {HEART_ANNOTATIONS.map((ann) => {
                  const selected = activeAnnotation === ann.id;
                  return (
                    <button
                      key={ann.id}
                      type="button"
                      onClick={() => setActiveAnnotation(ann.id)}
                      className={`px-3.5 py-2.5 text-left text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#C6A66B] text-[#08090B] border-[#C6A66B] font-medium'
                          : 'bg-[#141518] text-[#BFC1C3] border-[#27282C] hover:border-[#80694A]'
                      }`}
                    >
                      {ann.label}
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-[#22242A]">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C6A66B]">
                  {WATCH_COMPONENTS_INFO[activeAnnotation].subtitle}
                </p>
                <h3 className="font-editorial text-2xl text-[#F0EBDD] mt-1">
                  {WATCH_COMPONENTS_INFO[activeAnnotation].name}
                </h3>
                <p className="text-sm text-[#BFC1C3] mt-2 leading-relaxed">
                  {WATCH_COMPONENTS_INFO[activeAnnotation].description}
                </p>
                <p className="text-xs font-mono text-[#80694A] mt-2">
                  {WATCH_COMPONENTS_INFO[activeAnnotation].specs}
                </p>
              </div>
            </div>

            {/* Positioned Interactive Annotations over the Watch side */}
            <div className="lg:col-span-7 relative h-[420px] hidden lg:block">
              {HEART_ANNOTATIONS.map((ann) => {
                const selected = activeAnnotation === ann.id;
                return (
                  <button
                    key={ann.id}
                    type="button"
                    onClick={() => setActiveAnnotation(ann.id)}
                    className={`pointer-events-auto absolute ${ann.posClass} px-3.5 py-2 border text-[11px] uppercase tracking-[0.16em] transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#C6A66B] text-[#08090B] border-[#C6A66B] font-medium'
                        : 'bg-[#08090B]/90 text-[#F0EBDD] border-[#32353D] hover:border-[#C6A66B]'
                    }`}
                  >
                    {ann.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 03 — BEYOND THE SURFACE (3D Exploded View) */}
      <section
        id="scene-03"
        className="relative z-20 min-h-[125vh] flex items-center pointer-events-none"
      >
        <div className="max-w-[1440px] mx-auto w-full px-6 sm:px-8 lg:px-12 py-24">
          <div className="max-w-lg pointer-events-auto bg-[#08090B]/90 border border-[#22242A] p-7 sm:p-9 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-[#C6A66B]">
                03. Beyond the Surface
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl text-[#F0EBDD] mt-2 leading-tight">
                Separated Into Pure Geometry.
              </h2>
              <p className="text-sm text-[#BFC1C3] mt-3 leading-relaxed">
                As you scroll, the crystal, hands, dial, gear train, bridges, case, and strap part
                along their mechanical axis—and reassemble seamlessly when scrolling back.
              </p>
            </div>

            <div className="space-y-2">
              {EXPLODED_LAYERS.map((layer) => {
                const active = activeExplodedLayer === layer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveExplodedLayer(layer.id)}
                    className={`w-full text-left p-3.5 border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#141518] border-[#C6A66B]'
                        : 'bg-[#08090B]/60 border-[#22242A] hover:border-[#4A4438]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase tracking-[0.16em] text-[#F0EBDD] font-medium">
                        {layer.title}
                      </span>
                      <span className="text-[11px] font-mono text-[#C6A66B]">
                        {active ? 'Selected' : 'Inspect'}
                      </span>
                    </div>
                    {active && (
                      <p className="text-xs text-[#BFC1C3] mt-2 leading-relaxed">
                        {layer.summary}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 04 — THE ART OF ASSEMBLY */}
      <section
        id="scene-04"
        className="relative z-20 min-h-screen flex items-center pointer-events-none"
      >
        <div className="max-w-[1440px] mx-auto w-full px-6 sm:px-8 lg:px-12 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 hidden lg:block" />
            <div className="lg:col-span-7 pointer-events-auto bg-[#08090B]/92 border border-[#22242A] p-7 sm:p-10 space-y-8">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[#C6A66B]">
                  04. The Art of Assembly
                </p>
                <h2 className="font-editorial text-3xl sm:text-5xl text-[#F0EBDD] mt-2">
                  Return to Equilibrium.
                </h2>
                <p className="text-sm sm:text-base text-[#BFC1C3] mt-3 leading-relaxed">
                  Every CHRONOS movement passes through six deliberate ateliers of machining,
                  hand-finishing, and acoustic regulation before the crystal is sealed.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="aspect-[16/10] overflow-hidden border border-[#27282C]">
                  <ResilientImage
                    src={IMAGES.bench}
                    alt="Master watchmaker assembling a mechanical movement"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[16/10] overflow-hidden border border-[#27282C]">
                  <ResilientImage
                    src={IMAGES.macro}
                    alt="Macro view of Geneva stripes, ruby jewels, and brass gears"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                {ASSEMBLY_STAGES.map((stage, i) => (
                  <div key={stage.title} className="border-t border-[#27282C] pt-3">
                    <p className="text-[11px] font-mono text-[#C6A66B]">0{i + 1}</p>
                    <h3 className="font-editorial text-lg text-[#F0EBDD] mt-0.5">{stage.title}</h3>
                    <p className="text-xs text-[#BFC1C3] mt-1 leading-relaxed">{stage.detail}</p>
                  </div>
                ))}
              </div>

              <div>
                <Link
                  to="/craftsmanship"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C6A66B] hover:text-[#F0EBDD] transition-colors"
                >
                  Explore Craftsmanship <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 05 — THE COLLECTION */}
      <section
        id="scene-05"
        className="relative z-20 min-h-screen flex items-center pointer-events-none"
      >
        <div className="max-w-[1440px] mx-auto w-full px-6 sm:px-8 lg:px-12 py-24">
          <div className="max-w-xl pointer-events-auto bg-[#08090B]/92 border border-[#22242A] p-7 sm:p-10 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-[#C6A66B]">
                05. The Collection
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl text-[#F0EBDD] mt-2">
                Three Signatures of Time.
              </h2>
              <p className="text-sm text-[#BFC1C3] mt-2">
                Select a timepiece below to transform the central 3D mechanical model live.
              </p>
            </div>

            <div className="space-y-3">
              {COLLECTION_SHOWCASE.map((model, idx) => {
                const active = activeModelIdx === idx;
                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => handleSelectShowcaseModel(idx)}
                    className={`w-full text-left p-4 border flex items-center gap-4 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#141518] border-[#C6A66B]'
                        : 'bg-[#08090B]/70 border-[#23252A] hover:border-[#80694A]'
                    }`}
                  >
                    <div className="w-16 h-12 shrink-0 overflow-hidden border border-[#27282C]">
                      <ResilientImage
                        src={model.image}
                        alt={model.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-editorial text-xl text-[#F0EBDD]">{model.name}</h3>
                        <span className="font-mono text-xs tabular-nums text-[#C6A66B]">
                          {formatPrice(model.price)}
                        </span>
                      </div>
                      <p className="text-xs text-[#BFC1C3] mt-0.5 truncate">
                        {model.caseMaterialLabel} · {model.dialColourLabel} · {model.strapMaterialLabel}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/collections"
                className="px-6 py-3.5 bg-[#C6A66B] text-[#08090B] text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#D5B87E] transition-colors"
              >
                Explore All Watches
              </Link>
              <Link
                to={`/watches/${COLLECTION_SHOWCASE[activeModelIdx].slug}`}
                className="px-6 py-3.5 border border-[#32353D] text-[#F0EBDD] text-xs uppercase tracking-[0.2em] hover:border-[#C6A66B] transition-colors"
              >
                Inspect {COLLECTION_SHOWCASE[activeModelIdx].collectionLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 06 — MAKE IT YOURS */}
      <section
        id="scene-06"
        className="relative z-20 min-h-screen flex items-center pointer-events-none"
      >
        <div className="max-w-[1440px] mx-auto w-full px-6 sm:px-8 lg:px-12 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 hidden lg:block" />
            <div className="lg:col-span-6 pointer-events-auto bg-[#08090B]/92 border border-[#22242A] p-7 sm:p-10 space-y-6">
              <p className="text-xs uppercase tracking-[0.24em] text-[#C6A66B]">
                06. Make It Yours
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl text-[#F0EBDD] leading-tight">
                Bespoke Horology in Real Time.
              </h2>
              <p className="text-sm sm:text-base text-[#BFC1C3] leading-relaxed">
                Preview case alloys, dial apertures, strap textures, and hand-applied surface
                finishes directly on the 3D mechanical model before entering the full studio.
              </p>

              <div className="space-y-4 pt-2">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#BFC1C3] mb-2">
                    Quick Case Alloy Preview
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { id: 'black-titanium', label: 'Black Titanium' },
                        { id: 'champagne-gold', label: 'Champagne Gold' },
                        { id: 'brushed-silver', label: 'Brushed Silver' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setCustomPreviewConfig((prev) => ({
                            ...prev,
                            caseMaterial: opt.id,
                          }))
                        }
                        className={`px-4 py-2 text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                          customPreviewConfig.caseMaterial === opt.id
                            ? 'border-[#C6A66B] bg-[#C6A66B]/15 text-[#F0EBDD]'
                            : 'border-[#2A2C32] text-[#BFC1C3] hover:border-[#80694A]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#BFC1C3] mb-2">
                    Quick Dial Architecture
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { id: 'skeleton', label: 'Skeleton' },
                        { id: 'midnight-blue', label: 'Midnight Blue' },
                        { id: 'ivory', label: 'Ivory' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setCustomPreviewConfig((prev) => ({
                            ...prev,
                            dialStyle: opt.id,
                          }))
                        }
                        className={`px-4 py-2 text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                          customPreviewConfig.dialStyle === opt.id
                            ? 'border-[#C6A66B] bg-[#C6A66B]/15 text-[#F0EBDD]'
                            : 'border-[#2A2C32] text-[#BFC1C3] hover:border-[#80694A]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3">
                <Link
                  to="/customize"
                  className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#C6A66B] text-[#08090B] text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#D5B87E] transition-colors"
                >
                  Create Your Timepiece <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 07 — THE PHILOSOPHY */}
      <section
        id="scene-07"
        className="relative z-20 py-28 sm:py-36 bg-[#08090B]/90 border-t border-b border-[#1D1F24]"
      >
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.24em] text-[#C6A66B]">
              07. The Philosophy
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#F0EBDD] leading-[1.1]">
              BUILT FOR MOMENTS THAT OUTLIVE GENERATIONS.
            </h2>
            <p className="text-base text-[#BFC1C3] leading-relaxed">
              In an era of disposable electronics, a mechanical timepiece remains an act of
              permanence. Powered solely by tensioned spring steel and human patience, it marks the
              continuity between those who wear it and those who inherit it.
            </p>
            <Link
              to="/our-story"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C6A66B] hover:text-[#F0EBDD] transition-colors"
            >
              Read Our Story <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] overflow-hidden border border-[#27282C]">
              <ResilientImage
                src={IMAGES.atelier}
                alt="CHRONOS Atelier tourbillon timepiece detail"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 08 — NEWSLETTER */}
      <section id="scene-08" className="relative z-20 py-24 sm:py-32 bg-[#141518]/95">
        <div className="max-w-2xl mx-auto px-6 text-center space-y-6">
          <p className="text-xs uppercase tracking-[0.24em] text-[#C6A66B]">
            08. Private Dispatch
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl text-[#F0EBDD]">
            A LITTLE MORE TIME, WELL SPENT.
          </h2>
          <p className="text-sm sm:text-base text-[#BFC1C3] leading-relaxed">
            Receive seasonal notes on mechanical calibres, study editions, and Atelier previews.
          </p>

          {newsletterSubmitted ? (
            <div className="p-6 bg-[#08090B] border border-[#C6A66B]/60 text-center space-y-2">
              <div className="inline-flex items-center gap-2 text-[#C6A66B] text-xs uppercase tracking-[0.2em]">
                <Check className="w-4 h-4" /> Subscription Recorded (Frontend Demo)
              </div>
              <p className="text-sm text-[#BFC1C3]">
                Thank you. <span className="text-[#F0EBDD]">{email}</span> has been validated in
                this frontend demonstration. No email was transmitted to an external server.
              </p>
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} noValidate className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 bg-[#08090B] border border-[#2C2F36] px-4 py-3.5 text-sm text-[#F0EBDD] placeholder:text-[#80694A] focus:outline-none focus:border-[#C6A66B]"
                />
                <button
                  type="submit"
                  className="px-7 py-3.5 bg-[#C6A66B] text-[#08090B] text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#D5B87E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Subscribe
                </button>
              </div>
              {newsletterError && (
                <p className="text-xs text-[#E5989B] text-left">{newsletterError}</p>
              )}
              <p className="text-[11px] text-[#80694A]">
                Frontend demonstration only — no backend mailing list is connected.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* SCENE 09 — FINAL MOMENT */}
      <section
        id="scene-09"
        className="relative z-20 min-h-[88vh] flex flex-col justify-end pb-20 pt-32 pointer-events-none"
      >
        <div className="max-w-3xl mx-auto px-6 text-center space-y-5 pointer-events-auto bg-gradient-to-t from-[#08090B] via-[#08090B]/85 to-transparent py-10">
          <p className="text-xs uppercase tracking-[0.28em] text-[#C6A66B]">
            CHRONOS
          </p>
          <h2 className="font-editorial text-4xl sm:text-6xl text-[#F0EBDD] leading-tight">
            EVERY SECOND, ENGINEERED TO LAST.
          </h2>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              to="/collections"
              className="px-7 py-3.5 bg-[#C6A66B] text-[#08090B] text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#D5B87E] transition-colors"
            >
              Discover Collection
            </Link>
            <Link
              to="/customize"
              className="px-7 py-3.5 border border-[#32353D] text-[#F0EBDD] text-xs uppercase tracking-[0.2em] hover:border-[#C6A66B] transition-colors"
            >
              Open Customizer
            </Link>
          </div>
        </div>
      </section>

      <div className="relative z-20">
        <Footer />
      </div>
    </div>
  );
};
