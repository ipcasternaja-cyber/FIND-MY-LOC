
import React from 'react';
import { MapPin, ChevronRight } from 'lucide-react';
import { Resource } from '../types';

interface ResourceCardProps {
  resource: Resource;
  onClick?: () => void;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ resource, onClick }) => {
  return (
    <div className="group flex flex-col gap-6 cursor-pointer" onClick={onClick}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[3rem] bg-slate-900 border border-white/5 shadow-lg shadow-black/20">
        <img 
          src={resource.imageUrl} 
          alt={resource.name}
          className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="absolute bottom-8 left-8 right-8 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onClick?.();
            }}
            className="w-full py-4 bg-white text-black font-bold text-[10px] uppercase tracking-widest rounded-full shadow-2xl flex items-center justify-center gap-2"
          >
            ดูรายละเอียดพื้นที่ <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="absolute top-6 left-6">
          <span className="glass px-4 py-1.5 rounded-full text-[9px] font-bold text-white uppercase tracking-[0.2em] border border-white/10">
            {resource.type === 'location' ? 'สถานที่' : 'สตูดิโอ'}
          </span>
        </div>
      </div>
      
      <div className="px-2 space-y-2">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-2xl font-serif font-black text-white italic group-hover:text-[#366266] transition-colors line-clamp-1">
            {resource.name}
          </h3>
          <span className="text-[10px] font-bold text-[#5a8c91] uppercase tracking-widest whitespace-nowrap">{resource.price}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
          <MapPin className="w-3 h-3 text-[#366266]" />
          {resource.address}
        </div>
      </div>
    </div>
  );
};

export default ResourceCard;
