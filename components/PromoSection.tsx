
import React, { useEffect, useState } from 'react';

interface PromoItem {
  id: number;
  image: string;
  gradient: string;
  title: string;
}

const PromoCard: React.FC<{ item: PromoItem; index: number }> = ({ item, index }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), index * 100);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <div 
      className={`relative w-full aspect-square md:aspect-[1.1/1] lg:aspect-[1.3/1] rounded-2xl md:rounded-[2.5rem] overflow-hidden transition-all duration-1000 transform ${
        isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
      } group cursor-pointer shadow-soft hover:shadow-2xl bg-white border border-gray-50`}
    >
      {/* Background Gradient Layer */}
      <div className={`absolute inset-0 transition-opacity duration-700 ${item.gradient}`}></div>

      {/* Abstract Shapes (Reflecting the HTML design) */}
      <div className="absolute -top-[20%] -right-[10%] w-[100%] h-[100%] bg-white/20 rounded-full blur-2xl group-hover:scale-110 group-hover:-translate-y-4 transition-transform duration-1000 ease-out"></div>
      <div className="absolute -bottom-[5%] -left-[10%] w-[70%] h-[70%] bg-white/10 rounded-full blur-xl group-hover:translate-x-4 transition-transform duration-1000 ease-out"></div>

      {/* Product Image Layer - Reduced padding (p-1 on mobile) to make image look larger */}
      <div className="absolute inset-0 flex items-center justify-center p-1 md:p-6 z-10">
        <img 
          alt={item.title} 
          className="w-[90%] h-[90%] md:w-full md:h-full object-contain transition-all duration-700 ease-out group-hover:scale-110 group-hover:rotate-1 drop-shadow-xl" 
          src={item.image} 
        />
      </div>

      {/* Minimal Glass Overlay on Hover */}
      <div className="absolute inset-0 bg-black/5 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-all duration-500 z-20 flex flex-col items-center justify-center">
        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
           <button className="bg-white/90 backdrop-blur-md text-gray-900 px-4 py-2 md:px-8 md:py-3 rounded-full font-black text-[10px] md:text-sm shadow-2xl flex items-center gap-2 hover:bg-primary hover:text-white transition-all">
             <span className="hidden xs:inline">مشاهده پیشنهاد</span>
             <span className="xs:hidden">مشاهده</span>
             <span className="material-icons-round text-xs md:text-lg">arrow_back</span>
           </button>
        </div>
      </div>

      {/* Floating Modern Badge */}
      <div className="absolute top-2 right-2 md:top-6 md:right-6 z-30">
        <div className="bg-white/70 backdrop-blur-md px-2 py-0.5 md:px-3 md:py-1 rounded-lg md:rounded-xl border border-white/40 shadow-sm flex items-center gap-1">
          <span className="flex h-1.5 w-1.5 md:h-2 md:w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 md:h-2 md:w-2 bg-red-500"></span>
          </span>
          <span className="text-[7px] md:text-[10px] font-black text-gray-800 uppercase tracking-tighter">ویژه</span>
        </div>
      </div>
    </div>
  );
};

const PromoSection: React.FC = () => {
  const promos: PromoItem[] = [
    {
      id: 1,
      title: "کاسنی",
      image: "https://t1.chatglm.cn/file/694d5a1db44e1ccbdd3a99df.png?expired_at=1767109042&sign=948b1ec2be45d77e1e11b387e1e331d8&ext=png",
      gradient: "bg-gradient-to-br from-[#f5f7fa] to-[#c3cfe2]"
    },
    {
      id: 2,
      title: "مرطوب کننده",
      image: "https://t1.chatglm.cn/file/694d5a1cb44e1ccbdd3a99dc.png?expired_at=1767109042&sign=8c028d88783a0569ee4410bd7bffa72a&ext=png",
      gradient: "bg-gradient-to-br from-[#ffecd2] to-[#fcb69f]"
    },
    {
      id: 3,
      title: "لیکولاژ",
      image: "https://t1.chatglm.cn/file/694d5a1c38448157fe667eec.png?expired_at=1767109042&sign=c34f22bf4feb011774652f15ce30a3f5&ext=png",
      gradient: "bg-gradient-to-br from-[#e0c3fc] to-[#8ec5fc]"
    },
    {
      id: 4,
      title: "مگا امگا",
      image: "https://t1.chatglm.cn/file/694d5a1db3c08f1ae75000f8.png?expired_at=1767109042&sign=1b3072bbb1a7f221dbb5a00186bb54e9&ext=png",
      gradient: "bg-gradient-to-br from-[#a8edea] to-[#fed6e3]"
    }
  ];

  return (
    <div className="grid grid-cols-2 gap-3 md:gap-6 lg:gap-8 px-1">
      {promos.map((item, idx) => (
        <PromoCard key={item.id} item={item} index={idx} />
      ))}
    </div>
  );
};

export default PromoSection;
