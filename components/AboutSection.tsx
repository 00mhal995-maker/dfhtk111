import React from 'react';
import { CAFE_ARABIC_NAME } from '../constants';
import { Clock, Star, Users, MapPin } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <div className="bg-brand-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-brand-400 font-bold tracking-widest uppercase mb-2">من نحن</h2>
          <h3 className="text-4xl font-extrabold text-brand-900 font-serif">قصة {CAFE_ARABIC_NAME}</h3>
          <div className="h-1 w-24 bg-brand-400 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="lg:grid lg:grid-cols-2 lg:gap-20 items-center">
          <div className="prose prose-lg text-brand-700 text-justify">
            <p className="mb-6 text-xl leading-relaxed">
              على ضفاف كورنيش جدة الساحر، يقع {CAFE_ARABIC_NAME} ليقدم لكم تجربة استثنائية تمتزج فيها رائحة القهوة المختصة مع نسيم البحر العليل.
            </p>
            <p className="mb-6 leading-relaxed">
              نحن لسنا مجرد مقهى، بل وجهة للباحثين عن الاسترخاء والهدوء. بموقعنا المميز في حي الحمراء، نوفر جلسات داخلية مريحة وجلسات خارجية تطل مباشرة على البحر، لتستمتعوا بقهوتكم مع منظر الغروب الخلاب.
            </p>
            <p className="leading-relaxed">
              نفتخر بتقديم أجود أنواع القهوة المحمصة بعناية، إلى جانب تشكيلة فاخرة من الحلويات والمخبوزات الطازجة يومياً.
            </p>
            
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-brand-100">
                <div className="bg-brand-100 p-3 rounded-full text-brand-600">
                   <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-900">موقع مميز</h4>
                  <p className="text-sm text-brand-500">إطلالة بحرية ساحرة</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-brand-100">
                <div className="bg-brand-100 p-3 rounded-full text-brand-600">
                   <Users className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-900">أجواء راقية</h4>
                  <p className="text-sm text-brand-500">جلسات عائلية مريحة</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-12 lg:mt-0 relative">
            <div className="absolute -top-4 -right-4 w-72 h-72 bg-brand-200 rounded-full opacity-50 blur-3xl"></div>
            <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-brand-400 rounded-full opacity-30 blur-3xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800" 
              alt="Cafe Interior" 
              className="relative rounded-3xl shadow-2xl border-4 border-white transform rotate-2 hover:rotate-0 transition-all duration-500 z-10"
            />
            <div className="absolute -bottom-10 right-10 z-20 bg-brand-900 text-brand-50 p-6 rounded-2xl shadow-xl max-w-xs">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="h-5 w-5 text-brand-400" />
                <span className="font-bold">ساعات العمل</span>
              </div>
              <p className="text-sm opacity-90">يومياً من ٧:٠٠ ص حتى ١٢:٠٠ منتصف الليل</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};