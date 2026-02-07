import React, { useState, useEffect } from 'react';
import { MenuProvider } from './contexts/MenuContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { AIBarista } from './components/AIBarista';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { AdminLogin } from './components/AdminLogin';
import { AdminDashboard } from './components/AdminDashboard';
import { ViewState } from './types';

const App: React.FC = () => {
  // Check URL for admin mode
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const params = new URLSearchParams(window.location.search);
    if (params.get('mode') === 'admin') {
      setIsAdminMode(true);
      const sessionAuth = sessionStorage.getItem('fakieh_admin_auth');
      if (sessionAuth === 'true') {
        setIsAdminAuthenticated(true);
      }
    }
  }, []);

  const handleAdminLogin = () => {
    setIsAdminAuthenticated(true);
    sessionStorage.setItem('fakieh_admin_auth', 'true');
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    sessionStorage.removeItem('fakieh_admin_auth');
    window.location.href = '/'; 
  };

  // Public View State
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);

  if (!isClient) return null;

  // 🔒 Admin View (Isolated)
  if (isAdminMode) {
    return (
      <MenuProvider>
        {isAdminAuthenticated ? (
          <AdminDashboard onLogout={handleAdminLogout} />
        ) : (
          <AdminLogin onLogin={handleAdminLogin} />
        )}
      </MenuProvider>
    );
  }

  // ☕ Public Website View
  return (
    <MenuProvider>
      <div className="font-sans text-brand-900 bg-brand-50 min-h-screen flex flex-col">
        <Navbar currentView={currentView} setView={setCurrentView} />
        
        <main className="flex-grow">
          {currentView === ViewState.HOME && (
            <>
              <Hero onOrderClick={() => setCurrentView(ViewState.MENU)} />
              <MenuSection />
              <AboutSection />
              <GallerySection />
              <ReviewsSection />
              <ContactSection />
            </>
          )}
          
          {currentView === ViewState.MENU && <MenuSection />}
          {currentView === ViewState.ABOUT && <AboutSection />}
          {currentView === ViewState.GALLERY && <GallerySection />}
          {currentView === ViewState.CONTACT && <ContactSection />}
        </main>

        <Footer />
        <AIBarista />
      </div>
    </MenuProvider>
  );
};

export default App;