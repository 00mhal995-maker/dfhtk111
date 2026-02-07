import React from 'react';
import { ViewState } from '../types';
import { ArrowLeft, MapPin } from 'lucide-react';
import { CAFE_ARABIC_NAME, CAFE_LOCATION_LINK } from '../constants';

interface HeroProps {
  onOrderClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOrderClick }) => {
  return (
    <div className="relative bg-brand-900 overflow-hidden h-[85vh] flex items-center">
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover opacity-50"
          src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=2000"
          alt="Coffee Background"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-brand-900/90 via-brand-900/50 to-transparent" />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-extrabold tracking-tight text-brand-50 sm:text-6xl lg:text-7xl mb-6 font-serif leading-tight">
            {CAFE_ARABIC_NAME} <br />
            <span className="text-brand-400 text-4xl sm:text-5xl lg:text-6xl font-sans">قهوتك اليومية بذوق فاخر</span>
          </h1>
          <p className="mt-4 text-xl text-brand-100 leading-relaxed mb-10 max-w-lg">
            تجربة استثنائية تجمع بين أصالة القهوة المختصة وفخامة المكان. ندعوك للاستمتاع بكل رشفة في أجواء مصممة خصيصاً لراحتك.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={onOrderClick}
              className="inline-flex justify-center items-center px-8 py-4 border border-transparent text-lg font-bold rounded-full shadow-lg text-brand-900 bg-brand-400 hover:bg-white transition-all duration-300 transform hover:-translate-y-1"
            >
              استعرض القائمة
              <ArrowLeft className="mr-2 h-5 w-5" />
            </button>
            <a
              href={CAFE_LOCATION_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center items-center px-8 py-4 border-2 border-brand-200 text-lg font-bold rounded-full text-brand-100 hover:bg-brand-800 hover:border-brand-800 transition-all duration-300"
            >
              الموقع على الخريطة
              <MapPin className="mr-2 h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};