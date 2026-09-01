import React, { useState } from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { Toast } from './components/common/Toast';

import { MacHeroBanner } from './components/dashboard/MacHeroBanner';
import { CategoryIconsBar } from './components/dashboard/CategoryIconsBar';

import { PRODUCTS } from './data/products';
import { ProductCard } from './components/products/ProductCard';
import { ProductDetailPage } from './components/products/ProductDetailPage';

import { CartDrawer } from './components/modals/CartDrawer';
import { WishlistDrawer } from './components/modals/WishlistDrawer';
import { QuickViewModal } from './components/modals/QuickViewModal';
import { SearchModal } from './components/modals/SearchModal';
import { Sparkles, Flame, Shirt, Layers } from 'lucide-react';

import { NashikStoreShowcase } from './sections/NashikStoreShowcase';

import { AISizeAssistantModal } from './components/size/AISizeAssistantModal';
import { VirtualTryOnModal } from './components/tryon/VirtualTryOnModal';
import { AdminPortalPage } from './components/admin/AdminPortalPage';

const FullWidthStorefront = ({ onSelectProduct }) => {
  const { selectedCategory } = useShop();

  const shirtProducts = PRODUCTS.filter(p => p.category === "Shirts" || p.category === "Oversized T-Shirts");
  const denimProducts = PRODUCTS.filter(p => p.category === "Jeans" || p.category === "Cargo Pants");

  const filteredProducts = selectedCategory === "All"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-12 animate-fadeIn">
      
      {/* Hero Banner & Categories */}
      <MacHeroBanner />
      <CategoryIconsBar />

      {/* Brand Adda Nashik Real Animated Photo Gallery */}
      <NashikStoreShowcase />

      {selectedCategory === "All" ? (
        <>
          {/* SECTION 1: SHIRTS & T-SHIRTS COLLECTION */}
          <div id="shirts-section" className="space-y-6 pt-4 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center font-black shadow-sm">
                  <Shirt className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-black text-black tracking-tight">
                    SHIRTS & T-SHIRTS COLLECTION
                  </h2>
                  <p className="text-xs text-gray-500 font-semibold">
                    100% Combed Cotton, Graphic Oversized Tees & Vintage Linen Resort Shirts
                  </p>
                </div>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-purple-50 text-purple-900 border border-purple-200 text-xs font-black">
                {shirtProducts.length} Exclusive Shirts & Tees
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
              {shirtProducts.map(product => (
                <div key={product.id || product._id} onClick={() => onSelectProduct(product)}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 2: BAGGY JEANS & CARGOS COLLECTION */}
          <div id="denim-section" className="space-y-6 pt-8 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-black shadow-sm">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-black text-black tracking-tight">
                    BAGGY JEANS & CARGOS COLLECTION
                  </h2>
                  <p className="text-xs text-gray-500 font-semibold">
                    14oz Rigid Wide-Leg Denim, Acid Wash Skate Jeans & Tactical Cargo Pants
                  </p>
                </div>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-indigo-50 text-indigo-900 border border-indigo-200 text-xs font-black">
                {denimProducts.length} Baggy Denim & Cargos
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
              {denimProducts.map(product => (
                <div key={product.id || product._id} onClick={() => onSelectProduct(product)}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        /* SINGLE CATEGORY VIEW */
        <div className="space-y-6 pt-4">
          <div className="flex items-center justify-between border-b border-gray-200 pb-4">
            <div className="flex items-center gap-3">
              <h2 className="font-display text-2xl sm:text-3xl font-black text-black">
                {selectedCategory} Collection
              </h2>
              <Sparkles className="w-5 h-5 text-purple-600 animate-pulse" />
            </div>
            <span className="text-xs font-black text-gray-400">Showing {filteredProducts.length} items</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <div key={product.id || product._id} onClick={() => onSelectProduct(product)}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isAdminPortal, setIsAdminPortal] = useState(false);

  return (
    <ShopProvider>
      <AppBody
        selectedProduct={selectedProduct}
        setSelectedProduct={setSelectedProduct}
        isAdminPortal={isAdminPortal}
        setIsAdminPortal={setIsAdminPortal}
      />
    </ShopProvider>
  );
}

const AppBody = ({
  selectedProduct,
  setSelectedProduct,
  isAdminPortal,
  setIsAdminPortal
}) => {
  const {
    isSizeAssistantOpen,
    setIsSizeAssistantOpen,
    sizeAssistantProduct,
    isTryOnOpen,
    setIsTryOnOpen,
    tryOnProduct
  } = useShop();

  if (isAdminPortal) {
    return <AdminPortalPage onBackToStore={() => setIsAdminPortal(false)} />;
  }

  return (
    <div className="relative min-h-screen bg-[#EBECEF] text-[#0D0E12] font-sans antialiased selection:bg-black selection:text-white p-2 sm:p-4">
      
      {/* macOS Window Frame Outer Wrapper */}
      <div className="max-w-[1720px] mx-auto bg-[#F8F9FC] rounded-[2.5rem] border border-white/80 shadow-2xl overflow-hidden min-h-[95vh] flex flex-col justify-between">
        
        {/* Navbar */}
        <Navbar
          onOpenAdminPortal={() => setIsAdminPortal(true)}
        />

        {/* Dynamic Main Body */}
        <main className="flex-1">
          {selectedProduct ? (
            <ProductDetailPage
              product={selectedProduct}
              onBack={() => setSelectedProduct(null)}
            />
          ) : (
            <FullWidthStorefront onSelectProduct={(p) => setSelectedProduct(p)} />
          )}
        </main>

        {/* Footer */}
        <Footer />

      </div>

      {/* Drawers & Modals */}
      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
      <SearchModal />

      <AISizeAssistantModal
        isOpen={isSizeAssistantOpen}
        onClose={() => setIsSizeAssistantOpen(false)}
        product={sizeAssistantProduct}
      />

      <VirtualTryOnModal
        isOpen={isTryOnOpen}
        onClose={() => setIsTryOnOpen(false)}
        initialProduct={tryOnProduct}
      />

      <Toast />

    </div>
  );
};
