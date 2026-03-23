
import React from 'react';
import { X, MapPin, Users, Home, CheckCircle2, Star, Navigation, Calendar, Share2, Heart, ExternalLink } from 'lucide-react';
import { Resource } from '../types';

interface LocationDetailModalProps {
  resource: Resource;
  onClose: () => void;
}

const LocationDetailModal: React.FC<LocationDetailModalProps> = ({ resource, onClose }) => {
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-0 md:p-6 bg-black/90 backdrop-blur-xl animate-in fade-in duration-500">
      <div className="w-full h-full max-w-6xl bg-[#0d1216] md:rounded-[3rem] overflow-hidden shadow-2xl relative flex flex-col md:flex-row border border-white/5">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-20 w-12 h-12 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Left Side: Visuals */}
        <div className="w-full md:w-1/2 h-1/2 md:h-full relative overflow-hidden group">
          <img 
            src={resource.imageUrl} 
            alt={resource.name}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1216] via-transparent to-transparent"></div>
          
          <div className="absolute bottom-10 left-10 right-10 space-y-4">
            <div className="flex gap-2">
              {resource.tags.map(tag => (
                <span key={tag} className="glass px-4 py-1.5 rounded-full text-[9px] font-bold text-white uppercase tracking-[0.2em] border border-white/10">
                  {tag}
                </span>
              ))}
            </div>
            <h2 className="text-5xl md:text-7xl font-serif font-black text-white italic leading-none tracking-tighter">
              {resource.name}
            </h2>
          </div>
        </div>

        {/* Right Side: Details */}
        <div className="w-full md:w-1/2 h-1/2 md:h-full overflow-y-auto custom-scrollbar bg-[#0d1216]">
          <div className="p-8 md:p-16 space-y-12">
            
            {/* Header Info */}
            <div className="flex items-center justify-between border-b border-white/5 pb-8">
              <div className="space-y-1">
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.4em]">ราคาเริ่มต้น</p>
                <p className="text-3xl font-serif font-black italic text-[#5a8c91]">{resource.price}</p>
              </div>
              <div className="flex gap-3">
                <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white transition-all">
                  <Heart className="w-5 h-5" />
                </button>
                <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white transition-all">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.4em]">รายละเอียดพื้นที่</h3>
              <p className="text-slate-300 text-lg leading-relaxed font-light">
                {resource.description}
              </p>
            </div>

            {/* Key Features Grid */}
            <div className="grid grid-cols-2 gap-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#366266]/10 flex items-center justify-center text-[#5a8c91] shrink-0">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-slate-500 text-[9px] font-bold uppercase tracking-widest">ความจุสูงสุด</p>
                  <p className="text-white font-bold">{resource.capacity || '50 - 100 คน'}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#366266]/10 flex items-center justify-center text-[#5a8c91] shrink-0">
                  <Home className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-slate-500 text-[9px] font-bold uppercase tracking-widest">ประเภทพื้นที่</p>
                  <p className="text-white font-bold">{resource.type === 'location' ? 'Location' : 'Studio'}</p>
                </div>
              </div>
            </div>

            {/* Rooms & Functions */}
            <div className="space-y-6">
              <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.4em]">ฟังก์ชันและห้องต่างๆ</h3>
              <div className="grid grid-cols-1 gap-3">
                {(resource.rooms || ['ห้องโถงหลักเพดานสูง', 'ห้องแต่งตัวส่วนตัว', 'ห้องน้ำแยกชาย-หญิง', 'โซนเตรียมอาหาร']).map(room => (
                  <div key={room} className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/5">
                    <CheckCircle2 className="w-5 h-5 text-[#366266]" />
                    <span className="text-slate-200 text-sm font-medium">{room}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div className="space-y-6">
              <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.4em]">สิ่งอำนวยความสะดวก</h3>
              <div className="flex flex-wrap gap-3">
                {(resource.amenities || ['Free Wi-Fi', 'เครื่องปรับอากาศ', 'ที่จอดรถ 20 คัน', 'ระบบไฟสตูดิโอ', 'ฉาก Green Screen']).map(item => (
                  <span key={item} className="px-4 py-2 bg-white/5 rounded-xl text-slate-400 text-xs font-bold border border-white/5">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Location & Map */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.4em]">พิกัดและที่ตั้ง</h3>
                {resource.uri && (
                  <a 
                    href={resource.uri} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[10px] font-bold text-[#5a8c91] hover:text-white transition-all flex items-center gap-1 uppercase tracking-widest"
                  >
                    เปิดใน Google Maps <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
              <div className="p-6 bg-white/5 rounded-[2rem] border border-white/5 space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-[#366266]" />
                  <p className="text-slate-200 text-sm">{resource.address}</p>
                </div>
                <div className="aspect-video rounded-2xl overflow-hidden bg-slate-800 relative">
                  {/* Placeholder for Map */}
                  <img 
                    src={`https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=800`} 
                    className="w-full h-full object-cover opacity-50 grayscale"
                    alt="Map placeholder"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-[#366266] text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest shadow-2xl flex items-center gap-2">
                      <Navigation className="w-4 h-4" />
                      ดูพิกัดจริง
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Owner Info */}
            {resource.owner && (
              <div className="p-8 bg-white/5 rounded-[2rem] border border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img src={resource.owner.avatar} className="w-16 h-16 rounded-full border-2 border-[#366266]" alt={resource.owner.name} />
                  <div>
                    <p className="text-white font-bold">{resource.owner.name}</p>
                    <div className="flex items-center gap-1 text-yellow-500">
                      <Star className="w-3 h-3 fill-current" />
                      <span className="text-[10px] font-bold">{resource.owner.rating}</span>
                    </div>
                  </div>
                </div>
                <button className="px-6 py-3 bg-white text-black text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-slate-200 transition-all">
                  ติดต่อเจ้าของ
                </button>
              </div>
            )}

            {/* Action Button */}
            <div className="pt-8">
              <button className="w-full py-6 bg-[#366266] hover:bg-[#4a7a7e] text-white font-bold text-sm uppercase tracking-[0.4em] rounded-[2rem] shadow-2xl shadow-[#366266]/20 transition-all active:scale-95 flex items-center justify-center gap-3">
                <Calendar className="w-5 h-5" />
                จองพื้นที่ถ่ายทำ
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default LocationDetailModal;
