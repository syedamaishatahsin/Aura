import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { getSiteContent } from '@/src/lib/sanity/client';
import type { AnnouncementMessage } from '@/src/types/commerce';
import { AnnouncementBar } from '@/src/components/layout/AnnouncementBar';
import { Header } from '@/src/components/layout/Header';
import { Footer } from '@/src/components/layout/Footer';
import { CartDrawer } from '@/src/components/layout/CartDrawer';
import { SearchOverlay } from '@/src/components/layout/SearchOverlay';
import { CookieConsent } from '@/src/components/layout/CookieConsent';
import { RingSizeGuideModal } from '@/src/components/ui/RingSizeGuideModal';
import { Toast } from '@/src/components/ui/Toast';
import { HomePage } from '@/src/pages/HomePage';
import { CollectionPage } from '@/src/pages/CollectionPage';
import { ProductDetailPage } from '@/src/pages/ProductDetailPage';
import { WishlistPage } from '@/src/pages/WishlistPage';
import { AccountPage } from '@/src/pages/AccountPage';
import { SearchResultsPage } from '@/src/pages/SearchResultsPage';
import { OurStoryPage } from '@/src/pages/OurStoryPage';
import { NotFoundPage } from '@/src/pages/NotFoundPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const [announcements, setAnnouncements] = useState<AnnouncementMessage[]>([]);

  useEffect(() => {
    getSiteContent().then((cms) => setAnnouncements(cms.announcements));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#292725]">
          <AnnouncementBar messages={announcements} />
          <Header />
          <main id="main-content" className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/collections/:slug" element={<CollectionPage />} />
              <Route path="/products/:handle" element={<ProductDetailPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/account" element={<AccountPage />} />
              <Route path="/search" element={<SearchResultsPage />} />
              <Route path="/our-story" element={<OurStoryPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />

          {/* Global Drawers, Modals, and Gates */}
          <CartDrawer />
          <SearchOverlay />
          <RingSizeGuideModal />
          <CookieConsent />
          <Toast />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
