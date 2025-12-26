
import React from 'react';

interface CategoryProps {
  icon: string;
  label: string;
  bgColor: string;
  iconColor: string;
  hoverBg: string;
}

const CategoryItem: React.FC<CategoryProps> = ({ icon, label, bgColor, iconColor, hoverBg }) => (
  <div className="flex flex-col items-center gap-4 md:gap-5 group cursor-pointer flex-shrink-0 w-32 md:w-44 p-2 md:p-4 rounded-2xl hover:bg-white hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 snap-center">
    <div className={`w-20 h-20 md:w-28 md:h-28 rounded-full ${bgColor} flex items-center justify-center ${hoverBg} transition-colors duration-300 shadow-sm`}>
      <span className={`material-icons-round ${iconColor} text-4xl md:text-5xl`}>{icon}</span>
    </div>
    <span className="text-sm md:text-base font-medium text-gray-700 group-hover:text-gray-900 transition-colors text-center">{label}</span>
  </div>
);

const Categories: React.FC = () => {
  const categories: CategoryProps[] = [
    { 
      icon: 'medication_liquid', 
      label: 'مکمل‌های دارویی', 
      bgColor: 'bg-[#e3f2fd]', 
      iconColor: 'text-blue-600', 
      hoverBg: 'group-hover:bg-blue-100' 
    },
    { 
      icon: 'sanitizer', 
      label: 'رژیمی و غذایی', 
      bgColor: 'bg-[#e0f2f1]', 
      iconColor: 'text-teal-600', 
      hoverBg: 'group-hover:bg-teal-100' 
    },
    { 
      icon: 'face_3', 
      label: 'پوست و مو', 
      bgColor: 'bg-[#f3e5f5]', 
      iconColor: 'text-purple-600', 
      hoverBg: 'group-hover:bg-purple-100' 
    },
    { 
      icon: 'child_care', 
      label: 'مادر و کودک', 
      bgColor: 'bg-[#fce4ec]', 
      iconColor: 'text-pink-600', 
      hoverBg: 'group-hover:bg-pink-100' 
    },
    { 
      icon: 'monitor_heart', 
      label: 'تجهیزات پزشکی', 
      bgColor: 'bg-[#fff8e1]', 
      iconColor: 'text-amber-600', 
      hoverBg: 'group-hover:bg-amber-100' 
    },
    { 
      icon: 'face_retouching_natural', 
      label: 'آرایشی', 
      bgColor: 'bg-[#fff1f2]', 
      iconColor: 'text-rose-600', 
      hoverBg: 'group-hover:bg-rose-100' 
    },
    { 
      icon: 'accessibility_new', 
      label: 'ارتوپدی', 
      bgColor: 'bg-[#f1f8e9]', 
      iconColor: 'text-lime-600', 
      hoverBg: 'group-hover:bg-lime-100' 
    },
    { 
      icon: 'clean_hands', 
      label: 'بهداشت شخصی', 
      bgColor: 'bg-[#e8eaf6]', 
      iconColor: 'text-indigo-600', 
      hoverBg: 'group-hover:bg-indigo-100' 
    },
    { 
      icon: 'calendar_month', 
      label: 'خرید اقساطی', 
      bgColor: 'bg-[#fbe9e7]', 
      iconColor: 'text-orange-600', 
      hoverBg: 'group-hover:bg-orange-100' 
    },
  ];

  return (
    <div className="relative">
      <div className="flex flex-row overflow-x-auto hide-scroll gap-4 md:gap-8 pb-4 -mx-4 px-4 snap-x snap-mandatory">
        {categories.map((cat, idx) => (
          <CategoryItem key={idx} {...cat} />
        ))}
      </div>
    </div>
  );
};

export default Categories;
