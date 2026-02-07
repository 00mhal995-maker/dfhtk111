import React, { useState } from 'react';
import { ViewState } from '../types';
import { Menu, X, Coffee, MapPin } from 'lucide-react';
import { CAFE_ARABIC_NAME, CAFE_LOCATION_LINK } from '../constants';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNav = (view: ViewState) => {
    setView(view);
    setIsMobileMenuOpen(false);
  };

  const NavButton = ({ view, label }: { view: ViewState, label: string }) => (
    <button
      onClick={() => handleNav(view)}
      className={`px-3 py-2 text-lg font-medium transition-colors duration-200 ${
        currentView === view 
          ? 'text-brand-400 font-bold border-b-2 border-brand-400' 
          : 'text-brand-100 hover:text-brand-400'
      }`}
    >
      {label}
    </button>
  );

  return (
    <nav className="sticky top-0 z-50 bg-brand-900 shadow-lg border-b border-brand-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer gap-3" onClick={() => handleNav(ViewState.HOME)}>
            <div className="bg-brand-400 p-2 rounded-full">
              <Coffee className="h-6 w-6 text-brand-900" />
            </div>
            <h1 className="text-2xl font-bold text-brand-50 tracking-wide font-serif">{CAFE_ARABIC_NAME}</h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 space-x-reverse items-center">
            <NavButton view={ViewState.HOME} label="الرئيسية" />
            <NavButton view={ViewState.MENU} label="القائمة" />
            <NavButton view={ViewState.GALLERY} label="الصور" />
            <NavButton view={ViewState.ABOUT} label="من نحن" />
            <NavButton view={ViewState.CONTACT} label="تواصل معنا" />
            
            <a 
              href={CAFE_LOCATION_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mr-4 bg-brand-400 hover:bg-white text-brand-900 px-5 py-2 rounded-full font-bold transition-all duration-300 flex items-center gap-2 transform hover:scale-105"
            >
              <MapPin className="h-4 w-4" />
              زورنا الآن
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-brand-100 hover:text-brand-400 focus:outline-none p-2"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-brand-800 border-t border-brand-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {[
              { v: ViewState.HOME, l: 'الرئيسية' },
              { v: ViewState.MENU, l: 'القائمة' },
              { v: ViewState.GALLERY, l: 'الصور' },
              { v: ViewState.ABOUT, l: 'من نحن' },
              { v: ViewState.CONTACT, l: 'تواصل معنا' }
            ].map((item) => (
              <button
                key={item.v}
                onClick={() => handleNav(item.v)}
                className={`block w-full text-right px-3 py-3 rounded-md text-base font-medium ${
                  currentView === item.v ? 'bg-brand-700 text-brand-400' : 'text-brand-100 hover:bg-brand-700'
                }`}
              >
                {item.l}
              </button>
            ))}
            <a 
              href={CAFE_LOCATION_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center mt-4 bg-brand-400 text-brand-900 px-3 py-3 rounded-md font-bold"
            >
              زورنا الآن
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};