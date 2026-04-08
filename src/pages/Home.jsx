import React, { useEffect, useState } from 'react';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(1);

  const slides = [
    '/assets/images/Reddyy-banner.gif',
    '/assets/images/Reddyy-banner1.gif',
    '/assets/images/Reddyy-banner2.gif'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div id="home" className="pb-2 pt-1.5 flex flex-col items-start justify-start gap-y-4 font-sans">
      {/* Hero Section */}
      <div className="w-full overflow-hidden">
        <div className="relative w-full rounded-md shadow-lg" style={{ aspectRatio: '2 / 1', overflow: 'hidden' }}>
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-20' : 'opacity-0 z-10'}`}
            >
              <img src={slide} alt={`Banner ${index}`} className="w-full h-full object-cover rounded-md" />
            </div>
          ))}
        </div>
      </div>

      {/* Refer & Earn */}
      <div className="w-full">
        <div className="bg-bg_main_card_affiliate_program border border-color_affiliate_program_octonary shadow-sm hover:shadow-md transition-all duration-300 group rounded-md py-3 px-4 cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-xl bg-color_affiliate_program_primary flex items-center justify-center shadow-md">
              <i className="bi bi-gift text-white"></i>
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-text_color_primary1 leading-tight">Refer & Earn</p>
              <p className="text-xs text-text_color_primary7">Earn commissions by inviting friends</p>
            </div>
          </div>
        </div>
      </div>

      {/* Lossback Bonus */}
      <div className="w-full">
        <div className="flex md:flex-row flex-col ring-1 ring-lossback_1 items-center w-full rounded-lg bg-bg_color_lossback_card_bg p-4">
          <div className="flex-1">
            <h4 className="text-text_color_primary2 font-black uppercase text-xl">Lossback Bonus</h4>
            <p className="text-text_color_primary2 opacity-80">Login to view claims</p>
          </div>
          <button className="bg-bg_color_lossbackSeeAll text-white px-6 py-2 rounded font-bold hover:opacity-90 transition-all">
            VIEW ALL
          </button>
        </div>
      </div>

      {/* Casino Section */}
      <div className="w-full flex flex-col gap-y-4">
        <div className="bg-bg_color_primary rounded-lg border border-border_color_primary p-4">
          <div className="flex justify-between items-center mb-4">
            <h5 className="text-text_color_primary1 font-bold">Originals</h5>
            <div className="flex gap-2">
              <button className="p-2 bg-bg_color_quaternary rounded"><i className="bi bi-chevron-left text-white"></i></button>
              <button className="p-2 bg-bg_color_quaternary rounded"><i className="bi bi-chevron-right text-white"></i></button>
            </div>
          </div>
          <div className="flex overflow-x-auto no-scrollbar gap-4 pb-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="min-w-[140px] md:min-w-[160px] aspect-[0.86] rounded-md overflow-hidden cursor-pointer hover:scale-105 transition-transform">
                <img src={`/assets/images/TeenPattiT20.jfif`} alt="Game" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
