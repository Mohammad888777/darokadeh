
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-100 h-16 sticky top-0 z-40">
      <div className="container mx-auto px-4 h-full flex items-center justify-between">
        <button className="p-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" strokeLinecap="round" strokeLinejoin="round"></path>
          </svg>
        </button>
        
        <div className="flex items-center gap-2 absolute left-1/2 transform -translate-x-1/2">
          <div className="text-primary">
            <svg className="w-8 h-8 inline-block mb-1" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path clipRule="evenodd" d="M12.516 2.17a.75.75 0 0 0-1.032 0 11.209 11.209 0 0 1-7.877 3.08.75.75 0 0 0-.722.515A12.74 12.74 0 0 0 2.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 0 0 .374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.352-.272-2.636-.759-3.804a.75.75 0 0 0-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.26Zm-6.57 12.76a.75.75 0 0 0-1.06-1.06L6.5 12.25l-.53.53a.75.75 0 0 0 1.06 1.06l.53-.53.53.53Zm8.84-2.42a.75.75 0 0 1 .75-.75h.75a.75.75 0 0 1 0 1.5h-.75a.75.75 0 0 1-.75-.75Zm-2.25 0a.75.75 0 0 1 .75-.75h.75a.75.75 0 0 1 0 1.5h-.75a.75.75 0 0 1-.75-.75ZM9 12a.75.75 0 0 1 .75-.75h.75a.75.75 0 0 1 0 1.5h-.75A.75.75 0 0 1 9 12Zm2.25-3a.75.75 0 0 1 .75-.75h.75a.75.75 0 0 1 0 1.5h-.75a.75.75 0 0 1-.75-.75Zm-2.25 0a.75.75 0 0 1 .75-.75h.75a.75.75 0 0 1 0 1.5h-.75a.75.75 0 0 1-.75-.75Z" fillRule="evenodd"></path>
            </svg>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-800 dark:text-white">
            Darukade
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 rounded-full border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors relative">
            <span className="material-icons-round text-2xl">shopping_cart</span>
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-white"></span>
          </button>
          <button className="p-2 border border-gray-200 rounded-full text-gray-600 hover:bg-gray-50 transition-colors">
            <span className="material-icons-round text-2xl">person_outline</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
