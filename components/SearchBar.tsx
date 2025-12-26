
import React from 'react';

const SearchBar: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto relative">
      <input 
        className="w-full h-12 pr-4 pl-12 rounded-full border border-gray-100 bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all shadow-sm text-sm" 
        placeholder="عبارت مورد نظرتان را جهت جستجو وارد نمایید" 
        type="text"
      />
      <span className="material-icons-round absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-2xl">search</span>
    </div>
  );
};

export default SearchBar;
