
import React from 'react';

const BannerGrid: React.FC = () => {
  const banners = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBHinMXXw0rVllDUhrHXs_kSbT1GFEXYlORJKNWuzIEXayZN0UWvOs7GwiC42Mni_8QGNRAbWODFB7MiJUXLkPakmaTUprbFCzf6VEWA7JpBmIT_XfRUan-8Uhss4diXVjxIz2eFYCdh3PO2Tb49b2Bl3BYTnZNMHbky8kypnWavmHfDM0VtisqBWxVWwvXHfx-ey9Vdk9Mo-KnjDRBnrIB18ATu8MiGz1udRk6DK7JanMuOTKHECSc3nZK05S4zuqFeCL1Of3eYkLK",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuC8a4IqctXB0BGJj-FdkjQMdaSyTqwbJSgQiP3aemashLSf3CXJFfWCwlkY8mjR7kQMDT0Cyr348a5fASh1UiGA2GwuXHUElAuD1ZyDxn9M4rAdD-mX1Wy8D4c2RAN1YudPP0gWhvZB2hH5M9B8laoETRr032aK_jRm9bnhB51NKTjrix-YXSpGRuJzQMTm4rNTAuVshDoWoS9SQ5gHNSEhABMSZVnSFgtELkc8hqjphe1CkeAhoob2O4gYRu7WCUK4sIXM5MSsK54I",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBsWuBvf3hgk9E4F0do_2hqvD8EuYUYT50bzKKb3S6CkV2SNHGXhBjgka-qjbyapXlyXlvSJpiSDnzYUIIvvm9Sbm1tXQ7yV1csYuJSRNMFA9MdoiQaihVN12qi6rxTytYx7MPrEVk3__SSM_VGowB-Dsvo0pwIPEKfmVdvluGWzIhzinM4_Tizs4ZyDAeGR9DgNdcNzt6LIqRwoUVtsE9MDTsL-9mAEguYe59Nw-c5ARgGbY-Qo-OPVnatuvWE6eS1QlwkYHxgC2Fh",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCmS5ax-q7bYg9DDY3VclBvB6wzD_aHpdHKNwpdskmn9GQByPCwU0_XBqaYQ5M7xZT3oAfa44vS6Bhu0y0vcUntdm0C7r0590GTlF3AR58Sa2bFjD6kis1u2SVCAHXKbCbH_tFH_pDoYKXBH4KAJWOM3tlXWPSDV5SYhDbrdFVSwzkEE8YwRPB7Udf6naaDbfzVK0ZNK-9Arq55kHRDL2XWMNtowSGiLzEC-TbfnTjNsk5u5zwGmKjsMo8FPM9AprwxEyyavBmbkfwG"
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
      {banners.map((url, index) => (
        <div 
          key={index} 
          className="relative w-full aspect-[16/10] md:aspect-[16/9] rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 group bg-white"
        >
          <img 
            src={url} 
            alt={`Banner ${index + 1}`} 
            className="w-full h-full object-contain md:object-fill transform group-hover:scale-[1.02] transition-transform duration-500"
          />
          {/* Subtle overlay for hover effect */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors pointer-events-none"></div>
          
          {/* Action button visible on hover */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
             <button className="bg-white/90 backdrop-blur-sm text-gray-900 px-6 py-2 rounded-full font-bold text-sm shadow-lg">
               مشاهده جزئیات
             </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BannerGrid;
