import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { MenuItem, Category } from '../types';
import { MENU_ITEMS as INITIAL_ITEMS, CATEGORIES as INITIAL_CATEGORIES } from '../constants';

interface MenuContextType {
  categories: Category[];
  menuItems: MenuItem[];
  addCategory: (name: string) => void;
  updateCategory: (id: string, name: string) => void;
  deleteCategory: (id: string) => void;
  addMenuItem: (item: Omit<MenuItem, 'id'>) => void;
  updateMenuItem: (item: MenuItem) => void;
  deleteMenuItem: (id: string) => void;
  resetData: () => void;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export const useMenu = () => {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error('useMenu must be used within a MenuProvider');
  }
  return context;
};

export const MenuProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Initialize state from LocalStorage or constants
  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('fakieh_categories');
    return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
  });

  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem('fakieh_menu_items');
    return saved ? JSON.parse(saved) : INITIAL_ITEMS;
  });

  // Save to LocalStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('fakieh_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('fakieh_menu_items', JSON.stringify(menuItems));
  }, [menuItems]);

  const addCategory = (name: string) => {
    const newCategory: Category = {
      id: `cat_${Date.now()}`,
      name,
    };
    setCategories([...categories, newCategory]);
  };

  const updateCategory = (id: string, name: string) => {
    setCategories(categories.map(c => c.id === id ? { ...c, name } : c));
  };

  const deleteCategory = (id: string) => {
    setCategories(categories.filter(c => c.id !== id));
    // Optional: Delete items in this category or move them to 'other'
  };

  const addMenuItem = (item: Omit<MenuItem, 'id'>) => {
    const newItem: MenuItem = {
      ...item,
      id: `item_${Date.now()}`,
    };
    setMenuItems([newItem, ...menuItems]);
  };

  const updateMenuItem = (updatedItem: MenuItem) => {
    setMenuItems(menuItems.map(item => item.id === updatedItem.id ? updatedItem : item));
  };

  const deleteMenuItem = (id: string) => {
    setMenuItems(menuItems.filter(item => item.id !== id));
  };

  const resetData = () => {
    setCategories(INITIAL_CATEGORIES);
    setMenuItems(INITIAL_ITEMS);
    localStorage.removeItem('fakieh_categories');
    localStorage.removeItem('fakieh_menu_items');
    window.location.reload();
  };

  return (
    <MenuContext.Provider value={{
      categories,
      menuItems,
      addCategory,
      updateCategory,
      deleteCategory,
      addMenuItem,
      updateMenuItem,
      deleteMenuItem,
      resetData
    }}>
      {children}
    </MenuContext.Provider>
  );
};