import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { BagDrawer } from './components/BagDrawer';
import { HomePage } from './pages/HomePage';
import { CollectionsPage } from './pages/CollectionsPage';
import { WatchDetailPage } from './pages/WatchDetailPage';
import { CustomizePage } from './pages/CustomizePage';
import { CraftsmanshipPage } from './pages/CraftsmanshipPage';
import { OurStoryPage } from './pages/OurStoryPage';
import { AtelierPage } from './pages/AtelierPage';
import { BagPage } from './pages/BagPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { WishlistPage } from './pages/WishlistPage';
import { SearchPage } from './pages/SearchPage';
import { AccountPage } from './pages/AccountPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import {
  NotFoundPage,
  PrivacyPage,
  ShippingReturnsPage,
  TermsPage,
} from './pages/PolicyPages';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  const basename = import.meta.env.BASE_URL || '/';

  return (
    <StoreProvider>
      <BrowserRouter basename={basename}>
        <ScrollToTop />
        <div className="min-h-screen bg-[#08090B] text-[#F0EBDD]">
          <Navbar />
          <BagDrawer />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/collections" element={<CollectionsPage />} />
              <Route path="/collections/:collectionSlug" element={<CollectionsPage />} />
              <Route path="/watches/:slug" element={<WatchDetailPage />} />
              <Route path="/customize" element={<CustomizePage />} />
              <Route path="/craftsmanship" element={<CraftsmanshipPage />} />
              <Route path="/our-story" element={<OurStoryPage />} />
              <Route path="/atelier" element={<AtelierPage />} />
              <Route path="/bag" element={<BagPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/account" element={<AccountPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/shipping-returns" element={<ShippingReturnsPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </StoreProvider>
  );
}
