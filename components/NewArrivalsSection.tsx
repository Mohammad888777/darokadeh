
import React, { useState } from 'react';

const NewArrivalsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState("روشن کننده و ضد لک");

  const products = [
    {
      id: 1,
      title: "سرم گرانوله شده و روشن کننده صورت",
      brand: "ساینس تاکس",
      price: 1288000,
      oldPrice: 1650000,
      discount: 22,
      category: "روشن کننده و ضد لک",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAHShWAwN2v1cu8WjyaczIsuN5ChEA1C7mf0JJmwtXIIc_-KLSFJxJQizzMoRyL9qc-veFyvzDAM5JaRBSpxQZqDaEQGUCy5g2_Yp-Ei8hqqiLSMh-hHlEKAdBQdhebOPJ6IfQDzZzyFFxKLRIlCDIss6HW9j_1x_420-DrfVl8tVua2g6PV37eFUJOzYEUW816q5Ip4I_54SwwmMxhxXNZ0X-nvOsvNWhBJ7Zeng5DrCwazPrUiHsPalaVs2ezsed3qBruJSEQFxnl"
    },
    {
      id: 2,
      title: "پیگما شاین (30 عددی)",
      brand: "نوتری وایز",
      price: 345000,
      category: "روشن کننده و ضد لک",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBf1g8h3rkM7ZuLKLH2LzE1A14aoVH9xyFizXJDc1yexD6KAYTyZLXafi_86IPCu1nvkEGZwuBkHuOXoakStM3NNBHSqor0jyDZqAY0XI3zlYiYpK6GNLFKGQZvHBJ55cJIKz7otBHnE98x-Zx9LozCUP1avpWG0f4VrBqzZJ1PGz_2DhT1BpgLGGNA_bTsjOmprl2vDc5Zdz7Xvmv5WsO_A14FhmnQknHqLZztCjkkyG2Kzw1GCc_SIrjlgSSU1FqTVUnxAihK0m9q"
    },
    {
      id: 3,
      title: "قرص مولتی ویتامین مینرال",
      brand: "یوروویتال",
      price: 212500,
      oldPrice: 250000,
      discount: 15,
      category: "آنفولانزا و سرماخوردگی",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAmXZNzcQ1eNAryGoTBGauA88V1Rw1KwTL-8LawCPL8DVI_JpsTj1IuSqO3YKUbSCDe058TyBrZEl16YLL9_J-OgGlDQKdV1cwhOciZIOXmWj4FmbBx-2P2OG6zaDFiPDxCkq__X9Fyeznw2pDDcuJnD5nd99oqikjOXJvGn4MvdL7srOjWiB3sFO6BPbGRTIW32N8OB7ouOfLnmJDo-fBuglqR3nVmFQYorHKft-cLIAtCyhjCSpJCl9KDbbo9b0siWx4AtFeScfVs"
    },
    {
      id: 4,
      title: "کپسول زینک پلاس (۱۰ میلی گرم)",
      brand: "یوروهیل",
      price: 98000,
      category: "مکمل ورزشی",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBf1g8h3rkM7ZuLKLH2LzE1A14aoVH9xyFizXJDc1yexD6KAYTyZLXafi_86IPCu1nvkEGZwuBkHuOXoakStM3NNBHSqor0jyDZqAY0XI3zlYiYpK6GNLFKGQZvHBJ55cJIKz7otBHnE98x-Zx9LozCUP1avpWG0f4VrBqzZJ1PGz_2DhT1BpgLGGNA_bTsjOmprl2vDc5Zdz7Xvmv5WsO_A14FhmnQknHqLZztCjkkyG2Kzw1GCc_SIrjlgSSU1FqTVUnxAihK0m9q"
    }
  ];

  const filteredProducts = products.filter(p => p.category === activeFilter);

  return (
    <div className="space-y-8">
      {/* Hero banners... same as before */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative overflow-hidden rounded-2xl h-48 md:h-56 bg-gradient-to-l from-[#bc4e9c] to-[#f8b070] shadow-lg flex items-center justify-between p-6 group cursor-pointer transition-transform hover:scale-[1.01]">
          <div className="flex flex-col text-white z-10 max-w-[60%]">
            <h2 className="text-2xl md:text-3xl font-black mb-1 drop-shadow-sm text-right">بتا پاپیلو</h2>
            <p className="text-xs md:text-sm font-medium opacity-90 leading-relaxed text-right">مکمل تخصصی تقویت سیستم ایمنی</p>
            <div className="flex justify-end mt-3"><span className="bg-white/30 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-semibold">Nutrax</span></div>
          </div>
          <div className="relative z-10 flex items-center justify-center w-40 h-full">
            <img alt="Nutrax" className="w-32 h-auto object-contain drop-shadow-2xl z-10 rotate-[-5deg]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxQXZFaYQPH7APvD0629gu1hunCZjATDQc4e4K_7r7hD-fRBNmzN4EZ-xx4GaONSfV5N6LkD3NMd7vAS-rODrZiDKD4qE9EYsZYpGhEVnK-EpIGA0sEU_wC-ZaJCDYq2vZXYWecs1DYR_3JVF85Z5Lpmwm6cWCfmAUdtZDhJ1hNN_amdYVFUmBh1WPWORNgYFNqqltKh2a1ScFt4m2Yjw5S9GmIZMKwLUubg0gXG-8AimSBnjgfAFnCmS0-Yx5NRBhV7Lt38TFCzao" />
          </div>
        </div>
        <div className="relative overflow-hidden rounded-2xl h-48 md:h-56 bg-gradient-to-r from-[#8B3A3A] to-[#C16B6B] shadow-lg flex items-center justify-between p-6 group cursor-pointer transition-transform hover:scale-[1.01]">
          <div className="flex flex-col text-white z-10 max-w-[55%]">
            <h2 className="text-2xl md:text-3xl font-black mb-1 drop-shadow-sm text-right">آی لش</h2>
            <p className="text-xs md:text-sm font-medium opacity-90 leading-relaxed text-right">کمک به حفظ سلامت مو و تقویت مژه و ابرو</p>
            <div className="flex justify-end mt-3"><span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-semibold">Dermax</span></div>
          </div>
          <div className="relative z-10 flex items-center justify-end w-48 h-full">
             <img alt="Dermax" className="w-20 md:w-24 h-auto object-contain drop-shadow-xl z-10 rotate-[5deg]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfK9zt6R9LwcF91VRgTvIt4oGkIKt3N-c1VyzkhrWfqDUi5M56cqse0thCMnOCYos8WPGDA6K0OUqOMkHnlHAWBBz-6cUYAAj3hzLjt8u-tXAZu3cT0ZcoqiKO8YOwrVD7fyhCq-4warZ0mTitRe1tTi2P3gyGcx-wfYOvOfXvDjty6D2eYg4b03up-hmsEnl0PvVh31hrD0WiCYYkL7qJ4joHPavc86pAKVVUuwNc8a8gEy90MSnCalV_8diBTxCwJvigDGgQLUmA" />
          </div>
        </div>
      </div>

      <div className="relative w-full rounded-2xl overflow-hidden h-24 bg-[#0f172a] flex items-center justify-between px-6 shadow-md">
        <div className="flex justify-between w-full items-center">
            <div className="flex items-center gap-3">
              <img alt="New" className="w-10 h-10 object-contain brightness-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkL8amREp0JRfuuJUowg8CRTbp-Bbp_Pnw0N-ayVLDX9H9CR3uj2D-Iglaco4Ff8iiIOtk2BrNS1C3GarMUhboUaGt9C92rofz-cS0NWy7NYf0sDQpFKLGw_EtuIOfahW1iq6cr1MibayFo22xQ3DOkf3qI1oCTqnbwRzdev6yhvtXGc3ofQnIIrktPzCs_E_Jogi6CBNTYjTpO9TCjQE3RH2H-R4LBjtjnnkKmyVaOFVm_45oehW6c1cUEhEsDqXcRy5_YsT7uIyN" />
              <div><h3 className="text-white text-lg font-bold">جدیدترین محصولات</h3></div>
            </div>
            <button className="text-xs text-white bg-white/10 px-4 py-2 rounded-full border border-white/20">مشاهده همه</button>
          </div>
      </div>

      <div className="flex gap-3 overflow-x-auto hide-scroll py-2 -mx-4 px-4">
        {['روشن کننده و ضد لک', 'ضد چروک', 'آرکایا', 'آنفولانزا و سرماخوردگی', 'مکمل ورزشی'].map((tag) => (
          <button 
            key={tag} 
            onClick={() => setActiveFilter(tag)}
            className={`whitespace-nowrap px-4 py-2 rounded-full border text-sm font-bold shadow-sm transition-all duration-300 ${
              activeFilter === tag 
              ? "border-primary bg-primary text-white scale-105" 
              : "border-gray-200 bg-white text-gray-600 hover:border-primary/40"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="flex flex-row overflow-x-auto hide-scroll gap-4 pb-12 -mx-4 px-4 snap-x snap-mandatory">
        {filteredProducts.length > 0 ? filteredProducts.map((p) => (
          <div key={p.id} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-3 flex flex-col justify-between group h-full hover:shadow-xl transition-shadow relative flex-shrink-0 w-64 md:w-72 snap-start">
            {p.discount && <span className="absolute top-3 right-3 bg-primary text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm z-10">{p.discount}٪</span>}
            <div className="w-full aspect-square flex items-center justify-center mb-4 p-2">
              <img alt={p.title} className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform" src={p.image} />
            </div>
            <div className="space-y-2 text-center">
              <h3 className="text-sm font-bold text-gray-800 leading-tight line-clamp-2">{p.title}</h3>
              <p className="text-xs text-gray-500">{p.brand}</p>
              <div className="flex items-end justify-between mt-2">
                <div className="flex flex-col items-start">
                  {p.oldPrice && <span className="text-xs text-gray-400 line-through decoration-red-400">{p.oldPrice.toLocaleString()}</span>}
                  <div className="flex items-center gap-1">
                    <span className="text-base font-black text-gray-900">{p.price.toLocaleString()}</span>
                    <span className="text-[10px] text-gray-500">تومان</span>
                  </div>
                </div>
                <button className="w-8 h-8 rounded-full bg-accent-purple text-white flex items-center justify-center shadow-lg"><span className="material-icons-round text-lg">add</span></button>
              </div>
            </div>
          </div>
        )) : <div className="w-full py-12 text-center text-gray-400 italic">محصولی در این دسته‌بندی یافت نشد.</div>}
      </div>
    </div>
  );
};

export default NewArrivalsSection;
