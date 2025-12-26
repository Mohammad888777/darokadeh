
import React, { useState } from 'react';

const BestSellersSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState("همه");

  const products = [
    {
      id: 1,
      title: "کالم انرژی",
      brand: "نچرال ورلد",
      price: 238000,
      oldPrice: 280000,
      discount: 15,
      category: "ضد اضطراب",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5fqt7FREvEdHH5DB566GxTBUUGWUZpQnpyD2JdwgKHNEyc0OoAgfLNS1aSdFs_h4gXMcuF_yFCUMKfPr2J48eJjWLQXg7xycfwNKRt9i0lC0H7DwJCRs16wNjgaTtpqoYEnLCbyL_073oufIqbj0tGZUNQRRFOwckDVD3zH0sUExOrS2_bbHAMf645jW02n30BEzoO05r7mg4i81E6CjL3kFLg2hgsWnNKEdqPOYBzMMveVG-pKI9KlM3vnas4YZ-bTOZzJzdIQbt"
    },
    {
      id: 2,
      title: "مود پلاس",
      brand: "نوتروکس",
      price: 315000,
      oldPrice: 350000,
      discount: 10,
      category: "ضد اضطراب",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAbikCuekph6JRV3SlhigSUoYAFiow9ye252BrdrRh4RjbIFR965BUNstUXLc3MceaSM8qv6I0ix9He9nriFkPIoy28UBnkMU2dS-SPMKLmb3Wv02a3n6f-SOG5TDB6Xk7NapIjUTzYQ3TW91am5X0EagZPAbxWRKH7wF-UhycVkstj88JDy7cP9_FTT_UCvpZEFJ8rBLQ2X5Jb9r77z4QfMNW7Zp4NMaROkF2SmN38FMrYx6C2_bs-i4HrCPyjfu_gD56zhyBWOk4B"
    },
    {
      id: 3,
      title: "سرم ویتامین سی",
      brand: "پریم",
      price: 450000,
      category: "ویتامین سی",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMZacr-JhOJFv_6T4KBQ0sgHsVFndlOXKW3rFLgP84yy6IHa826VZaTC6K5-YYCSh9tyo9IvgyZL0Iso8vpw9uO8MpE2Vla37dePGSPLurgmM5mGoTGzhVkrsjtiz9yKcWGc01l5xpLR490Ln9V1iSs1xeRx5O9yRTVexgKMUBEYyb84S0CHUPdTFegOIPn7hw7n9K0193GaCJDB6n3JGh2M2K_vZ4ggGIWudW6nbInuskttBZguDq4_skwI1kTRNogle3xGznTjgJ"
    },
    {
      id: 4,
      title: "فوم شستشو",
      brand: "لافارر",
      price: 180500,
      oldPrice: 190000,
      discount: 5,
      category: "مرطوب کننده",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDbO-xazNn93KvrcVQzJN3_pIntdRjn7lc_4OGLW0bNJ8qqHN-GBzuKKP_qAUpJyjDfZFXhMaa0yKyODs8tlqEMcUDdoU-aIvYk7_zdoupvppS4StQXzgGP57ig9prl3F1Kji5pdHsW0G3oU5UeUf-bz6HWM120QECenzxsGpfgfVdYCQPNinMLLBrzDHkf0N6ngHSNvS5wqesHCOqmEqOf3bo_JclBJGCoWG5tGFjUc_zt7oFwHpee32Hbl82EreQrZ-FXkzzVRGnT"
    }
  ];

  const filteredProducts = activeFilter === "همه" 
    ? products 
    : products.filter(p => p.category === activeFilter);

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-2 lg:grid-cols-2 gap-4">
        <div className="relative overflow-hidden rounded-2xl bg-[#E8DED6] h-44 md:h-64 group cursor-pointer shadow-soft">
           <div className="absolute inset-0 flex flex-col md:flex-row items-center justify-between px-4 py-4 z-10">
            <div className="w-full md:w-1/3 flex justify-center"><img alt="Soskin" className="object-contain h-24 md:h-48" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuo6cktnUcA6t1IFywg04nbi7xyav2VR8yftkXX5iXHf5nk3GIH9o7M03DPf6Fb98vsxrllIkOGjzSs0RxiecIlpnch--25_D1eOkMbSPcB3OEz57f4OgFYCAUNqVGwt-Q8NyWo8eM9XgS_Owfvqc1LR1d-oAzLRxSvxLHivWFE-KDLovn6oeXEDnvGomIQ3M_T_FWhUFrB2bioEE3mLp_i3en3RaUxT7zUJGp18Y6OXhv4QpKPaRnm7ulCDurwJYlpDtGUq4ha-Hu" /></div>
            <div className="w-full md:w-2/3 text-right"><h3 className="text-lg font-serif font-bold text-gray-800">soskin</h3><h4 className="text-xs font-bold text-gray-700">سسکین</h4></div>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-orange-400 to-orange-500 h-44 md:h-64 group cursor-pointer shadow-soft">
          <div className="absolute inset-0 flex flex-col md:flex-row items-center justify-between px-4 py-4 z-10 text-white">
            <div className="w-full md:w-1/3 flex justify-center"><img alt="AreUOK" className="object-contain h-24 md:h-48" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBL6gkivPsDnntgmCIWw_6d79kFhGplJkLDnZLAnlvqqXA6T9TuIDPNNZ9aI8mqt9FxJFmAygeYLHNgM31qHsi4H7a08AhPRmZxoZq9va8MFk9dqv8Eogw9Ps-x8RWU9ZPIb_b5zl68SZI-0jXpRQmhhBAY2JuC5RW63hveWMr5PB8qx5G3ZRDtMA4NlJXQ_2Tm5z-jvGWC1FSE0Anm8Ch0ZZsRzG5lAFMNCLGvdoc_Qu1C1VlHJAt05KCBGMr-z2NPPSKGlyE96Cnu" /></div>
            <div className="w-full md:w-2/3 text-right"><h3 className="text-sm md:text-xl font-bold">آریو اُکی</h3></div>
          </div>
        </div>
      </div>

      <div className="bg-[#0B2545] rounded-2xl p-4 md:p-6 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-4">
          <img alt="Best Sellers" className="w-12 h-12 md:w-16 md:h-16" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDh5ZT3QmL6tpyMYbnAnM4VBDNThgFN5ODdFgFWdnW9wwi9CEuudal6CBT-_1dPLjc4CZLf6G34MFObKgWi5POTWO7yqvw3qTnO5T67l9hxqqcWx6jbHEKEBwkI52i6M1DeRI-4pGf7GmduUuxeZ3IBEsHszinzQFKR_jOxO6a1D52__XvM9O-In-9SxKT7e_F_KLppAL0ij8MjiFt6kLAZHMqKsJHTENObWssikLBg4GQpulNRhRILxOoj6wkXGR4bZ8wtuEXEhTpA" />
          <div className="text-right"><h2 className="text-white text-lg font-bold">پرفروش ترین محصولات</h2></div>
        </div>
        <button className="text-white text-xs bg-white/10 px-4 py-2 rounded-full border border-white/20">مشاهده همه</button>
      </div>

      <div className="flex space-x-3 space-x-reverse overflow-x-auto hide-scroll pb-2">
        {['همه', 'ضد اضطراب', 'ویتامین سی', 'اوردینری', 'مکمل ضد ریزش مو', 'ضد آفتاب', 'مرطوب کننده'].map((filter) => (
          <button 
            key={filter} 
            onClick={() => setActiveFilter(filter)}
            className={`flex-shrink-0 px-4 py-2 rounded-full border text-sm font-bold transition-all duration-300 ${
              activeFilter === filter 
              ? "border-primary bg-primary text-white scale-105" 
              : "border-gray-200 bg-white text-gray-700 hover:border-primary/50"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="flex flex-row overflow-x-auto hide-scroll gap-6 pb-12 -mx-4 px-4 snap-x snap-mandatory">
        {filteredProducts.length > 0 ? filteredProducts.map((p) => (
          <div key={p.id} className="bg-white rounded-2xl border border-gray-100 shadow-soft p-4 relative flex flex-col flex-shrink-0 w-64 md:w-72 snap-start group">
            {p.discount && <div className="absolute top-4 right-4 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-md z-10">{p.discount}٪</div>}
            <div className="relative aspect-square mb-4 flex items-center justify-center p-4 bg-gray-50 rounded-xl group-hover:bg-gray-100 transition-colors">
              <img alt={p.title} className="max-h-full object-contain" src={p.image} />
            </div>
            <div className="flex-grow flex flex-col items-center text-center">
              <h3 className="font-bold text-gray-800 mb-1">{p.title}</h3>
              <p className="text-xs text-gray-400 mb-4">{p.brand}</p>
              <div className="mt-auto w-full">
                <div className="flex items-center justify-center gap-2 mb-4">
                  {p.oldPrice && <span className="text-gray-400 text-xs line-through">{p.oldPrice.toLocaleString()}</span>}
                  <span className="text-primary-dark font-black text-lg">{p.price.toLocaleString()} <span className="text-[10px] text-gray-400 font-normal">تومان</span></span>
                </div>
                <button className="bg-accent-purple text-white w-10 h-10 rounded-full flex items-center justify-center mx-auto shadow-md"><span className="material-icons-round">add</span></button>
              </div>
            </div>
          </div>
        )) : <div className="w-full py-12 text-center text-gray-400 italic">محصولی در این دسته‌بندی یافت نشد.</div>}
      </div>
    </div>
  );
};

export default BestSellersSection;
