import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, Bell, Settings as SettingsIcon,
  Home, Library, Book, Search, Bookmark, 
  Plus, ScanLine, Settings2, HelpCircle, 
  User, CheckCircle, X
} from 'lucide-react';

export const Screen = {
  Dashboard: 'Dashboard',
  RafListesi: 'RafListesi',
  KitapListesi: 'KitapListesi',
  KitapAra: 'KitapAra',
  OduncIslemleri: 'OduncIslemleri',
  KitapEkleme: 'KitapEkleme',
  ApiAyarlari: 'ApiAyarlari',
  AdminGiris: 'AdminGiris',
  UyeKayit: 'UyeKayit'
} as const;

export type ScreenState = typeof Screen[keyof typeof Screen];

const MainContainer = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Derived state from URL to keep UI synced if refreshed
  const getScreenFromPath = (path: string): ScreenState => {
    switch (path) {
      case '/': return Screen.Dashboard;
      case '/shelves': return Screen.RafListesi;
      case '/books': return Screen.KitapListesi;
      case '/search': return Screen.KitapAra;
      case '/loans': return Screen.OduncIslemleri;
      case '/add-book': return Screen.KitapEkleme;
      case '/add-member': return Screen.UyeKayit;
      case '/api-settings': return Screen.ApiAyarlari;
      case '/admin-login': return Screen.AdminGiris;
      default: return Screen.Dashboard;
    }
  };

  const [screenState, setScreenState] = useState<ScreenState>(getScreenFromPath(location.pathname));

  const [apiStatus, setApiStatus] = useState<'active' | 'inactive' | 'limit'>('inactive');

  useEffect(() => {
    setScreenState(getScreenFromPath(location.pathname));
  }, [location.pathname]);

  useEffect(() => {
    const checkApiStatus = () => {
      const status = localStorage.getItem('gemini_api_key_status') as 'active' | 'inactive' | 'limit' | null;
      if (status) {
        setApiStatus(status);
      } else {
        const key = localStorage.getItem('gemini_api_key');
        setApiStatus(key ? 'active' : 'inactive');
      }
    };

    checkApiStatus();
    window.addEventListener('apiKeyStatusChanged', checkApiStatus);
    return () => window.removeEventListener('apiKeyStatusChanged', checkApiStatus);
  }, []);

  const handleScreenChange = (screen: ScreenState) => {
    setScreenState(screen);
    setIsDrawerOpen(false);
    
    // Routing sync
    switch (screen) {
      case Screen.Dashboard: navigate('/'); break;
      case Screen.RafListesi: navigate('/shelves'); break;
      case Screen.KitapListesi: navigate('/books'); break;
      case Screen.KitapAra: navigate('/search'); break;
      case Screen.OduncIslemleri: navigate('/loans'); break;
      case Screen.KitapEkleme: navigate('/add-book'); break;
      case Screen.UyeKayit: navigate('/add-member'); break;
      case Screen.ApiAyarlari: navigate('/api-settings'); break;
      case Screen.AdminGiris: navigate('/admin-login'); break;
    }
  };

  const toggleDrawer = () => setIsDrawerOpen(!isDrawerOpen);

  const navItemClass = (isActive: boolean) =>
    `flex items-center gap-3 px-3 py-2.5 rounded-lg w-full text-left transition-colors text-sm font-light ${
      isActive 
        ? 'bg-brand-blue/10 text-brand-blue' 
        : 'hover:bg-brand-blue/10 text-gray-600'
    }`;

  const DrawerContent = () => (
    <div className="flex flex-col h-full bg-brand-surface text-brand-text">
      {/* 2. Sol Menü -> En üstte: Kullanıcı Profili (İsim ve Avatar) */}
      <div className="p-6 border-b border-brand-border shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-green/10 border border-brand-green/30 flex items-center justify-center text-brand-green shrink-0">
              <User className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div className="overflow-hidden">
              <p className="font-medium text-sm truncate text-brand-text">Ahmet Yılmaz</p>
              <p className="text-xs text-gray-500 font-light truncate">Yönetici Profil</p>
            </div>
          </div>
          <button 
            onClick={() => setIsDrawerOpen(false)} 
            className="lg:hidden p-1.5 text-gray-400 hover:text-brand-text hover:bg-brand-blue/10 rounded-md transition-colors"
          >
            <X className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>
      </div>

      {/* Liste */}
      <div className="flex-1 overflow-y-auto p-4 space-y-1">
        <button onClick={() => handleScreenChange(Screen.Dashboard)} className={navItemClass(screenState === Screen.Dashboard)}>
          <Home className="w-4 h-4 stroke-[1.5]" />
          Ana Sayfa
        </button>
        <button onClick={() => handleScreenChange(Screen.RafListesi)} className={navItemClass(screenState === Screen.RafListesi)}>
          <Library className="w-4 h-4 stroke-[1.5]" />
          Raf Listesi
        </button>
        <button onClick={() => handleScreenChange(Screen.KitapEkleme)} className={navItemClass(screenState === Screen.KitapEkleme)}>
          <Plus className="w-4 h-4 stroke-[1.5]" />
          Kitap Ekle
        </button>
        <button onClick={() => handleScreenChange(Screen.UyeKayit)} className={navItemClass(screenState === Screen.UyeKayit)}>
          <User className="w-4 h-4 stroke-[1.5]" />
          Üye Kayıt
        </button>
        <button onClick={() => handleScreenChange(Screen.KitapListesi)} className={navItemClass(screenState === Screen.KitapListesi)}>
          <Book className="w-4 h-4 stroke-[1.5]" />
          Kitap Listesi
        </button>
        <button onClick={() => handleScreenChange(Screen.KitapAra)} className={navItemClass(screenState === Screen.KitapAra)}>
          <Search className="w-4 h-4 stroke-[1.5]" />
          Kitap Ara
        </button>
        <button onClick={() => handleScreenChange(Screen.OduncIslemleri)} className={navItemClass(screenState === Screen.OduncIslemleri)}>
          <CheckCircle className="w-4 h-4 stroke-[1.5]" />
          Ödünç Ver
        </button>
        <button onClick={() => handleScreenChange(Screen.ApiAyarlari)} className={navItemClass(screenState === Screen.ApiAyarlari)}>
          <div className="flex items-center gap-3 flex-1">
            <Settings2 className="w-4 h-4 stroke-[1.5]" />
            API Ayarları
          </div>
          <div className={`w-2 h-2 rounded-full shrink-0 ${
            apiStatus === 'active' ? 'bg-green-500' :
            apiStatus === 'inactive' ? 'bg-red-500 animate-pulse' :
            'bg-gray-400'
          }`} />
        </button>
      </div>
      
      {/* Çıkış İşlemi */}
      <div className="p-4 border-t border-brand-border shrink-0">
        <button 
          onClick={() => console.log('Çıkış yapıldı')} 
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg w-full text-left transition-colors text-sm font-light text-red-500 hover:bg-red-50"
        >
          <svg className="w-4 h-4 stroke-[1.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Çıkış Yap
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-screen bg-brand-surface text-brand-text font-sans">
      
      {/* 1. Üst Menü (TopAppBar) */}
      <header className="h-14 bg-brand-surface border-b border-brand-border flex items-center justify-between px-4 shrink-0 z-20 sticky top-0 relative">
        <div className="flex items-center gap-3">
          <button 
            onClick={toggleDrawer}
            className="p-1.5 rounded-md text-brand-text hover:bg-brand-blue/10 transition lg:hidden"
          >
            <Menu className="w-5 h-5 stroke-[1.5]" />
          </button>
          <h1 
            className="text-2xl pt-1 font-cursive tracking-tight text-brand-text border-l border-brand-border pl-3 lg:border-none lg:pl-0 cursor-pointer"
            onDoubleClick={() => handleScreenChange(Screen.AdminGiris)}
          >
            Kütüphanem
          </h1>
        </div>
        
        <div className="flex items-center gap-1">
          <button onClick={() => alert('Şu an yeni bildiriminiz bulunmamaktadır.')} className="p-2 rounded-lg text-brand-text hover:bg-brand-blue/10 transition">
            <Bell className="w-5 h-5 stroke-[1.5]" />
          </button>
          <Link to="/settings" className="p-2 rounded-lg text-brand-text hover:bg-brand-blue/10 transition">
            <SettingsIcon className="w-5 h-5 stroke-[1.5]" />
          </Link>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        
        {/* Desktop Drawer (Persistent) */}
        <aside className="hidden lg:block w-[180px] bg-brand-surface border-r border-brand-border shrink-0 h-full">
          <DrawerContent />
        </aside>

        {/* Mobile Drawer (Overlay) */}
        {isDrawerOpen && (
          <div className="fixed inset-0 z-30 lg:hidden flex">
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-brand-text/40 backdrop-blur-sm transition-opacity" 
              onClick={() => setIsDrawerOpen(false)}
            />
            {/* Drawer Panel */}
            <aside className="relative w-[180px] h-full bg-brand-surface shadow-xl flex flex-col transform transition-transform border-r border-brand-border rounded-tr-xl overflow-hidden">
              <DrawerContent />
            </aside>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 overflow-hidden relative pb-16 lg:pb-0 bg-brand-surface flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="flex-1 flex flex-col h-full overflow-hidden"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* 3. Alt Menü (NavigationBar) - Mobile Only */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-stone-50 border-t border-brand-border flex items-center justify-around px-2 z-20 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.02)]">
        <button onClick={() => handleScreenChange(Screen.Dashboard)} className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${screenState === Screen.Dashboard ? 'text-brand-blue' : 'text-gray-500 hover:text-brand-text'}`}>
          <Home className="w-[22px] h-[22px] stroke-[1.5]" />
          <span className="text-[10px] font-light">Ana Sayfa</span>
        </button>
        
        <button onClick={() => handleScreenChange(Screen.KitapEkleme)} className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${screenState === Screen.KitapEkleme ? 'text-brand-blue' : 'text-gray-500 hover:text-brand-text'}`}>
          <Plus className="w-[22px] h-[22px] stroke-[1.5]" />
          <span className="text-[10px] font-light">Kitap Ekle</span>
        </button>

        <button onClick={() => handleScreenChange(Screen.KitapAra)} className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${screenState === Screen.KitapAra ? 'text-brand-blue' : 'text-gray-500 hover:text-brand-text'}`}>
          <Search className="w-[22px] h-[22px] stroke-[1.5]" />
          <span className="text-[10px] font-light">Ara</span>
        </button>
      </nav>

    </div>
  );
};

export default MainContainer;
