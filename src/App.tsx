/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ShopPage from './pages/ShopPage';
import { InquiryProvider } from './context/InquiryContext';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <InquiryProvider>
          <div className="min-h-screen bg-white dark:bg-brand-primary transition-colors duration-300">
            <Navbar />
            <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/shop" element={<ShopPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </InquiryProvider>
    </ThemeProvider>
  </BrowserRouter>
);
}

