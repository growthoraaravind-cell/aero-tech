import { lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Layout } from './Layout';
import { EnquiryProvider } from './EnquiryContext';
import { LenisProvider } from '@/hooks/useLenis';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';

const Home = lazy(() => import('@/pages/Home'));
const About = lazy(() => import('@/pages/About'));
const Capabilities = lazy(() => import('@/pages/Capabilities'));
const Infrastructure = lazy(() => import('@/pages/Infrastructure'));
const Quality = lazy(() => import('@/pages/Quality'));
const GalleryCustomers = lazy(() => import('@/pages/GalleryCustomers'));
const Contact = lazy(() => import('@/pages/Contact'));
const Legal = lazy(() => import('@/pages/Legal'));
const NotFound = lazy(() => import('@/pages/NotFound'));
const Product = lazy(() => import('@/pages/Product'));

export default function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <BrowserRouter>
          <LenisProvider>
            <EnquiryProvider>
              <Routes>
                <Route element={<Layout />}>
                  <Route index element={<Home />} />
                  <Route path="about" element={<About />} />
                  <Route path="capabilities" element={<Capabilities />} />
                  <Route path="infrastructure" element={<Infrastructure />} />
                  <Route path="quality" element={<Quality />} />
                  <Route path="products/:slug" element={<Product />} />
                  <Route path="gallery" element={<GalleryCustomers />} />
                  <Route path="contact" element={<Contact />} />
                  <Route path="privacy" element={<Legal kind="privacy" />} />
                  <Route path="terms" element={<Legal kind="terms" />} />
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
            </EnquiryProvider>
          </LenisProvider>
        </BrowserRouter>
      </HelmetProvider>
    </ErrorBoundary>
  );
}
