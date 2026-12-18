import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Footer } from '../components/Footer';

const FAQ_CATEGORIES = [
  {
    category: 'Products',
    items: [
      {
        q: 'What is a mechanical watch?',
        a: 'A mechanical watch measures time solely through mechanical components—a coiled mainspring, interlocking gear train, escapement, and oscillating balance wheel—without requiring a battery or electronic circuit.',
      },
      {
        q: 'What is a skeleton watch?',
        a: 'A skeleton watch features openworked bridges, mainplates, and dials that expose the internal mechanical movement so the wearer can observe the gear train, mainspring barrel, and balance wheel in motion.',
      },
      {
        q: 'How does an automatic movement work?',
        a: 'An automatic (self-winding) movement uses a weighted oscillating rotor that pivots with natural wrist motion, winding the mainspring continuously to maintain power reserve.',
      },
    ],
  },
  {
    category: 'Care',
    items: [
      {
        q: 'How should I care for my watch?',
        a: 'Keep mechanical timepieces away from strong magnetic fields, extreme impacts, and prolonged moisture beyond their rating. Wipe cases with a soft dry microfiber cloth and store leather straps away from direct sunlight.',
      },
      {
        q: 'How often should it be serviced?',
        a: 'In general horological practice, mechanical watches benefit from inspection and lubrication every 4 to 6 years so synthetic oils remain clean and gear wear is prevented.',
      },
      {
        q: 'Can I wear it every day?',
        a: 'Yes. Regular daily wear keeps automatic movements consistently wound and lubricants evenly distributed across the escapement and pivots.',
      },
    ],
  },
  {
    category: 'Shopping',
    items: [
      {
        q: 'How do I place an order?',
        a: 'Because CHRONOS is a frontend interactive demonstration, adding a timepiece to your bag and completing checkout creates an illustrative local order receipt without charging any payment method.',
      },
      {
        q: 'Can I customise my watch?',
        a: 'Yes. Visit the Customize studio to configure case alloys, dial styles, straps, and surface finishes directly on the 3D model and save configurations locally.',
      },
      {
        q: 'How do I save a watch?',
        a: 'Click the heart icon on any timepiece card or product page to save it to your browser-persisted Wishlist.',
      },
    ],
  },
  {
    category: 'Delivery',
    items: [
      {
        q: 'What are the delivery options?',
        a: 'The demonstration checkout offers Standard Insured Courier and Express Armored Courier options for illustrative comparison.',
      },
      {
        q: 'Can I track an order?',
        a: 'After completing demonstration checkout, your illustrative order number and estimated delivery window appear on the confirmation page and inside your demo Account history.',
      },
      {
        q: 'What is the return policy?',
        a: 'See our Shipping & Returns demonstration policy page for illustrative terms. No physical goods are shipped or returned from this demonstration showcase.',
      },
    ],
  },
];

export const FaqPage: React.FC = () => {
  const [openKey, setOpenKey] = useState<string>('Products-0');

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F0EBDD] pt-20">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 py-14 space-y-12">
        <div className="space-y-3 border-b border-[#1D1F24] pb-6">
          <p className="text-xs uppercase tracking-[0.26em] text-[#C6A66B]">Client Guidance</p>
          <h1 className="font-editorial text-5xl sm:text-6xl text-[#F0EBDD]">
            Frequently Asked Questions
          </h1>
        </div>

        <div className="space-y-10">
          {FAQ_CATEGORIES.map((group) => (
            <section key={group.category} className="space-y-3">
              <h2 className="text-xs uppercase tracking-[0.22em] text-[#C6A66B] mb-4">
                {group.category}
              </h2>
              <div className="divide-y divide-[#23252A] border border-[#23252A] bg-[#141518]">
                {group.items.map((item, idx) => {
                  const k = `${group.category}-${idx}`;
                  const isOpen = openKey === k;
                  return (
                    <div key={k}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenKey(isOpen ? '' : k)}
                        className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#191B20] transition-colors"
                      >
                        <span className="font-editorial text-2xl text-[#F0EBDD]">{item.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#C6A66B] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 text-sm text-[#BFC1C3] leading-relaxed">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};
