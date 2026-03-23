
import React, { useState, useRef } from 'react';
import { Heart, MessageCircle, Share2, MapPin, Navigation, ArrowRight } from 'lucide-react';
import { Resource } from '../types';
import ShopProfile from './ShopProfile';

interface ReelProps {
  location: Resource;
  onOpenDetail: (res: Resource) => void;
}

const ReelItem: React.FC<ReelProps> = ({ location, onOpenDetail }) => {
  const [showShop, setShowShop] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [translateX, setTranslateX] = useState(0);

  // Threshold สำหรับการปัด (พิกเซล)
  const minSwipeDistance = 120;

  const onTouchStart = (e: React.TouchEvent) => {
    if (showShop) return;
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (!touchStart || showShop) return;
    const currentTouch = e.targetTouches[0].clientX;
    const diff = currentTouch - touchStart;
    
    // ให้ปัดขวาได้เท่านั้น (ค่าเป็นบวก)
    if (diff > 0) {
      setTranslateX(diff / 1.5); // มีความหน่วง (Resistance)
    }
    setTouchEnd(currentTouch);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd || showShop) {
      setTranslateX(0);
      return;
    }
    
    const distance = touchEnd - touchStart;
    const isRightSwipe = distance > minSwipeDistance;
    
    if (isRightSwipe) {
      handleOpenShop();
    } else {
      setTranslateX(0);
    }
  };

  const handleOpenShop = () => {
    setTranslateX(window.innerWidth);
    setTimeout(() => {
      setShowShop(true);
      setTranslateX(0);
    }, 300);
  };

  return (
    <div className="reel-item relative overflow-hidden">
      {/* Shop Profile Layer (Underneath or as a separate view) */}
      {showShop && location.owner && (
        <ShopProfile 
          owner={location.owner} 
          onBack={() => setShowShop(false)} 
          onOpenDetail={onOpenDetail}
        />
      )}

      {/* Reel Content Layer */}
      <div 
        className={`absolute inset-0 z-10 transition-transform duration-300 ease-out bg-[#0d1216] ${showShop ? 'hidden' : ''}`}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        style={{ transform: `translateX(${translateX}px)` }}
      >
        <img 
          src={location.imageUrl} 
          alt={location.name}
          className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/90 pointer-events-none"></div>
        
        {/* Swipe Indicator (Visible when swiping) */}
        <div 
          className="absolute inset-y-0 left-0 flex items-center justify-center bg-[#366266]/80 backdrop-blur-sm transition-opacity duration-200"
          style={{ 
            width: `${Math.min(translateX, 120)}px`,
            opacity: translateX > 20 ? 1 : 0,
            transform: `translateX(-${Math.max(0, 120 - translateX)}px)`
          }}
        >
           <div className="flex flex-col items-center gap-2">
             <ArrowRight className="w-6 h-6 text-white animate-pulse" />
             <span className="text-[8px] font-bold text-white uppercase tracking-widest whitespace-nowrap">ดูโปรไฟล์</span>
           </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-10 flex flex-col md:flex-row items-end justify-between gap-10 pb-16">
          <div className="flex-1 space-y-8 pointer-events-none">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full border-2 border-[#366266] overflow-hidden p-0.5">
                <img src={location.owner?.avatar || `https://i.pravatar.cc/100?u=${location.id}`} className="w-full h-full rounded-full object-cover" alt="Manager" />
              </div>
              <div>
                <p className="text-white font-bold text-sm uppercase tracking-widest">{location.owner?.name || 'ผู้จัดการสถานที่'}</p>
                <p className="text-[#5a8c91] text-[10px] font-bold uppercase tracking-widest">Verified Partner</p>
              </div>
              <button className="px-5 py-2 border border-white/20 rounded-full text-[10px] font-bold text-white uppercase bg-white/5 pointer-events-auto">ติดตาม</button>
            </div>
            
            <div className="space-y-3">
              <h2 className="text-4xl md:text-6xl font-serif font-black text-white italic tracking-tighter">{location.name}</h2>
              <div className="flex items-center gap-2 text-slate-300 font-bold text-sm">
                <MapPin className="w-4 h-4 text-[#366266]" />
                {location.address} • ห่างจากคุณ {location.distance || '2.4 กม.'}
              </div>
              <p className="text-slate-300 text-sm max-w-xl font-medium opacity-90 leading-relaxed line-clamp-2">
                {location.description}
              </p>
              <button 
                onClick={() => onOpenDetail(location)}
                className="mt-4 px-6 py-3 bg-white text-black text-[10px] font-bold uppercase tracking-widest rounded-full pointer-events-auto hover:bg-slate-200 transition-all flex items-center gap-2"
              >
                ดูรายละเอียดพื้นที่ <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex gap-2">
              {location.tags.map(tag => (
                <span key={tag} className="px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-xl text-[10px] font-bold text-white uppercase tracking-widest">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex md:flex-col gap-8 items-center z-10">
            <button 
              onClick={handleOpenShop} 
              className="group flex flex-col items-center gap-3 active:scale-95 transition-all"
            >
              <div className="w-20 h-20 rounded-full bg-[#366266] flex items-center justify-center text-white shadow-2xl shadow-[#366266]/30 group-hover:scale-110 transition-all border-4 border-white/10">
                <Navigation className="w-8 h-8" />
              </div>
              <span className="text-[11px] font-black text-white uppercase tracking-widest drop-shadow-lg">ดูโปรไฟล์</span>
            </button>
            
            <div className="flex md:flex-col gap-8">
              <button className="flex flex-col items-center gap-1.5 group">
                <Heart className="w-8 h-8 text-white group-hover:text-red-500 transition-colors drop-shadow-md" />
                <span className="text-[10px] font-bold text-white">2.4k</span>
              </button>
              <button className="flex flex-col items-center gap-1.5">
                <MessageCircle className="w-8 h-8 text-white drop-shadow-md" />
                <span className="text-[10px] font-bold text-white">128</span>
              </button>
              <button className="flex flex-col items-center gap-1.5">
                <Share2 className="w-8 h-8 text-white drop-shadow-md" />
                <span className="text-[10px] font-bold text-white">แชร์</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ReelsFeedProps {
  locations: Resource[];
  onOpenDetail: (res: Resource) => void;
}

const ReelsFeed: React.FC<ReelsFeedProps> = ({ locations, onOpenDetail }) => {
  return (
    <div className="reels-container">
      {locations.map(loc => (
        <ReelItem key={loc.id} location={loc} onOpenDetail={onOpenDetail} />
      ))}
    </div>
  );
};

export default ReelsFeed;
