import React, { useState, useMemo } from 'react';
import { MenuItem } from '../types';
import { useMenu } from '../contexts/MenuContext';

export const MenuSection: React.FC = () => {
  const { categories, menuItems } = useMenu();
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredItems = useMemo(() => {
    let items = menuItems;
    // Filter by availability
    items = items.filter(item => item.available !== false);

    if (activeCategory === 'all') return items;
    return items.filter(item => item.category === activeCategory);
  }, [activeCategory, menuItems]);

  return (
    <div className="py-12 bg-brand-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-brand-900 sm:text-4xl">قائمة الطعام</h2>
          <p className="mt-4 text-lg text-gray-500">اختر ما يناسب ذوقك من تشكيلتنا المميزة</p>
        </div>

        {/* Categories Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 shadow-sm ${
                activeCategory === category.id
                  ? 'bg-brand-700 text-white shadow-md transform scale-105'
                  : 'bg-white text-gray-600 hover:bg-brand-100'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center text-gray-500 py-12">
            لا توجد عناصر في هذا القسم حالياً.
          </div>
        )}
      </div>
    </div>
  );
};

const MenuItemCard: React.FC<{ item: MenuItem }> = ({ item }) => (
  <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-brand-100 flex flex-col h-full group">
    <div className="relative h-56 overflow-hidden">
      <img
        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        src={item.image || 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=600'}
        alt={item.name}
      />
      {item.popular && (
        <span className="absolute top-4 right-4 bg-brand-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
          مميز
        </span>
      )}
      {item.originalPrice && (
        <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-pulse">
          عرض خاص
        </span>
      )}
    </div>
    <div className="p-6 flex-1 flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
          <div className="flex flex-col items-end">
             <span className="text-lg font-bold text-brand-700">{item.price}</span>
             {item.originalPrice && (
               <span className="text-sm text-gray-400 line-through">{item.originalPrice}</span>
             )}
          </div>
        </div>
        <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
      </div>
    </div>
  </div>
);