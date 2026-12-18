import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#08090B] border-t border-[#1D1F24] text-[#BFC1C3]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-[#1A1C21]">
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="font-editorial text-3xl tracking-[0.28em] text-[#F0EBDD] inline-block"
            >
              CHRONOS
            </Link>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C6A66B]">
              Time is not measured. It is crafted.
            </p>
            <p className="text-sm text-[#9DA0A5] leading-relaxed max-w-sm">
              CHRONOS is a fictional independent luxury horology house created as an interactive 3D
              and digital brand demonstration. All timepieces, pricing, and transactions are illustrative.
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#F0EBDD]">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/collections" className="hover:text-[#C6A66B] transition-colors">
                  All Timepieces
                </Link>
              </li>
              <li>
                <Link to="/collections/noir" className="hover:text-[#C6A66B] transition-colors">
                  CHRONOS NOIR
                </Link>
              </li>
              <li>
                <Link to="/collections/aureus" className="hover:text-[#C6A66B] transition-colors">
                  CHRONOS AUREUS
                </Link>
              </li>
              <li>
                <Link to="/collections/meridian" className="hover:text-[#C6A66B] transition-colors">
                  CHRONOS MERIDIAN
                </Link>
              </li>
              <li>
                <Link to="/collections/atelier" className="hover:text-[#C6A66B] transition-colors">
                  CHRONOS ATELIER
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#F0EBDD]">
              The Maison
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/customize" className="hover:text-[#C6A66B] transition-colors">
                  Bespoke Customizer
                </Link>
              </li>
              <li>
                <Link to="/craftsmanship" className="hover:text-[#C6A66B] transition-colors">
                  Craftsmanship &amp; Movement
                </Link>
              </li>
              <li>
                <Link to="/our-story" className="hover:text-[#C6A66B] transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/atelier" className="hover:text-[#C6A66B] transition-colors">
                  The Atelier &amp; Appointments
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#C6A66B] transition-colors">
                  Contact Concierge
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#F0EBDD]">
              Client Care
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/bag" className="hover:text-[#C6A66B] transition-colors">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-[#C6A66B] transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/account" className="hover:text-[#C6A66B] transition-colors">
                  Client Account (Demo)
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#C6A66B] transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link to="/shipping-returns" className="hover:text-[#C6A66B] transition-colors">
                  Shipping &amp; Returns
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#80694A]">
          <p>
            © {new Date().getFullYear()} CHRONOS Horology Demonstration. Fictional brand &amp; procedural 3D showcase.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-[#F0EBDD] transition-colors">
              Privacy &amp; Local Storage
            </Link>
            <Link to="/terms" className="hover:text-[#F0EBDD] transition-colors">
              Terms of Demonstration
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
