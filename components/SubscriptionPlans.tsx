
import React from 'react';
import { Check, X } from 'lucide-react';
import { SubscriptionPlan } from '../types';

const PLANS: SubscriptionPlan[] = [
  {
    id: 'basic',
    name: "Starter Host",
    price: "฿0",
    period: "ตลอดชีพ",
    features: [
      "ลงประกาศได้สูงสุด 2 สถานที่",
      "ระบบจัดการข้อมูลพื้นฐาน",
      "รับข้อความสอบถามเบื้องต้น",
      "แสดงผลในหน้าค้นหาปกติ"
    ]
  },
  {
    id: 'pro',
    name: "Pro Owner",
    price: "฿490",
    period: "เดือน",
    isPopular: true,
    features: [
      "ลงประกาศได้ไม่จำกัดจำนวน",
      "ดันประกาศอยู่อันดับต้น (Top Rank)",
      "ระบบแชทสดกับทีมงานกองถ่าย",
      "สถิติการเข้าชมเชิงลึก (Analytics)",
      "ระบบจัดการปฏิทินการจอง"
    ]
  },
  {
    id: 'studio',
    name: "Studio Hub",
    price: "฿2,400",
    period: "ปี",
    features: [
      "เครื่องหมายยืนยันตัวตน (Verified)",
      "จัดการได้หลายสาขาในบัญชีเดียว",
      "บริการถ่ายภาพสถานที่ระดับพรีเมียม",
      "ประกันภัยความเสียหายพื้นที่",
      "ผู้ช่วยส่วนตัวดูแลการจอง 24/7"
    ]
  }
];

interface Props {
  onClose: () => void;
}

const SubscriptionPlans: React.FC<Props> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-[#0d1216]/90 backdrop-blur-md">
      <div className="w-full max-w-5xl glass rounded-[3rem] border-white/5 overflow-hidden shadow-2xl relative">
        <button onClick={onClose} className="absolute top-8 right-8 text-slate-500 hover:text-white transition-all z-20">
          <X className="w-8 h-8" />
        </button>

        <div className="p-12 md:p-20 max-h-[90vh] overflow-y-auto">
          <div className="text-center mb-16 space-y-6">
            <h2 className="text-4xl md:text-6xl font-serif font-black text-white italic tracking-tight">
              ยกระดับ <span className="text-[#366266]">การจัดการพื้นที่</span> ของคุณ
            </h2>
            <p className="text-slate-400 font-medium max-w-2xl mx-auto">
              เลือกแผนสมาชิกเพื่อเพิ่มโอกาสในการถูกจอง และจัดการสตูดิโอของคุณได้อย่างมืออาชีพ พร้อมฟีเจอร์เสริมที่ตอบโจทย์ผู้ให้เช่าโดยเฉพาะ
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PLANS.map((plan) => (
              <div 
                key={plan.id}
                className={`relative p-10 rounded-[2.5rem] border-2 transition-all flex flex-col ${
                  plan.isPopular 
                  ? 'bg-[#366266]/10 border-[#366266] shadow-xl shadow-[#366266]/5 scale-105 z-10' 
                  : 'bg-white/5 border-white/5 hover:border-white/10'
                }`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#366266] text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg whitespace-nowrap">
                    คุ้มค่าที่สุดสำหรับเจ้าของพื้นที่
                  </div>
                )}
                
                <div className="mb-10">
                  <h3 className="text-white font-bold text-xl uppercase tracking-tighter mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-white">{plan.price}</span>
                    <span className="text-slate-500 text-sm font-bold">/ {plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-12 flex-1">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-300 font-medium">
                      <Check className="w-4 h-4 text-[#366266] shrink-0 mt-0.5" />
                      {feat}
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-4 rounded-2xl font-bold text-[11px] uppercase tracking-widest transition-all ${
                  plan.isPopular 
                  ? 'bg-[#366266] text-white hover:bg-[#4a7a7e] shadow-lg shadow-[#366266]/20' 
                  : 'bg-white/10 text-white hover:bg-white/20'
                }`}>
                  เลือกแผนนี้
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPlans;
