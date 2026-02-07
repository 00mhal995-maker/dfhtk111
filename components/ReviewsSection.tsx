import React from 'react';
import { REVIEWS } from '../constants';
import { Star, Quote } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  return (
    <div className="py-20 bg-brand-50 border-t border-brand-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-brand-400 font-bold tracking-widest uppercase mb-2">آراء العملاء</h2>
          <h3 className="text-4xl font-extrabold text-brand-900 font-serif">ماذا يقولون عنا؟</h3>
          <div className="flex items-center justify-center gap-2 mt-4 text-brand-500 bg-white inline-flex px-4 py-2 rounded-full shadow-sm">
             <span className="font-bold text-2xl">4.4</span>
             <div className="flex">
               {[1,2,3,4].map(i => <Star key={i} className="h-5 w-5 fill-current text-yellow-400" />)}
               <Star className="h-5 w-5 fill-current text-gray-300" />
             </div>
             <span className="text-sm text-gray-500">(Google Reviews)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative">
              <Quote className="absolute top-6 left-6 h-8 w-8 text-brand-100 transform -scale-x-100" />
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current text-brand-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic leading-relaxed">"{review.comment}"</p>
              <div className="flex justify-between items-center border-t border-gray-100 pt-4">
                <span className="font-bold text-brand-900">{review.name}</span>
                <span className="text-xs text-gray-400">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};