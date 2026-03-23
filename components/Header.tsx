
import React, { useState } from 'react';
import { User, PlaySquare, Compass, CreditCard, LogOut, Settings, LayoutDashboard } from 'lucide-react';
import { ViewMode } from '../types';
import Logo from './Logo';
import { useAuth } from '../context/AuthContext';

interface HeaderProps {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  onOpenSubscription: () => void;
  onOpenAuth: () => void;
}

const Header: React.FC<HeaderProps> = ({ viewMode, setViewMode, onOpenSubscription, onOpenAuth }) => {
  const { user, logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] px-8 py-8 flex items-center justify-between transition-all duration-500 bg-transparent">
      <div 
        className="flex items-center group cursor-pointer hover:opacity-90 transition-all scale-90 md:scale-100 origin-left" 
        onClick={() => setViewMode('explore')}
      >
        <Logo />
      </div>
      
      <nav className="hidden md:flex items-center glass px-2 py-2 rounded-full border border-white/5">
        <button 
          onClick={() => setViewMode('explore')}
          className={`flex items-center gap-2 px-8 py-2.5 rounded-full text-[11px] font-bold transition-all ${viewMode === 'explore' ? 'bg-[#366266] text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
        >
          <Compass className="w-4 h-4" />
          ค้นหา
        </button>
        <button 
          onClick={() => setViewMode('reels')}
          className={`flex items-center gap-2 px-8 py-2.5 rounded-full text-[11px] font-bold transition-all ${viewMode === 'reels' ? 'bg-[#366266] text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
        >
          <PlaySquare className="w-4 h-4" />
          เรียลส์
        </button>
      </nav>

      <div className="flex items-center gap-4 relative">
        <button 
          onClick={onOpenSubscription}
          className="hidden sm:flex items-center gap-2 px-6 py-3 bg-[#366266]/10 hover:bg-[#366266]/20 text-[10px] font-bold text-[#5a8c91] rounded-full border border-[#366266]/20 transition-all uppercase tracking-widest shadow-sm"
        >
          <CreditCard className="w-3.5 h-3.5" />
          สมาชิกโปร
        </button>
        
        {user ? (
          <div className="relative">
            <button 
              onClick={() => setShowDropdown(!showDropdown)}
              className="w-12 h-12 flex items-center justify-center rounded-full overflow-hidden border-2 border-[#366266] hover:opacity-90 transition-all"
            >
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            </button>

            {showDropdown && (
              <div className="absolute top-full right-0 mt-4 w-64 bg-[#0d1216] border border-white/10 rounded-2xl shadow-2xl p-2 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="p-4 border-b border-white/5 mb-2">
                  <p className="text-white text-sm font-bold truncate">{user.name}</p>
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest truncate">{user.email}</p>
                </div>
                <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-all text-[11px] font-bold uppercase tracking-widest">
                  <LayoutDashboard className="w-4 h-4" />
                  จัดการสถานที่
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-all text-[11px] font-bold uppercase tracking-widest">
                  <Settings className="w-4 h-4" />
                  ตั้งค่าบัญชี
                </button>
                <div className="h-px bg-white/5 my-2"></div>
                <button 
                  onClick={() => {
                    logout();
                    setShowDropdown(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-500/10 rounded-xl transition-all text-[11px] font-bold uppercase tracking-widest"
                >
                  <LogOut className="w-4 h-4" />
                  ออกจากระบบ
                </button>
              </div>
            )}
          </div>
        ) : (
          <button 
            onClick={onOpenAuth}
            className="w-12 h-12 flex items-center justify-center rounded-full glass hover:bg-white/5 transition-all border border-white/5"
          >
            <User className="w-5 h-5 text-slate-300" />
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
