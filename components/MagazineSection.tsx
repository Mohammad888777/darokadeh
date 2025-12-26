
import React from 'react';

interface ArticleProps {
  title: string;
  image: string;
  views: string;
  authorName: string;
  authorTitle: string;
  authorImage: string;
  excerpt: string;
  badge?: string;
}

const ArticleCard: React.FC<ArticleProps> = ({ title, image, views, authorName, authorTitle, authorImage, excerpt, badge }) => (
  <article className="bg-white rounded-2xl shadow-soft overflow-hidden flex flex-col h-full border border-gray-100 hover:shadow-lg transition-all duration-300 flex-shrink-0 w-[300px] md:w-[350px] snap-start group">
    <div className="relative h-48 bg-gray-50 flex items-center justify-center p-4">
      {badge && (
        <div className="absolute top-3 right-3 bg-orange-100 text-orange-600 text-[10px] font-bold px-2 py-1 rounded-md z-10">
          {badge}
        </div>
      )}
      <img alt={title} className="object-contain h-full w-full rounded-lg mix-blend-multiply transition-transform duration-500 group-hover:scale-105" src={image} />
    </div>
    <div className="p-5 flex flex-col flex-grow">
      <h3 className="font-bold text-lg mb-3 text-gray-800 line-clamp-2 min-h-[3.5rem] group-hover:text-primary transition-colors">
        {title}
      </h3>
      <div className="flex items-center space-x-4 space-x-reverse text-gray-400 text-xs mb-4">
        <div className="flex items-center gap-1">
          <span className="material-icons-round text-sm">visibility</span>
          <span>{views}</span>
        </div>
        <div className="flex items-center cursor-pointer hover:text-red-400 transition-colors">
          <span className="material-icons-round text-sm">favorite_border</span>
        </div>
        <div className="flex items-center cursor-pointer hover:text-blue-400 transition-colors">
          <span className="material-icons-round text-sm">share</span>
        </div>
      </div>
      
      <div className="flex items-center mb-4 mt-auto">
        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm ml-3 flex-shrink-0">
          <img alt={authorName} className="w-full h-full object-cover" src={authorImage} />
        </div>
        <div className="overflow-hidden">
          <p className="font-bold text-sm text-gray-900 truncate">{authorName}</p>
          <p className="text-[10px] text-primary truncate">{authorTitle}</p>
        </div>
      </div>
      
      <p className="text-gray-500 text-xs leading-relaxed line-clamp-2 border-t border-gray-100 pt-3">
        {excerpt}
      </p>
    </div>
  </article>
);

