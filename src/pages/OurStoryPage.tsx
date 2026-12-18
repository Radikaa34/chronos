import React from 'react';
import { Link } from 'react-router-dom';
import { IMAGES } from '../data/products';
import { ResilientImage } from '../components/ResilientImage';
import { Footer } from '../components/Footer';

const STORY_CHAPTERS = [
  {
    number: '01',
    title: 'The Beginning',
    body: 'CHRONOS was conceived as an exploration of pure mechanical honesty—imagining an independent watchmaking house where nothing inside a calibre is hidden without reason. From its earliest concept sketches, the brand focused on letting gear trains, bridges, and oscillating balances speak directly to the eye.',
  },
  {
    number: '02',
    title: 'Our Philosophy',
    body: 'We believe that measuring time is effortless, whereas crafting a meaningful relationship with time requires restraint. Every CHRONOS study balances dark architectural negative space against warm champagne gold and brushed steel, allowing motion to feel calm rather than frantic.',
  },
  {
    number: '03',
    title: 'Design Language',
    body: 'The CHRONOS visual grammar pairs stepped bevels, openworked chapter rings, and faceted dauphine hands with tactile leather and brushed link bracelets. Light is treated as a physical material—catching chamfered bridges and receding into obsidian shadows.',
  },
  {
    number: '04',
    title: 'Our Commitment',
    body: 'Every study piece presented here is built around clarity, repairability in spirit, and proportion. Rather than chasing fleeting novelty, CHRONOS prioritizes balanced symmetry, legible dial architecture, and enduring metallic contrast.',
  },
  {
    number: '05',
    title: 'Looking Forward',
    body: 'As digital experiences evolve, CHRONOS explores how real-time 3D engineering and tactile storytelling can communicate mechanical craft to a global audience—inviting collectors and enthusiasts to inspect every layer before a watch ever touches the wrist.',
  },
];

export const OurStoryPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#08090B] text-[#F0EBDD] pt-20">
      <section className="border-b border-[#1D1F24]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs uppercase tracking-[0.26em] text-[#C6A66B]">
              Brand Narrative
            </p>
            <h1 className="font-editorial text-5xl sm:text-7xl text-[#F0EBDD]">
              TIMELESS BY DESIGN.
            </h1>
            <p className="text-base sm:text-lg text-[#BFC1C3] leading-relaxed max-w-xl">
              An editorial portrait of CHRONOS—an independent fictional watchmaking house
              dedicated to mechanical clarity and sculptural proportion.
            </p>
            <div className="p-4 bg-[#141518] border border-[#27282C] text-xs text-[#BFC1C3] leading-relaxed">
              Demonstration Notice: CHRONOS is a fictional brand created for this interactive digital
              experience. No real historical dates, founders, manufacturing facilities, or external
              certifications are claimed.
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] overflow-hidden border border-[#27282C]">
              <ResilientImage
                src={IMAGES.aureus}
                alt="CHRONOS Aureus luxury timepiece"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 sm:px-8 py-20 space-y-16">
        {STORY_CHAPTERS.map((chap) => (
          <article key={chap.number} className="space-y-4 pb-12 border-b border-[#1D1F24] last:border-b-0">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C6A66B]">
              Chapter {chap.number}
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#F0EBDD]">
              {chap.title}
            </h2>
            <p className="text-base sm:text-lg text-[#BFC1C3] leading-relaxed">
              {chap.body}
            </p>
          </article>
        ))}

        <div className="pt-4 flex flex-wrap gap-4">
          <Link
            to="/collections"
            className="px-7 py-3.5 bg-[#C6A66B] text-[#08090B] text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#D5B87E] transition-colors"
          >
            Explore the Collection
          </Link>
          <Link
            to="/atelier"
            className="px-7 py-3.5 border border-[#32353D] text-[#F0EBDD] text-xs uppercase tracking-[0.2em] hover:border-[#C6A66B] transition-colors"
          >
            Visit the Atelier
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};
