
import React from 'react';

const BrandItem: React.FC<{ name: string; icon: React.ReactNode; label: string }> = ({ name, icon, label }) => (
  <div className="flex flex-col items-center gap-2 opacity-70 hover:opacity-100 transition-opacity cursor-pointer flex-shrink-0">
    <div className="h-12 flex items-center justify-center min-w-[100px]">
      {icon}
    </div>
    <span className="text-xs text-gray-400 font-medium whitespace-nowrap">{label}</span>
  </div>
);

const BrandSection: React.FC = () => {
  const brands = [
    {
      id: 1,
      label: "نیچرز پلنتی",
      icon: <span className="text-xl font-serif font-black text-[#d35400] text-center leading-tight">Nature's<br/>Plenty</span>
    },
    {
      id: 2,
      label: "آردن اکسپرتیج",
      icon: (
        <div className="flex flex-col items-center justify-center">
          <span className="material-icons-round text-red-700 text-2xl leading-none">local_florist</span>
          <span className="text-[10px] uppercase font-serif tracking-widest text-red-900 font-bold leading-none">Ardene</span>
          <span className="text-[7px] uppercase tracking-wider text-gray-500 font-medium leading-none">Expert Age</span>
        </div>
      )
    },
    {
      id: 3,
      label: "یوروویتال",
      icon: (
        <div className="border-2 border-blue-900 px-1.5 py-0.5">
          <span className="text-xs font-black text-blue-900 block leading-[0.8]">Eu Rho</span>
          <span className="text-xs font-black text-blue-900 block leading-[0.8]">VITAL</span>
        </div>
      )
    },
    {
      id: 4,
      label: "سینا بیول",
      icon: <span className="font-sans font-bold italic text-xl tracking-tighter text-teal-600">CinaBiol</span>
    },
    {
      id: 5,
      label: "نوتراکس",
      icon: <span className="font-sans font-black text-xl italic tracking-tighter text-gray-800">Nutrax</span>
    },
    {
      id: 6,
      label: "درماکس",
      icon: <span className="font-sans font-bold text-xl tracking-tighter text-[#8B3A3A]">Dermax</span>
    }
  ];

  // We duplicate the brands to create an infinite loop effect
  const repeatedBrands = [...brands, ...brands];

  return (
    <section className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm overflow-hidden">
      <h2 className="text-xl font-bold mb-10 text-center text-gray-800">برندهای محبوب</h2>
      
      <div className="relative overflow-hidden w-full">
        {/* The marquee wrapper needs to be twice as wide as its content (achieved by duplicating content) */}
        <div className="marquee-wrapper animate-marquee-slow flex flex-row-reverse">
          <div className="marquee-content">
            {repeatedBrands.map((brand, idx) => (
              <BrandItem 
                key={`${brand.id}-${idx}`} 
                name={brand.label} 
                icon={brand.icon} 
                label={brand.label} 
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandSection;
