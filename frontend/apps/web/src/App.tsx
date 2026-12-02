import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { CartProvider } from './context/CartProvider'
import { AboutPage } from './pages/AboutPage'
import { BatchesPage } from './pages/BatchesPage'
import { CartPage } from './pages/CartPage'
import { CheckoutPage } from './pages/CheckoutPage'
import { ContactPage } from './pages/ContactPage'
import { CourseDetailPage } from './pages/CourseDetailPage'
import { DownloadsPage } from './pages/DownloadsPage'
import { GalleryPage } from './pages/GalleryPage'
import { HomePage } from './pages/HomePage'
import { IndustriesPage } from './pages/IndustriesPage'
import { InstitutionalDetailPage } from './pages/InstitutionalDetailPage'
import { InstitutionalPage } from './pages/InstitutionalPage'
import {
  CancellationPage,
  PrivacyPage,
  ShippingPage,
  TermsPage,
  WarrantyPage,
} from './pages/legal/LegalPages'
import { ManufacturingPage } from './pages/ManufacturingPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { OrderConfirmationPage } from './pages/OrderConfirmationPage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { QuotePage } from './pages/QuotePage'
import { ServiceDetailPage } from './pages/ServiceDetailPage'
import { ServicesPage } from './pages/ServicesPage'
import { ShopPage } from './pages/ShopPage'
import { SportsPage } from './pages/SportsPage'
import { TrainingPage } from './pages/TrainingPage'
import { AdminAuthLayout } from './pages/admin/AdminAuthLayout'
import { AdminEnquiriesPage } from './pages/admin/AdminEnquiriesPage'
import { AdminLoginPage } from './pages/admin/AdminLoginPage'
import { AdminProtectedRoute } from './pages/admin/AdminProtectedRoute'

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/solutions/training" element={<TrainingPage />} />
            <Route path="/solutions/training/:slug" element={<CourseDetailPage />} />
            <Route path="/solutions/manufacturing" element={<ManufacturingPage />} />
            <Route path="/solutions/services" element={<ServicesPage />} />
            <Route path="/solutions/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/solutions/institutional" element={<InstitutionalPage />} />
            <Route path="/solutions/institutional/:slug" element={<InstitutionalDetailPage />} />
            <Route path="/solutions/sports" element={<SportsPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/shop/:slug" element={<ProductDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
            <Route path="/batches" element={<BatchesPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/downloads" element={<DownloadsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/quote" element={<QuotePage />} />
            <Route path="/legal/privacy" element={<PrivacyPage />} />
            <Route path="/legal/terms" element={<TermsPage />} />
            <Route path="/legal/shipping" element={<ShippingPage />} />
            <Route path="/legal/cancellation" element={<CancellationPage />} />
            <Route path="/legal/warranty" element={<WarrantyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          <Route element={<AdminAuthLayout />}>
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route element={<AdminProtectedRoute />}>
              <Route path="/admin" element={<AdminEnquiriesPage />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  )
}
