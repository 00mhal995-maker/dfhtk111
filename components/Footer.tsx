import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-900 text-brand-100 py-8 border-t border-brand-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-center md:text-right">
          <p className="font-bold text-lg">كافيه فقيه</p>
          <p className="text-sm text-brand-400 mt-1">جميع الحقوق محفوظة © {new Date().getFullYear()}</p>
        </div>
        <div className="flex gap-4">
          {/* Social Icons would go here */}
        </div>
      </div>
    </footer>
  );
};