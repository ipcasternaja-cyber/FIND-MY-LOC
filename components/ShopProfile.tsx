
import React from 'react';
import { Star, CheckCircle, MapPin, Phone, Mail, Globe, ArrowLeft } from 'lucide-react';
import { Owner } from '../types';

interface ShopProfileProps {
  owner: Owner;
  onBack: () => void;
  onOpenDetail: (res: any) => void;
}

const ShopProfile: React.FC<ShopProfileProps> = ({ owner, onBack, onOpenDetail }) => {
  return (
    <div className="absolute inset-0 bg-[#0d1216] z-50 overflow-y-auto animate-in slide-in-from-right duration-500">
      {/* Header Image / Cover */}
      <div className="relative h-48 bg-gradient-to-r from-[#366266] to-[#1e293b]">
        <button 
          onClick={onBack}
          className="absolute top-6 left-6 w-10 h-10 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/40 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>

      {/* Profile Info */}
      <div className="px-6 -mt-12 pb-20">
        <div className="flex items-end justify-between mb-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-2xl border-4 border-[#0d1216] overflow-hidden bg-slate-800 shadow-xl">
              <img src={owner.avatar} alt={owner.name} className="w-full h-full object-cover" />
            </div>
            {owner.verified && (
              <div className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full p-1 border-2 border-[#0d1216]">
                <CheckCircle className="w-3 h-3 text-white fill-current" />
              </div>
            )}
          </div>
          <div className="flex gap-3 pb-2">
            <button className="px-6 py-2.5 bg-[#366266] text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-[#4a7a7e] transition-all">
              ติดต่อเช่า
            </button>
            <button className="w-10 h-10 border border-white/10 rounded-xl flex items-center justify-center text-white hover:bg-white/5 transition-all">
              <Phone className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="space-y-1 mb-8">
          <h1 className="text-2xl font-serif font-black text-white italic flex items-center gap-2">
            {owner.name}
          </h1>
          <div className="flex items-center gap-4 text-slate-400 text-xs font-bold uppercase tracking-widest">
            <span className="flex items-center gap-1 text-yellow-500">
              <Star className="w-3 h-3 fill-current" /> {owner.rating}
            </span>
            <span>{owner.locationsCount} สถานที่</span>
            <span>Verified Partner</span>
          </div>
        </div>

        <div className="bg-white/5 rounded-2xl p-6 border border-white/5 mb-8">
          <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-3">เกี่ยวกับเรา</h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            {owner.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 mb-8">
          <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5">
            <div className="w-10 h-10 rounded-lg bg-[#366266]/20 flex items-center justify-center text-[#5a8c91]">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">อีเมล</p>
              <p className="text-white text-sm">contact@productionhub.th</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5">
            <div className="w-10 h-10 rounded-lg bg-[#366266]/20 flex items-center justify-center text-[#5a8c91]">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">เว็บไซต์</p>
              <p className="text-white text-sm">www.productionhub.th</p>
            </div>
          </div>
        </div>

        {/* Featured Locations of this owner */}
        <div className="space-y-6">
          <h3 className="text-[11px] font-bold text-white uppercase tracking-[0.3em] border-b border-white/5 pb-4">สถานที่ทั้งหมด</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { id: 'sub-1', name: 'Main Hall A', seed: 'architecture', description: 'โถงหลักขนาดใหญ่ เพดานสูง เหมาะสำหรับงานเลี้ยงและกองถ่ายภาพยนตร์', tags: ['Modern', 'HighCeiling', 'Spacious'] },
              { id: 'sub-2', name: 'Studio Zone B', seed: 'studio', description: 'สตูดิโอพร้อมระบบไฟมาตรฐาน และฉาก Green Screen', tags: ['Professional', 'Lighting', 'Studio'] },
              { id: 'sub-3', name: 'Outdoor Garden', seed: 'nature', description: 'สวนสไตล์ยุโรป บรรยากาศร่มรื่น เหมาะสำหรับงานแต่งงานและถ่ายพรีเวดดิ้ง', tags: ['Nature', 'European', 'Outdoor'] },
              { id: 'sub-4', name: 'Rooftop Deck', seed: 'city', description: 'ดาดฟ้าวิวเมือง 360 องศา เห็นเส้นขอบฟ้ากรุงเทพฯ ชัดเจน', tags: ['CityView', 'Rooftop', 'Sunset'] },
              { id: 'sub-5', name: 'Industrial Loft', seed: 'loft', description: 'พื้นที่สไตล์ลอฟท์ ดิบเท่ เหมาะสำหรับงานแฟชั่นและถ่ายโฆษณา', tags: ['Industrial', 'Loft', 'Fashion'] },
              { id: 'sub-6', name: 'Minimalist Room', seed: 'interior', description: 'ห้องพักสไตล์มินิมอล แสงธรรมชาติเข้าถึงตลอดทั้งวัน', tags: ['Minimalist', 'NaturalLight', 'Clean'] }
            ].map((loc) => (
              <div 
                key={loc.id} 
                className="group cursor-pointer"
                onClick={() => onOpenDetail({
                  id: loc.id,
                  name: loc.name,
                  type: 'location',
                  transactionType: 'rent',
                  price: 'สอบถามที่ Hub',
                  address: 'พื้นที่ในโครงการ ' + owner.name,
                  imageUrl: `https://picsum.photos/seed/${loc.seed}/800/1000`,
                  rating: 4.8,
                  reviews: 12,
                  tags: loc.tags,
                  description: loc.description,
                  owner: owner
                })}
              >
                <div className="aspect-[4/5] rounded-xl overflow-hidden mb-2 relative border border-white/5">
                  <img 
                    src={`https://picsum.photos/seed/${loc.seed}/400/500`} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
                    alt={loc.name}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-white text-[10px] font-bold uppercase tracking-widest truncate">{loc.name}</p>
                    <p className="text-[#5a8c91] text-[8px] font-bold uppercase tracking-widest">Available Now</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopProfile;
