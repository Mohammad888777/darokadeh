
import React from 'react';

interface Product {
  id: number;
  title: string;
  brand: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  rating: number;
  image: string;
  bgColor: string;
  sideText?: string;
  category: string;
}

interface ProductGridProps {
  filter: string;
}

const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
  <div className="bg-white rounded-2xl border border-gray-100 p-4 relative flex flex-col group hover:shadow-xl transition-all duration-300 flex-shrink-0 w-64 md:w-72 snap-start">
    <div className={`aspect-square w-full ${product.bgColor} rounded-xl mb-6 flex items-center justify-center p-6 relative overflow-hidden`}>
      {product.sideText && (
        <div className="absolute left-0 top-0 bottom-0 w-6 bg-primary/10 flex flex-col items-center justify-center overflow-hidden">
          <span className="text-[9px] text-primary whitespace-nowrap -rotate-90 uppercase font-bold tracking-tighter">
            {product.sideText}
          </span>
        </div>
      )}
      <img 
        alt={product.title} 
        className="object-contain h-full w-full mix-blend-multiply drop-shadow-lg transform group-hover:scale-105 transition-transform duration-500" 
        src={product.image} 
      />
      <button className="absolute top-[45%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-accent-purple hover:bg-purple-700 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-floating z-10 transition-all hover:scale-110 active:scale-95">
        <span className="material-icons-round text-3xl">add</span>
      </button>
    </div>

    <div className="flex flex-col flex-grow text-center pt-2">
      <h3 className="font-bold text-gray-900 text-lg mb-0.5 truncate">{product.title}</h3>
      <p className="text-gray-400 text-sm mb-4">{product.brand}</p>
      
      <div className="mt-auto w-full flex justify-between items-end">
        <div className="flex flex-col items-start gap-1">
          {product.discount ? (
            <span className="bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md">
              {product.discount}%
            </span>
          ) : <div className="h-5" />}
          <div className="flex items-center text-amber-400 text-sm font-bold">
            <span className="material-icons-round text-lg ml-0.5">star</span>
            <span className="pt-0.5">{product.rating}</span>
          </div>
        </div>

        <div className="flex flex-col items-end">
          {product.oldPrice && (
            <span className="text-accent-red line-through text-xs font-medium">
              {product.oldPrice.toLocaleString()}
            </span>
          )}
          <div className="flex items-center gap-1 font-bold text-gray-800 text-lg">
            <span>{product.price.toLocaleString()}</span>
            <span className="text-[10px] font-normal text-gray-400">تومان</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const ProductGrid: React.FC<ProductGridProps> = ({ filter }) => {
  const products: Product[] = [
    {
      id: 1,
      title: "زینک پلاس",
      brand: "آردن اکسپرتیج",
      price: 145500,
      rating: 4.8,
      bgColor: "bg-[#e2f1dd]",
      category: "ضد ریزش",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDI0yiY07Yl6aLP76hrltdcqNrk9UNidQxNW6yVg8Zk8mHhvGI_nchLKSMPzgf1IbEG2Fy0lMjtxxyclLm635qNxX--fbV_crsCeZKnJV60bX2bkHkN12PyIP-L7YM0DnuZch1KuCaUillHoeHjJY69FsFYl4s3RiC5OydInhkRQyUM9mVdT8cv6C8WE5yYupv4rg_YdESNEjSVjhLevkfqswLqarndgTYipeoP4FymwcbyDAESdYbpYWfmY5X7-I4Zz7erbMXt4X2D"
    },
    {
      id: 2,
      title: "ویتامین ث جوشان",
      brand: "یوروویتال",
      price: 68000,
      oldPrice: 85000,
      discount: 20,
      rating: 4.2,
      bgColor: "bg-[#fff2e0]",
      category: "همه",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGL6dz0xZbzv1Gf2E2vq7nSBP_exVK7zLskwnz-KpvAOrG_ZfB1FFKU5Q_8j0AHaWelMRSUo6q5FyuAKuDHYCQXOOVR0VIBLQAtbOBuHi7hSRkK1wjmaGwQzfsfIKvmVENdOJHy_q8W2xJ8Qp5Fdpkb1e3yUU1PkFCmVjhLT8CL1CRjsigiliVVUjW2QIJykHtPn33giHbXlBr5gFwkaK0R2BHDOfuTIp8SdWhIwnwZuER798wzSb1shvd0RqNmRd7Mmw4Gh_L2DSa"
    },
    {
      id: 3,
      title: "اسپیرولینا آر ان جی",
      brand: "ریحان نقش جهان",
      price: 328900,
      rating: 3.6,
      bgColor: "bg-[#0b1f1a]",
      category: "جلبک ها",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAIl3ZpB6nh6fq4c2LaRapFmNWacyZh3F4SgI8PUaiV9SajGVPNrUE0COirfaApqD72spA5fBnslNqqPkPOJKQ3lJTg5AQr2mNIeoPEAv6LEeAzuE_o_SwajO7MhH5LYUpwN6PmH5U07xHQVJJGhK3dQ9Yza52XkSe_9PqMkI9TBKA5S-uGsycks4Zd_Ro3oLlIhklO7YnBEeEiKSsev6FbO731OCVnVPAC6zfQU4m0QLLvkkC_ALZon9tJ3FxoolLppFp21vsEUVhz"
    },
    {
      id: 4,
      title: "اسپیرولینا",
      brand: "ماستر فوده",
      price: 253300,
      oldPrice: 298000,
      discount: 15,
      rating: 3.9,
      bgColor: "bg-[#f2f8ee]",
      sideText: "Essential Nutrition",
      category: "جلبک ها",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCP2tlRRc1rdLKKgAjsEmDX51wPgGL8kdv23H4Iql15N63-vKXRiRV6tU8OOsT-NBx_yUqq24kYF7s2KsEs3tWwQOdSXlAXdU8Sc1yjxpFDvm0lzECwIp_9faem9swrOGdc0bD2n2XeiQyjju-ZqZbJH3prvWPTsWrwG1fBqPSJ0qloIhgII_E43LN1zu9m7CSv-H2SkOxyI2tvVBGO-1yYFuiYhuSb9YGuqc6zCRT45_I_rS9-QblmcwF3uQSNE1rXi80SK31eT1mc"
    }
  ];

  const filteredProducts = filter === "همه" 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <div className="flex flex-row overflow-x-auto hide-scroll gap-6 pb-6 -mx-4 px-4 snap-x snap-mandatory">
      {filteredProducts.length > 0 ? (
        filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))
      ) : (
        <div className="w-full py-12 text-center text-gray-400 italic">محصولی در این دسته‌بندی یافت نشد.</div>
      )}
    </div>
  );
};

export default ProductGrid;
