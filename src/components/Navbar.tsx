import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Collections', to: '/collections' },
  { label: 'Craftsmanship', to: '/craftsmanship' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Atelier', to: '/atelier' },
];

export const Navbar: React.FC = () => {
  const { bagCount, wishlist, setBagDrawerOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          scrolled || mobileOpen
            ? 'bg-[#08090B]/95 border-b border-[#23252A]'
            : 'bg-gradient-to-b from-[#08090B]/85 to-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 md:h-20 flex items-center justify-between gap-6">
          {/* Left: CHRONOS Wordmark */}
          <Link
            to="/"
            className="font-editorial text-2xl md:text-[26px] font-semibold tracking-[0.26em] text-[#F0EBDD] hover:text-[#C6A66B] transition-colors whitespace-nowrap shrink-0"
          >
            CHRONOS
          </Link>

          {/* Center: Primary Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-8 text-[13px] tracking-[0.14em] uppercase"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    active ? 'text-[#C6A66B]' : 'text-[#BFC1C3] hover:text-[#F0EBDD]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#C6A66B]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Utility Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              to="/search"
              aria-label="Search timepieces"
              className="w-10 h-10 flex items-center justify-center text-[#BFC1C3] hover:text-[#F0EBDD] transition-colors focus-visible:outline-1 focus-visible:outline-[#C6A66B]"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </Link>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlist.length} items)`}
              className="relative w-10 h-10 flex items-center justify-center text-[#BFC1C3] hover:text-[#F0EBDD] transition-colors focus-visible:outline-1 focus-visible:outline-[#C6A66B]"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.5} />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 text-[10px] font-mono tabular-nums text-[#C6A66B] leading-none">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setBagDrawerOpen(true)}
              aria-label={`Shopping bag (${bagCount} items)`}
              className="relative h-10 px-2.5 flex items-center gap-1.5 text-[#BFC1C3] hover:text-[#F0EBDD] transition-colors cursor-pointer focus-visible:outline-1 focus-visible:outline-[#C6A66B]"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
              <span className="text-[11px] font-mono tabular-nums text-[#C6A66B]">
                {bagCount}
              </span>
            </button>

            <Link
              to="/account"
              aria-label="Client account"
              className="hidden sm:flex w-10 h-10 items-center justify-center text-[#BFC1C3] hover:text-[#F0EBDD] transition-colors focus-visible:outline-1 focus-visible:outline-[#C6A66B]"
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-[#F0EBDD] cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" strokeWidth={1.5} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#08090B] border-t border-[#23252A] px-6 py-6">
            <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-sm uppercase tracking-[0.16em] text-[#F0EBDD] hover:text-[#C6A66B] py-2 border-b border-[#181A1E]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/customize"
                className="text-sm uppercase tracking-[0.16em] text-[#C6A66B] py-2 border-b border-[#181A1E]"
              >
                Watch Customizer
              </Link>
              <Link
                to="/account"
                className="text-sm uppercase tracking-[0.16em] text-[#BFC1C3] hover:text-[#F0EBDD] py-2"
              >
                Account
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
