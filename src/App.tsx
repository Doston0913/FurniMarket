/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { ProductDetail } from './pages/ProductDetail';
import { FavoritesPage } from './pages/FavoritesPage';
import { CartModal } from './components/CartModal';
import { AuthModal } from './components/AuthModal';
import { ToastContainer } from './components/ToastContainer';

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-gray-50/50">
          <Header 
            onOpenAuth={() => setIsAuthOpen(true)} 
            onOpenCart={() => setIsCartOpen(true)} 
          />
          
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/favorites" element={<FavoritesPage />} />
            </Routes>
          </main>

          {/* Footer */}
          <footer className="bg-white border-t border-gray-100 py-12 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="col-span-1 md:col-span-2">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-xl leading-none">F</span>
                    </div>
                    <span className="font-bold text-xl tracking-tight text-gray-900">
                      FurniMarket
                    </span>
                  </div>
                  <p className="text-gray-500 max-w-sm">
                    Ваш надежный партнер в мире мебельной и строительной фурнитуры. Широкий ассортимент, высокое качество и быстрая доставка.
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-4">Покупателям</h4>
                  <ul className="space-y-2 text-gray-500">
                    <li><a href="#" className="hover:text-blue-600 transition-colors">Как сделать заказ</a></li>
                    <li><a href="#" className="hover:text-blue-600 transition-colors">Оплата и доставка</a></li>
                    <li><a href="#" className="hover:text-blue-600 transition-colors">Возврат товара</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-4">Контакты</h4>
                  <ul className="space-y-2 text-gray-500">
                    <li>8 (800) 555-35-35</li>
                    <li>info@furnimarket.ru</li>
                    <li>г. Москва, ул. Строителей, 1</li>
                  </ul>
                </div>
              </div>
              <div className="mt-12 pt-8 border-t border-gray-100 text-center text-gray-400 text-sm">
                &copy; {new Date().getFullYear()} FurniMarket. Все права защищены.
              </div>
            </div>
          </footer>

          {/* Modals & Overlays */}
          <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
          <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
          <ToastContainer />
        </div>
      </Router>
    </AppProvider>
  );
}
