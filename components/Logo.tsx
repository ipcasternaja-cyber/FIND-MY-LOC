
import React from 'react';

interface LogoProps {
  className?: string;
  iconColor?: string;
  textColorWhite?: string;
  textColorTeal?: string;
}

const Logo: React.FC<LogoProps> = ({ 
  className = "", 
  iconColor = "#366266", 
  textColorWhite = "#ffffff", 
  textColorTeal = "#366266" 
}) => {
  return (
    <div className={`flex items-center gap-4 select-none ${className}`} style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Camera Icon in Rounded Box */}
      <div className="w-14 h-14 rounded-2xl border-2 flex items-center justify-center transition-all group-hover:border-white/20" style={{ borderColor: `${iconColor}40` }}>
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
          <path 
            d="M30 35 H42 L46 30 H54 L58 35 H70 C72.2 35 74 36.8 74 39 V65 C74 67.2 72.2 69 70 69 H30 C27.8 69 26 67.2 26 65 V39 C26 36.8 27.8 35 30 35 Z" 
            stroke={iconColor} 
            strokeWidth="5" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
          <circle cx="50" cy="52" r="10" stroke={iconColor} strokeWidth="5" />
          <circle cx="50" cy="52" r="3" fill={iconColor} />
        </svg>
      </div>

      {/* Text Branding */}
      <div className="flex flex-col justify-center">
        <div className="flex items-baseline leading-none">
          <span className="text-2xl font-[900] tracking-[-0.02em]" style={{ color: textColorWhite }}>FIND MY</span>
          <span className="text-2xl font-[900] tracking-[-0.02em] ml-1.5" style={{ color: textColorTeal }}>LOC</span>
        </div>
        <div className="mt-1">
          <span className="text-[9px] font-[800] tracking-[0.45em] uppercase" style={{ color: `${textColorTeal}cc` }}>
            FAST FIND
          </span>
        </div>
      </div>
    </div>
  );
};

export default Logo;
