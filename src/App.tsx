/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import SearchPage from './pages/Search';
import SalonsPage from './pages/Salons';
import { LocationProvider } from './contexts/LocationContext';
import { FilterProvider } from './contexts/FilterContext';
import { AuthProvider } from './contexts/AuthContext';

// Layout Imports
import PublicLayout from './layouts/PublicLayout';
import CustomerAppLayout from './layouts/CustomerAppLayout';
import OwnerLayout from './layouts/OwnerLayout';

// Page Imports
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Profile from './pages/Profile';
import AccountSettings from './pages/AccountSettings';
import PublicProfile from './pages/PublicProfile';

// Placeholders Imports
import {
  PublicSearchPlaceholder,
  SalonsListPlaceholder,
  SingleSalonPlaceholder,
  CustomerHomePlaceholder,
  CustomerBookingsPlaceholder,
  CustomerRewardsPlaceholder,
  CustomerWishlistPlaceholder,
  CustomerNotificationsPlaceholder,
  OwnerDashboardPlaceholder,
  OwnerServicesPlaceholder,
  OwnerBookingsPlaceholder,
  OwnerWebsitePlaceholder
} from './components/Placeholders';

export default function App() {
  return (
    <LocationProvider>
      <FilterProvider>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              
              {/* 1. PUBLIC ROUTES (PublicLayout) */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/salons" element={<SalonsPage />} />
                <Route path="/salon/:slug" element={<SingleSalonPlaceholder />} />
                <Route path="/site/:slug" element={<SingleSalonPlaceholder />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/profile/:nexoraId" element={<PublicProfile />} />
              </Route>

              {/* 2. CUSTOMER PRIVATE ROUTES (CustomerAppLayout) */}
              <Route element={<CustomerAppLayout />}>
                <Route path="/app/customer" element={<CustomerHomePlaceholder />} />
                <Route path="/app/customer/search" element={<SearchPage />} />
                <Route path="/bookings" element={<CustomerBookingsPlaceholder />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/account-settings" element={<AccountSettings />} />
                <Route path="/rewards" element={<CustomerRewardsPlaceholder />} />
                <Route path="/wishlist" element={<CustomerWishlistPlaceholder />} />
                <Route path="/notifications" element={<CustomerNotificationsPlaceholder />} />
              </Route>

              {/* 3. OWNER MERCHANT ROUTES (OwnerLayout) */}
              <Route element={<OwnerLayout />}>
                <Route path="/dashboard" element={<OwnerDashboardPlaceholder />} />
                <Route path="/app/owner" element={<OwnerDashboardPlaceholder />} />
                <Route path="/dashboard/services" element={<OwnerServicesPlaceholder />} />
                <Route path="/dashboard/bookings" element={<OwnerBookingsPlaceholder />} />
                <Route path="/dashboard/website" element={<OwnerWebsitePlaceholder />} />
              </Route>

              {/* 4. OLD / BACKWARD-COMPATIBLE FALLBACKS MAP TO MODERN ROLES */}
              <Route path="/owner/dashboard" element={<Navigate to="/dashboard" replace />} />
              <Route path="/owner/signup" element={<Navigate to="/" replace />} />
              <Route path="/owner/services" element={<Navigate to="/dashboard/services" replace />} />
              <Route path="/shop/:shopSlug" element={<Navigate to="/salon/default" replace />} />

              {/* Fallback Catch-all redirect to Home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </FilterProvider>
    </LocationProvider>
  );
}
