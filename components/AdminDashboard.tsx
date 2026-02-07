import React, { useState } from 'react';
import { useMenu } from '../contexts/MenuContext';
import { MenuItem } from '../types';
import { LayoutDashboard, Coffee, Layers, LogOut, Plus, Trash2, Edit2, Search, Check, X, RotateCcw } from 'lucide-react';

interface AdminDashboardProps {
  onLogout: () => void;
}

type Tab = 'dashboard' | 'products' | 'categories';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const { categories, menuItems, addCategory, updateCategory, deleteCategory, addMenuItem, updateMenuItem, deleteMenuItem, resetData } = useMenu();
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [searchTerm, setSearchTerm] = useState('');

  // Form States
  const [isEditing, setIsEditing] = useState<string | null>(null); // ID of item being edited
  const [editingItem, setEditingItem] = useState<Partial<MenuItem>>({});
  const [newItem, setNewItem] = useState<Partial<MenuItem>>({ category: 'hot_coffee', available: true });
  const [newCategoryName, setNewCategoryName] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // Filtered Products
  const filteredProducts = menuItems.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing && editingItem.id) {
      updateMenuItem(editingItem as MenuItem);
      setIsEditing(null);
      setEditingItem({});
    } else {
      // Add new
      if (newItem.name && newItem.price && newItem.category) {
        addMenuItem({
          name: newItem.name,
          description: newItem.description || '',
          price: newItem.price,
          originalPrice: newItem.originalPrice,
          category: newItem.category,
          image: newItem.image,
          popular: newItem.popular || false,
          available: newItem.available ?? true,
        });
        setShowAddModal(false);
        setNewItem({ category: categories[0]?.id || 'all', available: true });
      }
    }
  };

  const startEdit = (item: MenuItem) => {
    setIsEditing(item.id);
    setEditingItem({ ...item });
    setShowAddModal(true);
  };

  const renderDashboard = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-brand-100 flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm mb-1">إجمالي المنتجات</p>
          <h3 className="text-3xl font-bold text-brand-900">{menuItems.length}</h3>
        </div>
        <div className="bg-brand-50 p-3 rounded-full text-brand-600"><Coffee /></div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-brand-100 flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm mb-1">الأقسام</p>
          <h3 className="text-3xl font-bold text-brand-900">{categories.length}</h3>
        </div>
        <div className="bg-brand-50 p-3 rounded-full text-brand-600"><Layers /></div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-brand-100 flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm mb-1">إدارة النظام</p>
          <button onClick={() => { if(confirm('هل أنت متأكد؟ سيعيد هذا جميع البيانات للافتراضي.')) resetData(); }} className="text-red-500 text-sm flex items-center gap-1 hover:underline">
             <RotateCcw className="h-3 w-3" /> إعادة ضبط المصنع
          </button>
        </div>
      </div>
    </div>
  );

  const renderCategories = () => (
    <div className="bg-white rounded-xl shadow-sm border border-brand-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
        <h3 className="font-bold text-lg text-brand-900">إدارة الأقسام</h3>
        <div className="flex gap-2">
          <input 
            type="text" 
            placeholder="اسم القسم الجديد..." 
            className="border rounded-lg px-3 py-1 text-sm"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
          />
          <button 
            onClick={() => { if(newCategoryName) { addCategory(newCategoryName); setNewCategoryName(''); }}}
            className="bg-brand-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-brand-700"
          >
            إضافة
          </button>
        </div>
      </div>
      <table className="w-full text-right">
        <thead className="bg-gray-50 text-gray-500 text-sm">
          <tr>
            <th className="p-4">اسم القسم</th>
            <th className="p-4">المعرف (ID)</th>
            <th className="p-4">إجراءات</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {categories.map((cat) => (
            <tr key={cat.id} className="hover:bg-gray-50">
              <td className="p-4 font-medium">
                <input 
                  defaultValue={cat.name} 
                  onBlur={(e) => updateCategory(cat.id, e.target.value)}
                  className="bg-transparent border-none focus:ring-0 w-full" 
                />
              </td>
              <td className="p-4 text-gray-400 text-sm">{cat.id}</td>
              <td className="p-4">
                {cat.id !== 'all' && (
                  <button onClick={() => { if(confirm('حذف هذا القسم؟')) deleteCategory(cat.id)}} className="text-red-500 hover:text-red-700">
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderProducts = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="relative w-64">
          <Search className="absolute right-3 top-2.5 h-4 w-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="بحث عن منتج..." 
            className="w-full pl-4 pr-10 py-2 rounded-lg border border-gray-200 focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button 
          onClick={() => { setIsEditing(null); setEditingItem({}); setShowAddModal(true); }}
          className="bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700 flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          منتج جديد
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-brand-100 overflow-hidden">
        <table className="w-full text-right">
          <thead className="bg-gray-50 text-gray-500 text-sm">
            <tr>
              <th className="p-4">المنتج</th>
              <th className="p-4">القسم</th>
              <th className="p-4">السعر</th>
              <th className="p-4">الحالة</th>
              <th className="p-4">إجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredProducts.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    {item.image && <img src={item.image} alt="" className="w-10 h-10 rounded-lg object-cover" />}
                    <div>
                      <div className="font-bold text-gray-900">{item.name}</div>
                      <div className="text-xs text-gray-500">{item.description.substring(0, 30)}...</div>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-sm text-gray-600">
                  {categories.find(c => c.id === item.category)?.name || item.category}
                </td>
                <td className="p-4">
                  <div className="font-medium">{item.price}</div>
                  {item.originalPrice && <div className="text-xs text-red-500 line-through">{item.originalPrice}</div>}
                </td>
                <td className="p-4">
                   <button 
                    onClick={() => updateMenuItem({...item, available: !item.available})}
                    className={`px-2 py-1 rounded text-xs ${item.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
                   >
                     {item.available ? 'متوفر' : 'نفذ'}
                   </button>
                   {item.popular && <span className="mr-2 px-2 py-1 rounded text-xs bg-yellow-100 text-yellow-700">مميز</span>}
                </td>
                <td className="p-4">
                  <div className="flex gap-3">
                    <button onClick={() => startEdit(item)} className="text-blue-500 hover:text-blue-700"><Edit2 className="h-4 w-4" /></button>
                    <button onClick={() => { if(confirm('هل أنت متأكد من حذف المنتج؟')) deleteMenuItem(item.id); }} className="text-red-500 hover:text-red-700"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans" dir="rtl">
      {/* Sidebar / Topbar */}
      <div className="bg-brand-900 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
          <div className="flex items-center gap-2 font-bold text-xl">
            <LayoutDashboard className="h-6 w-6 text-brand-400" />
            <span>لوحة التحكم</span>
          </div>
          <button onClick={onLogout} className="flex items-center gap-2 text-brand-200 hover:text-white bg-brand-800 px-4 py-2 rounded-lg transition-colors">
            <LogOut className="h-4 w-4" />
            خروج
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-4 mb-8 border-b border-gray-200 pb-1">
          <button 
            onClick={() => setActiveTab('dashboard')} 
            className={`pb-3 px-4 font-medium transition-colors ${activeTab === 'dashboard' ? 'text-brand-600 border-b-2 border-brand-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            نظرة عامة
          </button>
          <button 
            onClick={() => setActiveTab('products')} 
            className={`pb-3 px-4 font-medium transition-colors ${activeTab === 'products' ? 'text-brand-600 border-b-2 border-brand-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            المنتجات ({menuItems.length})
          </button>
          <button 
            onClick={() => setActiveTab('categories')} 
            className={`pb-3 px-4 font-medium transition-colors ${activeTab === 'categories' ? 'text-brand-600 border-b-2 border-brand-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            الأقسام ({categories.length})
          </button>
        </div>

        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'categories' && renderCategories()}
        {activeTab === 'products' && renderProducts()}
      </div>

      {/* Add/Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white">
              <h3 className="font-bold text-xl text-gray-900">{isEditing ? 'تعديل منتج' : 'إضافة منتج جديد'}</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600"><X /></button>
            </div>
            <form onSubmit={handleSaveItem} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">اسم المنتج</label>
                  <input required type="text" className="w-full border rounded-lg p-2" 
                    value={isEditing ? editingItem.name : newItem.name || ''} 
                    onChange={e => isEditing ? setEditingItem({...editingItem, name: e.target.value}) : setNewItem({...newItem, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">القسم</label>
                  <select className="w-full border rounded-lg p-2"
                    value={isEditing ? editingItem.category : newItem.category}
                    onChange={e => isEditing ? setEditingItem({...editingItem, category: e.target.value}) : setNewItem({...newItem, category: e.target.value})}
                  >
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">السعر (ريال)</label>
                  <input required type="text" className="w-full border rounded-lg p-2" 
                     value={isEditing ? editingItem.price : newItem.price || ''}
                     onChange={e => isEditing ? setEditingItem({...editingItem, price: e.target.value}) : setNewItem({...newItem, price: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">السعر قبل الخصم (اختياري)</label>
                  <input type="text" className="w-full border rounded-lg p-2" placeholder="مثلاً: 25 ريال"
                     value={isEditing ? editingItem.originalPrice || '' : newItem.originalPrice || ''}
                     onChange={e => isEditing ? setEditingItem({...editingItem, originalPrice: e.target.value}) : setNewItem({...newItem, originalPrice: e.target.value})}
                  />
                </div>
              </div>

              <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">رابط الصورة</label>
                  <input type="text" className="w-full border rounded-lg p-2 text-left" dir="ltr"
                     value={isEditing ? editingItem.image || '' : newItem.image || ''}
                     onChange={e => isEditing ? setEditingItem({...editingItem, image: e.target.value}) : setNewItem({...newItem, image: e.target.value})}
                  />
              </div>

              <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">الوصف</label>
                  <textarea className="w-full border rounded-lg p-2" rows={3}
                     value={isEditing ? editingItem.description || '' : newItem.description || ''}
                     onChange={e => isEditing ? setEditingItem({...editingItem, description: e.target.value}) : setNewItem({...newItem, description: e.target.value})}
                  ></textarea>
              </div>

              <div className="flex gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" 
                    checked={isEditing ? editingItem.popular : newItem.popular}
                    onChange={e => isEditing ? setEditingItem({...editingItem, popular: e.target.checked}) : setNewItem({...newItem, popular: e.target.checked})}
                    className="w-4 h-4 text-brand-600"
                  />
                  <span>منتج مميز (يظهر في الرئيسية)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" 
                    checked={isEditing ? editingItem.available !== false : newItem.available !== false}
                    onChange={e => isEditing ? setEditingItem({...editingItem, available: e.target.checked}) : setNewItem({...newItem, available: e.target.checked})}
                    className="w-4 h-4 text-brand-600"
                  />
                  <span>متوفر</span>
                </label>
              </div>

              <div className="pt-4 flex gap-3">
                <button type="submit" className="flex-1 bg-brand-600 text-white py-2 rounded-lg font-bold hover:bg-brand-700">حفظ</button>
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200">إلغاء</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};