
import React from 'react';

interface GroupItem {
  id: number;
  title: string;
  image: string;
  bgColor: string;
  badge?: string;
  badgeColor?: string;
  subBadge?: string;
}

const LatestProductGroups: React.FC = () => {
  const groups: GroupItem[] = [
    {
      id: 1,
      title: "شیتاکه گرین وی پی ای ۳۰ عددی",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA3B5jdxJG86sbCKVugxkLypEOMKcLolNo_VfBNDzc_4kqoCLgbJa-YF15nDdcULAwjWWIAYXYA1bDHaGItVznsp57p9QBR_nABYEwqxKoJM9R2BncAsqTqG1sUilIOCk2puK7EdtJCUv4TyqkH9Ky9VVWjBjHQHU9HLyHqOqo-Kf5rQ8o6XCO4sUGerNI2aoqPOAWoc6ijioQYrD3cOxxzZcS6lK9i-JZd3SsM6K1JBYYY5fWBw7x8iPh6HtIZ8VLzuSWn3MmiDxDk",
      bgColor: "bg-green-50/50",
      badge: "New",
      badgeColor: "bg-red-500"
    },
    {
      id: 2,
      title: "شیتاکه",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBKDJrsh3qs83uhi8fQkJxA3xv4u4B4UjIFwvUW-6xb4XkpYGuOAioyRVeLocZZqTNAlSgKWN5Px9vHA8G2_yvkgvIRSmSlLZVvKK9UxA2awoLTn9APik-63ztQ6vwwXN1Zo-DaLMpKZz3O91HFj-N9ldNC9oi9_gk1VHRfQxEhQFyNsHIkuemND9ayUTBtRzJRR9K_OL3tU8wcjS_ObMO6n0t4T6VZtgNelw1wWQiNVAbvXrdwtfVG1YDaciXUS-8zYN7CMPOpQ6_b",
      bgColor: "bg-green-50/50"
    },
    {
      id: 3,
      title: "پاورفیت",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBAqhMMuCfuX3h6axWtHA8wNgLP9g0JV6b9Q3aHII0xVh72oECwXOys4OyfEJ9MkIhegB9kCo_U9ulNw6lRXyYn-01H8XkQRSD3u8Et1yzd4URcjsrUbVfWInvlMCoUeNzKfY4ESYf3KD8RmfR-Jy9hVv382k9hww3pOJU_Z8gxNewozOvAL_DkK5Vt99buPJKXAsmqaOtHknTYfm7hMBQwNO3LUD66elSic9JMsuml_me1kBc4m5opsuJz_jnln4CPYR9W05lcUAfq",
      bgColor: "bg-orange-50/50",
      subBadge: "Immune"
    },
    {
      id: 4,
      title: "دایونیکس امونیکس",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtXY7pdgr8Grrlqzv-MvdUMQ4LLTwAoPgRxRzPkpONBvq0V46SOtkYW9KtsB0JcLCPZ5pTdDAJzNO_Cto3Ar-9DhT53QtTHJO70CeNzjRdDLq4wT-dWjKCFWfSHRkcD5_eaFQMGLF2APEhOxZaVF7EIAY11G36CcV2gvJKNtqRI9n13rvwKEa0O1fiB7uw5G7GTaj-yhrt8xkYyTx4DzcaV3syClmZJiN6EDkZqPwxYRhpD7fDbmTuB2onQy_mG_fL2XtoSLtwISPv",
      bgColor: "bg-red-50/50"
    },
    {
      id: 5,
      title: "امگا ۳ پلاس",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2pOfcEZ7Cn3F762lteKoiXoecS0ywTENmQ8UpkxA0YKVih0z-FUP2DBSnajHWZD3BPsNLeDplhHs5Ol5LuSH730uh6vY46bAIOZKA9xFI6O8WEvHCuc5ItnNnD5MpRCGWlXrFF_l-skJaWm-5_OXjBCUQkeFNHkg4rs-V566AGTUThb9xY5M2b_kI538d4WdYEllIPJapqnEOpdgGRAVSfenYBP5uPgc19sQC7v6G7-P3xVO5Jp37AOk5ILLR46Sdnw18RY1eVNcU",
      bgColor: "bg-blue-50/50"
    },
    {
      id: 6,
      title: "هگزایم ۵۰۰ میلی گرم",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCXWDFULzPMHUFfJI_cIIW2tuWrHwG1KBBx6VSfb87NkG2omlGjxTEHBEo3jmszoSqoAvyRFqlyu_dgdO2limlIBuvLcODZOlGUYOFjvSYLbO2uIt-ccqMSTLbekB4gkDJo9s-MOOP0Kw2oHAaarL6JPhvwxTCir0OfoG8Ozm7gArEmwrRAsERZoxu_Fk2fK-XJBrb6hzmv0JO72W9GH3is5jLJOg30h9lW1O3r4VqX-ZDP0K0QYCS3OsazdTvtjRg-vHvlk5Z5gwsg",
      bgColor: "bg-purple-50/50"
    },
    {
      id: 7,
      title: "نواکسا",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCe7gNKTtVyhILyeaYKG39fIa14_s720mzdMmRnqcvcsiPibON8As-fql7Tpp5SbxffwxqEFfilmwbLAnpi6Qga0_i2ftHVC7QbhldSTbZiCo0fiVwE09-2kHvGRhxGW4ys5aQyy6Ohifw59Tt9SrFzwXVuCnQazwIciJqi3pCR4RhHGL6-01MTGnAwcwmSrD2MbFkLx0cYxcIzoBGEKzACnz1O9t-9bSnVLoVXYLUsVosVdocD0MeU9gFqbzUgpMfQ3RPdVHdu-6aN",
      bgColor: "bg-yellow-50/50"
    },
    {
      id: 8,
      title: "لیکوپ",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAF_e4M9hfrBf69ouLDqWcz01fLCPGkUecJROJvbJHUgACnyHOLCKW1S5PCM54rWhgBnjnaK60zfiBFZDLVkNWfn0xftvf9CDzwFrKMVj5FvfLHZ6lV8sH6V1nQ9nbo8T4qk-hd239Uyh9H6gBkQt7lNbPJMBx4acAz6n1wB2XCm_Cng5vRrYbJoQe-bVD728iCyqBjp6J2GHvr8TmiDfx_ubQdPzsIH14ZvFoZ82edJUwsPes57srVxk710zHlekv8mvf0dmZgQqub",
      bgColor: "bg-indigo-50/50",
      badge: "%20",
      badgeColor: "bg-primary"
    }
  ];

  return (
    <div className="bg-white rounded-3xl shadow-soft p-6 md:p-8">
      <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
        <h2 className="text-xl md:text-2xl font-bold text-primary">
          جدید ترین گروه محصولات
        </h2>
        <a className="text-primary hover:text-primary-dark font-medium text-sm flex items-center gap-1 transition-colors" href="#">
          مشاهده همه
          <span className="material-icons-round text-lg">chevron_left</span>
        </a>
      </div>
      <div className="flex flex-row overflow-x-auto hide-scroll gap-x-6 pb-4 -mx-2 px-2 snap-x snap-mandatory">
        {groups.map((group) => (
          <div key={group.id} className="flex flex-col items-center group cursor-pointer flex-shrink-0 w-36 md:w-48 snap-center">
            <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full border-2 border-primary/20 p-1 mb-4 bg-white transition-all duration-300 group-hover:scale-105 group-hover:border-primary shadow-sm">
              <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center relative">
                <div className={`absolute inset-0 ${group.bgColor} rounded-full`}></div>
                <img alt={group.title} className="relative z-10 w-20 h-auto object-contain drop-shadow-md" src={group.image} />
                
                {group.badge && (
                  <div className={`absolute top-4 right-4 ${group.badgeColor} text-white text-[10px] px-1.5 py-0.5 rounded-full z-20 font-bold`}>
                    {group.badge}
                  </div>
                )}
                
                {group.subBadge && (
                  <div className="absolute bottom-4 left-0 right-0 text-center z-20">
                    <span className="bg-orange-100 text-orange-800 text-[10px] px-2 py-0.5 rounded-full font-bold">
                      {group.subBadge}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <h3 className="text-center font-medium text-gray-700 text-sm md:text-base group-hover:text-primary transition-colors line-clamp-2 px-2">
              {group.title}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LatestProductGroups;
