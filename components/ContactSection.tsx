import React from 'react';
import { CAFE_LOCATION_LINK, CAFE_PHONE } from '../constants';
import { MapPin, Phone, MessageCircle, Clock, Send } from 'lucide-react';

export const ContactSection: React.FC = () => {
  return (
    <div className="bg-brand-900 text-white py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#C59D5F 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-brand-400 font-bold tracking-widest uppercase mb-2">تواصل معنا</h2>
            <h3 className="text-4xl font-extrabold mb-8 font-serif">نحن هنا لخدمتك</h3>
            <p className="text-brand-100 mb-10 text-lg">
              نسعد دائماً باستقبالكم والاستماع لمقترحاتكم. لا تتردد في التواصل معنا لأي استفسار أو حجز.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-brand-800 p-3 rounded-lg">
                  <MapPin className="h-6 w-6 text-brand-400" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">الموقع</h4>
                  <p className="text-brand-200 mb-2">جدة، حي الحمراء</p>
                  <a 
                    href={CAFE_LOCATION_LINK} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-brand-400 hover:text-brand-300 underline text-sm"
                  >
                    عرض على خرائط جوجل
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-brand-800 p-3 rounded-lg">
                  <Phone className="h-6 w-6 text-brand-400" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">اتصل بنا</h4>
                  <a href={`tel:+${CAFE_PHONE}`} className="text-brand-200 hover:text-white transition-colors block ltr">
                    050 000 0000
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-brand-800 p-3 rounded-lg">
                  <MessageCircle className="h-6 w-6 text-brand-400" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">واتساب</h4>
                  <a href={`https://wa.me/${CAFE_PHONE}`} className="text-brand-200 hover:text-white transition-colors block">
                    تواصل معنا عبر واتساب
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <h4 className="text-2xl font-bold text-brand-900 mb-6">أرسل لنا رسالة</h4>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">الاسم</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 text-gray-900 bg-gray-50"
                  placeholder="اسمك الكريم"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">رقم الجوال</label>
                <input 
                  type="tel" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 text-gray-900 bg-gray-50"
                  placeholder="05xxxxxxx"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">الرسالة</label>
                <textarea 
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 text-gray-900 bg-gray-50"
                  placeholder="كيف نقدر نخدمك؟"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-brand-600 text-white py-4 rounded-xl font-bold hover:bg-brand-700 transition-colors flex justify-center items-center gap-2"
              >
                إرسال
                <Send className="h-5 w-5 transform -rotate-45" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};