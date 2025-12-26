
import React from 'react';

interface CategoryFilterProps {
  activeTag: string;
  onSelect: (tag: string) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ activeTag, onSelect }) => {
  const tags = [
    "همه",
    "جلبک ها",
    "ضد ریزش",
    "جوش و آکنه",
    "آبرسان پوست خشک",
    "مکمل ورزشی",
  ];

  return (
    <div className="overflow-x-auto no-scrollbar py-2">
      <div className="flex gap-3 min-w-max">
        {tags.map((tag, idx) => (
          <button 
            key={idx}
            onClick={() => onSelect(tag)}
            className={`px-6 py-2 rounded-full border text-sm font-bold transition-all duration-300 ${
              activeTag === tag 
              ? "border-primary bg-primary text-white shadow-md transform scale-105" 
              : "border-gray-200 bg-white text-gray-600 hover:border-primary/50 hover:bg-gray-50"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