const MagazineSection: React.FC = () => {
  const articles: ArticleProps[] = [
    {
      title: "تفاوت مولتی ویتامین آقایان و خانم ها...",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCXSh6vd1AI38eJzPnq30IZcJQtEATsGC4Xnpm_s6Av1D8bTp2rzdZKTDyOefwMkytjFJFBgpCNPt7t0oQcdXXYp6KatYwilPGDLnFO5l2e7Ug93Adkn_549gVYqfiz5_PG0Wt0KvKRB1i8Hnt2PcyJpyZwRWxe7FRfY6wgz8auNJEpMtMG24JW9wEC1Mv_oI_CdQQJoACyRlwTgEm_a4Iy0OvvhGr8GFcxqkbUzAAVkgYOEWFGJzjNl00eMuc2oE-snEtYXlO7F1OK",
      views: "۱,۲۰۴",
      authorName: "امین میررفیعی",
      authorTitle: "کارشناس ارشد تغذیه از دانشگاه...",
      authorImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuACWOpMes59Pyjft84eApQ5hh-cl96mv6TuR87iA2x-fCvhaPL1tw-D9HfuLXEBPMCBrxLSIEPvVL9z2z45oBdlc3tGSyAA4HFnqciXiC71sluF9Izimgfrnr4yHpGctTf4bs0tBEsGFlj5iyRaYboO2esdK6hKHQ8Y91HRb6mTI1Sim7GDXC386bKjh20HPayDMMcfe6a0_RFZmxtGRfvLjIqqZNtvxBJHMlDzCOt7cGNDiijjx2TsMrVDxWY3Fh_gifkmGMF8-RbI",
      excerpt: "مولتی آقایان برای مردان در مجله داروکده منطبق با نیازهای فیزیولوژیک طراحی شده است..."
    },
    {
      title: "درمان بیش‌فعالی در طب سنتی",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAv6-gaI75sIyR5RaeXMgQnRpiXPRTZtSBnxc_W9IydSBPQV6VQouiCmfDtqoo8afSSOaQnPEne6z0T452EhQcZxmM-uMTXgcqNyp4Ebz5cYQNNXk3fSFn7YRZgmjOp5txVe3DewL4KzxLqiQa_5SOgqZNzoe0bl4Ul_eOElu3i1EYNYlpFDqtCQ84ELgrERAATjbdJRNS1FjKQ4Ga3n4Z_tCmNj-3O7djZNSlrLCKLlE-6neoU4C84ynATYAO-ZZONYDIqW3nF5w40",
      views: "۷۲۳",
      authorName: "دکتر نیوشا...",
      authorTitle: "داروساز و دکترای تخصصی (PhD)...",
      authorImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJiysJ3JNo8LHFOtGrr36EMmIK4_MytYTCVHVkQJWl4hD6RuPgCRA6Et84Aq5a7QcPWZ8UcIXpbYXju6fktD9SfCtzetrBa5OqKfIdAusGAH0wzSSoRCAOBcXmJPeVo-FpkoEKTRQ3DptzBarjopE3RCJXTDtUMZMbmYNH-srvOWflhs7SQsrxj6L_blB7fLgH9M60X6lFRwB2VtDvF1Jhnio791Q_AGguneG1RW8RFiWwI5X0mCsnP8QaaAnoUj11U1mPrAkdRiC6",
      excerpt: "در این مقاله به بررسی بیش‌فعالی به عنوان یکی از رایج‌ترین اختلالات در کودکان...",
      badge: "درمان بیش‌فعالی در طب سنتی"
    },
    {
      title: "راهنمای جامع روتین پوستی روزانه",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAHShWAwN2v1cu8WjyaczIsuN5ChEA1C7mf0JJmwtXIIc_-KLSFJxJQizzMoRyL9qc-veFyvzDAM5JaRBSpxQZqDaEQGUCy5g2_Yp-Ei8hqqiLSMh-hHlEKAdBQdhebOPJ6IfQDzZzyFFxKLRIlCDIss6HW9j_1x_420-DrfVl8tVua2g6PV37eFUJOzYEUW816q5Ip4I_54SwwmMxhxXNZ0X-nvOsvNWhBJ7Zeng5DrCwazPrUiHsPalaVs2ezsed3qBruJSEQFxnl",
      views: "۲,۵۴۰",
      authorName: "دکتر سارا احمدی",
      authorTitle: "دکترای داروسازی و متخصص پوست",
      authorImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuCZh6YjhCn9ltIyOw5SqYOpPxmqggYz04o4h7ecbrKcCbkgrHGRcgDh6DCeoBuZLfrGtM9qpFo5ITQT969AHkITH0ODM2DDPZR-sheVzU3WT-vgWopfV4dsJczx_z2NONxUUU3f8FoO4mPj38mVKiKUiH-GGcRjmEW4achGj4yT6PVQEk4rjPUdjDH_smsj_Oy86Pg5H_qg8eZKmBseOR0lbEJGXXDc_utzk-hjy_nj3222XT8ZP9V0tDQltOgi3pfh6fKnaHqqQSkM",
      excerpt: "داشتن یک روتین پوستی منظم اولین قدم برای حفظ شادابی و سلامت پوست است...",
      badge: "مراقبت پوست"
    },
    {
      title: "تاثیر امگا ۳ بر سلامت قلب و عروق",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmS5ax-q7bYg9DDY3VclBvB6wzD_aHpdHKNwpdskmn9GQByPCwU0_XBqaYQ5M7xZT3oAfa44vS6Bhu0y0vcUntdm0C7r0590GTlF3AR58Sa2bFjD6kis1u2SVCAHXKbCbH_tFH_pDoYKXBH4KAJWOM3tlXWPSDV5SYhDbrdFVSwzkEE8YwRPB7Udf6naaDbfzVK0ZNK-9Arq55kHRDL2XWMNtowSGiLzEC-TbfnTjNsk5u5zwGmKjsMo8FPM9AprwxEyyavBmbkfwG",
      views: "۳,۱۲۰",
      authorName: "دکتر محمدی",
      authorTitle: "متخصص قلب و عروق",
      authorImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuACWOpMes59Pyjft84eApQ5hh-cl96mv6TuR87iA2x-fCvhaPL1tw-D9HfuLXEBPMCBrxLSIEPvVL9z2z45oBdlc3tGSyAA4HFnqciXiC71sluF9Izimgfrnr4yHpGctTf4bs0tBEsGFlj5iyRaYboO2esdK6hKHQ8Y91HRb6mTI1Sim7GDXC386bKjh20HPayDMMcfe6a0_RFZmxtGRfvLjIqqZNtvxBJHMlDzCOt7cGNDiijjx2TsMrVDxWY3Fh_gifkmGMF8-RbI",
      excerpt: "اسیدهای چرب امگا ۳ نقش حیاتی در کاهش التهاب و تنظیم فشار خون ایفا می‌کنند...",
      badge: "سلامت قلب"
    },
    {
      title: "کمبود ویتامین D و راه های جبران آن",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5fqt7FREvEdHH5DB566GxTBUUGWUZpQnpyD2JdwgKHNEyc0OoAgfLNS1aSdFs_h4gXMcuF_yFCUMKfPr2J48eJjWLQXg7xycfwNKRt9i0lC0H7DwJCRs16wNjgaTtpqoYEnLCbyL_073oufIqbj0tGZUNQRRFOwckDVD3zH0sUExOrS2_bbHAMf645jW02n30BEzoO05r7mg4i81E6CjL3kFLg2hgsWnNKEdqPOYBzMMveVG-pKI9KlM3vnas4YZ-bTOZzJzdIQbt",
      views: "۱,۸۹۰",
      authorName: "دکتر مریم رضایی",
      authorTitle: "مشاور تخصصی تغذیه",
      authorImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJiysJ3JNo8LHFOtGrr36EMmIK4_MytYTCVHVkQJWl4hD6RuPgCRA6Et84Aq5a7QcPWZ8UcIXpbYXju6fktD9SfCtzetrBa5OqKfIdAusGAH0wzSSoRCAOBcXmJPeVo-FpkoEKTRQ3DptzBarjopE3RCJXTDtUMZMbmYNH-srvOWflhs7SQsrxj6L_blB7fLgH9M60X6lFRwB2VtDvF1Jhnio791Q_AGguneG1RW8RFiWwI5X0mCsnP8QaaAnoUj11U1mPrAkdRiC6",
      excerpt: "ویتامین دی نه تنها برای استخوان‌ها بلکه برای تقویت سیستم ایمنی ضروری است...",
      badge: "ویتامین‌ها"
    }
  ];

  return (
    <div className="bg-[#e8f5e9] -mx-4 px-4 py-12 rounded-t-[3rem] shadow-inner">
      <div className="container mx-auto">
        <div className="flex justify-between items-center mb-8 border-b border-primary/20 pb-4">
          <div className="flex flex-col">
            <h2 className="text-primary font-black text-xl md:text-2xl mb-1">خواندنی ها</h2>
            <p className="text-gray-600 text-xs md:text-sm">بیشتر در مجله داروکده بخوانید</p>
          </div>
          <button className="text-primary-dark font-bold text-sm bg-white/50 px-4 py-2 rounded-full border border-primary/10 hover:bg-white transition-colors">
            مشاهده همه مطالب
          </button>
        </div>

        <div className="flex flex-row overflow-x-auto hide-scroll gap-6 pb-4 -mx-2 px-2 snap-x snap-mandatory">
          {articles.map((article, idx) => (
            <ArticleCard key={idx} {...article} />
          ))}
          {/* Decorative Skeleton Card for scroll-overflow visual cue */}
          <div className="bg-white/40 rounded-2xl border border-gray-100 p-5 flex flex-col flex-shrink-0 w-[300px] md:w-[350px] opacity-30">
             <div className="h-40 bg-gray-200/50 rounded-xl mb-4"></div>
             <div className="h-6 bg-gray-200/50 rounded-md w-3/4 mb-4"></div>
             <div className="h-4 bg-gray-200/50 rounded-md w-1/2 mb-auto"></div>
             <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-200/20">
                <div className="w-10 h-10 rounded-full bg-gray-200/50"></div>
                <div className="flex flex-col gap-1">
                   <div className="h-3 bg-gray-200/50 rounded-md w-20"></div>
                   <div className="h-2 bg-gray-200/50 rounded-md w-24"></div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MagazineSection;
