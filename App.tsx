
import React, { useState } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import ProductGrid from './components/ProductGrid';
import BrandSection from './components/BrandSection';
import Categories from './components/Categories';
import PromoSection from './components/PromoSection';
import LatestProductGroups from './components/LatestProductGroups';
import NewArrivalsSection from './components/NewArrivalsSection';
import BestSellersSection from './components/BestSellersSection';
import MagazineSection from './components/MagazineSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [selectedTag, setSelectedTag] = useState("همه");

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background-light">
      <Header />
      
      <div className="bg-white pb-4 px-4 pt-4 shadow-sm sticky top-16 z-30">
        <SearchBar />
      </div>

      <main className="flex-grow container mx-auto px-3 md:px-4 py-8 space-y-12 md:space-y-16">
        
        <section>
          <div className="flex items-center gap-2 mb-6 md:mb-8 px-1">
            <span className="material-icons-round text-primary text-2xl">auto_awesome</span>
            <h2 className="text-lg md:text-xl font-black text-gray-800">پیشنهادات ویژه</h2>
          </div>
          <PromoSection />
        </section>

        <section>
          <h2 className="text-lg md:text-xl font-black mb-8 text-center text-gray-800">دسته‌بندی‌های اصلی</h2>
          <Categories />
        </section>

        <div className="border-t border-gray-200"></div>

        <section className="space-y-8">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h2 className="text-xl font-black text-gray-800">محصولات منتخب</h2>
              <CategoryFilter activeTag={selectedTag} onSelect={setSelectedTag} />
            </div>
            <ProductGrid filter={selectedTag} />
          </div>
        </section>

        <section>
          <BrandSection />
        </section>

        <section>
          <LatestProductGroups />
        </section>

        <section>
          <NewArrivalsSection />
        </section>

        <section>
          <BestSellersSection />
        </section>

        <section>
          <MagazineSection />
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default App;
