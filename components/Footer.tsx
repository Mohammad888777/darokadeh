
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-green-50/50 border-t border-gray-100 pt-12 pb-20 md:pb-12">
      <div className="container mx-auto px-4">
        {/* 1. Location Section */}
        <div className="flex flex-col items-center justify-center gap-3 text-center mb-10">
          <span className="material-icons-round text-primary text-4xl">location_on</span>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed font-medium max-w-2xl">
            تهران - خیابان جمالزاده شمالی - بالاتر از خیابان فرصت - نبش کوچه یزدان شناس - پلاک ۲۵۱ - داروخانه مرکزی جمالزاده
          </p>
        </div>

        {/* 2. Trust Badges Section */}
        <div className="flex justify-center items-center gap-6 mb-16 flex-wrap">
          {/* Badge 1 */}
          <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-full border border-green-100 flex items-center justify-center p-2 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex flex-col items-center justify-center">
              <span className="material-icons-round text-gray-300 text-3xl">image</span>
              <span className="text-[8px] md:text-[10px] text-gray-400 mt-1">Samande</span>
            </div>
          </div>
          
          {/* Central Badge (Security/Enamad) */}
          <div className="w-24 h-24 md:w-32 md:h-32 bg-white rounded-full border border-green-200 flex items-center justify-center p-2 shadow-md relative -mt-6 hover:scale-105 transition-transform cursor-pointer">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-50 rounded-xl flex items-center justify-center transform rotate-45 overflow-hidden border border-blue-100">
              <span className="material-icons-round text-blue-500 text-3xl md:text-4xl transform -rotate-45">security</span>
            </div>
          </div>

          {/* Badge 3 */}
          <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-full border border-green-100 flex items-center justify-center shadow-sm p-4 hover:shadow-md transition-shadow cursor-pointer">
             <div className="relative w-full h-full">
                <div className="w-full h-full border-4 border-red-400/30 rounded-full absolute inset-0"></div>
                <div className="w-full h-full border-4 border-primary rounded-full absolute inset-0 border-l-transparent border-t-transparent transform rotate-45"></div>
                <span className="material-icons-round text-primary absolute inset-0 flex items-center justify-center text-xl">verified_user</span>
             </div>
          </div>
          
          {/* Badge 4 */}
          <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-full border border-green-100 flex items-center justify-center shadow-sm p-4 hover:shadow-md transition-shadow cursor-pointer">
            <span className="material-icons-round text-gray-200 text-3xl">broken_image</span>
          </div>
        </div>

        {/* 3. Navigation Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 md:gap-4 text-center sm:text-right mb-16">
          {/* Column 1 */}
          <div className="flex flex-col space-y-4">
            <h3 className="font-black text-gray-800 text-lg border-b-2 border-primary inline-block pb-2 mb-2 self-center sm:self-start">همراه با داروکده</h3>
            <nav className="flex flex-col space-y-3">
              <a className="text-gray-500 hover:text-primary transition-colors text-sm" href="#">درباره ما</a>
              <a className="text-gray-500 hover:text-primary transition-colors text-sm" href="#">تماس با ما</a>
              <a className="text-gray-500 hover:text-primary transition-colors text-sm" href="#">قوانین و مقررات</a>
              <a className="text-gray-500 hover:text-primary transition-colors text-sm" href="#">پرسشهای متداول</a>
              <a className="text-gray-500 hover:text-primary transition-colors text-sm" href="#">داروخانه مرکزی جمالزاده</a>
              <a className="text-gray-500 hover:text-primary transition-colors text-sm" href="#">مجوز و تقدیر نامه ها</a>
              <a className="text-gray-500 hover:text-primary transition-colors text-sm" href="#">حریم خصوصی</a>
            </nav>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col space-y-4">
            <h3 className="font-black text-gray-800 text-lg border-b-2 border-primary inline-block pb-2 mb-2 self-center sm:self-start">خدمات مشتریان</h3>
            <nav className="flex flex-col space-y-3">
              <a className="text-gray-500 hover:text-primary transition-colors text-sm" href="#">کاربران</a> 
              <a className="text-gray-500 hover:text-primary transition-colors text-sm" href="#">پروفایل کاربری</a>
              <a className="text-gray-500 hover:text-primary transition-colors text-sm" href="#">ثبت نام</a>
              <a className="text-gray-500 hover:text-primary transition-colors text-sm" href="#">ورود کاربران</a>
              <a className="text-gray-500 hover:text-primary transition-colors text-sm" href="#">فراموشی کلمه عبور</a>
            </nav>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col space-y-4">
            <h3 className="font-black text-gray-800 text-lg border-b-2 border-primary inline-block pb-2 mb-2 self-center sm:self-start">راهنمای خرید</h3>
            <nav className="flex flex-col space-y-3">
              <a className="text-gray-500 hover:text-primary transition-colors text-sm" href="#">جستجوی محصول</a>
              <a className="text-gray-500 hover:text-primary transition-colors text-sm" href="#">مشاوره خرید</a>
              <a className="text-gray-500 hover:text-primary transition-colors text-sm" href="#">ثبت سفارش</a>
              <a className="text-gray-500 hover:text-primary transition-colors text-sm" href="#">ارسال سفارش</a>
              <a className="text-gray-500 hover:text-primary transition-colors text-sm" href="#">پیگیری سفارش</a>
            </nav>
          </div>
        </div>

        {/* 4. Social Media Section */}
        <div className="text-center pt-10 border-t border-gray-200">
          <h4 className="font-bold text-gray-700 mb-8">داروکده را در شبکه‌های اجتماعی دنبال کنید</h4>
          <div className="flex justify-center gap-8">
            <a className="group" href="#">
              <div className="w-14 h-14 border-2 border-primary rounded-full flex items-center justify-center bg-white group-hover:bg-primary transition-all duration-300">
                <span className="material-icons-round text-primary group-hover:text-white text-3xl">apps</span>
              </div>
            </a>
            <a className="group" href="#">
              <div className="w-14 h-14 border-2 border-primary rounded-full flex items-center justify-center bg-white group-hover:bg-primary transition-all duration-300">
                <svg className="w-7 h-7 text-primary group-hover:text-white transition-colors" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <rect height="20" rx="5" ry="5" width="20" x="2" y="2"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                </svg>
              </div>
            </a>
          </div>
        </div>

        {/* 5. Copyright */}
        <div className="mt-16 text-center text-gray-400 text-xs">
          © ۱۴۰۲ داروخانه آنلاین داروکده. تمامی حقوق محفوظ است.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
