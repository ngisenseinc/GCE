/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Topbar } from './components/Topbar';
import { Navbar } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { Storefront } from './pages/Storefront';
import { Dashboard } from './pages/Dashboard';

export default function App() {
  return (
    <HelmetProvider>
      <Router>
        <div className="min-h-screen flex flex-col font-sans text-gray-900">
          <Topbar />
          <Navbar />
          <CartDrawer />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Storefront />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </main>
        </div>
      </Router>
    </HelmetProvider>
  );
}
