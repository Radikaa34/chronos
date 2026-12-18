import React from 'react';
import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';

export const ShippingReturnsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#08090B] text-[#F0EBDD] pt-20">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 py-14 space-y-10">
        <div className="space-y-3 border-b border-[#1D1F24] pb-6">
          <p className="text-xs uppercase tracking-[0.26em] text-[#C6A66B]">
            Demonstration Policies
          </p>
          <h1 className="font-editorial text-5xl sm:text-6xl text-[#F0EBDD]">
            Shipping &amp; Returns
          </h1>
          <p className="text-xs text-[#80694A]">
            All policies below are illustrative demonstration policies for the fictional CHRONOS
            brand. No real physical shipments or commercial warranties exist.
          </p>
        </div>

        <div className="space-y-8 text-sm sm:text-base text-[#BFC1C3] leading-relaxed">
          {[
            {
              title: 'Delivery Methods (Demonstration)',
              body: 'Our demonstration checkout illustrates two courier tiers: Complimentary Standard Insured Courier (5–7 business days) and Express Armored Courier ($120 illustrative fee, 2 business days).',
            },
            {
              title: 'Order Processing',
              body: 'In this static web demonstration, orders are recorded instantaneously in browser localStorage upon checkout confirmation and assigned an illustrative CHR reference number.',
            },
            {
              title: 'Returns & Refunds (Illustrative)',
              body: 'In a typical luxury boutique workflow, unworn timepieces in original presentation boxes would be eligible for a 14-day inspection return window. Because no real payment occurs here, no monetary refunds are issued.',
            },
            {
              title: 'Product Care & Illustrative Warranty Explanation',
              body: 'No real commercial warranty is offered. For educational context, mechanical watches should be kept away from strong magnets, rinsed only if water-resistance rated, and serviced periodically to maintain gear-train lubrication.',
            },
          ].map((sec) => (
            <section key={sec.title} className="space-y-2 pb-6 border-b border-[#1D1F24]">
              <h2 className="font-editorial text-3xl text-[#F0EBDD]">{sec.title}</h2>
              <p>{sec.body}</p>
            </section>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export const PrivacyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#08090B] text-[#F0EBDD] pt-20">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 py-14 space-y-10">
        <div className="space-y-3 border-b border-[#1D1F24] pb-6">
          <p className="text-xs uppercase tracking-[0.26em] text-[#C6A66B]">Documentation</p>
          <h1 className="font-editorial text-5xl sm:text-6xl text-[#F0EBDD]">
            Privacy &amp; Local Storage
          </h1>
        </div>

        <div className="space-y-8 text-sm sm:text-base text-[#BFC1C3] leading-relaxed">
          <section className="space-y-2 pb-6 border-b border-[#1D1F24]">
            <h2 className="font-editorial text-3xl text-[#F0EBDD]">No Backend Data Collection</h2>
            <p>
              CHRONOS is deployed as a static frontend website. We do not operate a backend server,
              analytics tracker, or external database, and no personal information submitted in forms
              leaves your browser.
            </p>
          </section>

          <section className="space-y-2 pb-6 border-b border-[#1D1F24]">
            <h2 className="font-editorial text-3xl text-[#F0EBDD]">
              Local Browser Storage (localStorage)
            </h2>
            <p>
              To provide a continuous multi-page shopping experience, CHRONOS stores your shopping
              bag, saved wishlist, custom watch configurations, search history, demonstration
              appointments, and demonstration order receipts locally in your browser’s{' '}
              <code className="font-mono text-[#C6A66B]">localStorage</code>.
            </p>
          </section>

          <section className="space-y-2 pb-6 border-b border-[#1D1F24]">
            <h2 className="font-editorial text-3xl text-[#F0EBDD]">
              Demonstration Account &amp; Checkout
            </h2>
            <p>
              Passwords entered in the demonstration account interface are hashed locally via
              SHA-256 and never stored in plain text. Checkout does not collect real payment card
              numbers and performs no real payment processing.
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export const TermsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#08090B] text-[#F0EBDD] pt-20">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 py-14 space-y-10">
        <div className="space-y-3 border-b border-[#1D1F24] pb-6">
          <p className="text-xs uppercase tracking-[0.26em] text-[#C6A66B]">Documentation</p>
          <h1 className="font-editorial text-5xl sm:text-6xl text-[#F0EBDD]">
            Terms of Demonstration
          </h1>
        </div>

        <div className="space-y-8 text-sm sm:text-base text-[#BFC1C3] leading-relaxed">
          <section className="space-y-2 pb-6 border-b border-[#1D1F24]">
            <h2 className="font-editorial text-3xl text-[#F0EBDD]">Fictional Brand Status</h2>
            <p>
              CHRONOS is an illustrative design and engineering showcase. It does not represent a
              real Swiss watchmaking manufacture, physical boutique, or commercial enterprise.
            </p>
          </section>

          <section className="space-y-2 pb-6 border-b border-[#1D1F24]">
            <h2 className="font-editorial text-3xl text-[#F0EBDD]">
              Illustrative Pricing &amp; Technical Data
            </h2>
            <p>
              All prices, calibre names, power reserves, and water resistance figures are fictional
              illustrations. The 3D mechanical watch is procedurally rendered in real time using
              Three.js.
            </p>
          </section>

          <section className="space-y-2 pb-6 border-b border-[#1D1F24]">
            <h2 className="font-editorial text-3xl text-[#F0EBDD]">No Real Transactions</h2>
            <p>
              Completing the bag, promo code, or checkout flow does not create a legally binding
              purchase contract or initiate any financial transaction.
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#08090B] text-[#F0EBDD] pt-20 flex flex-col justify-between">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center space-y-6">
        <div className="relative w-32 h-32 flex items-center justify-center">
          <svg viewBox="0 0 120 120" className="w-full h-full text-[#C6A66B]" aria-hidden="true">
            <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <circle
              cx="60"
              cy="60"
              r="44"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.8"
              strokeDasharray="3 5"
            />
            <line
              x1="60"
              y1="60"
              x2="60"
              y2="24"
              stroke="#F0EBDD"
              strokeWidth="1.5"
              className="origin-[60px_60px] animate-[spin_60s_linear_infinite]"
            />
            <line
              x1="60"
              y1="60"
              x2="86"
              y2="60"
              stroke="#C6A66B"
              strokeWidth="1.2"
              className="origin-[60px_60px] animate-[spin_12s_linear_infinite]"
            />
            <circle cx="60" cy="60" r="3" fill="#C6A66B" />
          </svg>
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#C6A66B]">Error 404</p>
        <h1 className="font-editorial text-5xl sm:text-7xl text-[#F0EBDD]">LOST IN TIME?</h1>
        <p className="text-sm sm:text-base text-[#BFC1C3] max-w-md">
          The page you requested does not exist within the CHRONOS archive.
        </p>
        <Link
          to="/"
          className="px-8 py-4 bg-[#C6A66B] text-[#08090B] text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#D5B87E] transition-colors"
        >
          Return Home
        </Link>
      </div>
      <Footer />
    </div>
  );
};
