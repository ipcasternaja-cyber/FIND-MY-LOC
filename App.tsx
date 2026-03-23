
import React, { useState } from 'react';
import { Loader2, Sparkles, Navigation, ArrowLeft, ChevronRight } from 'lucide-react';
import Header from './components/Header';
import ResourceCard from './components/LocationCard';
import ReelsFeed from './components/ReelsFeed';
import SubscriptionPlans from './components/SubscriptionPlans';
import AuthModal from './components/AuthModal';
import LocationDetailModal from './components/LocationDetailModal';
import Logo from './components/Logo';
import { searchResources } from './services/geminiService';
import { Resource, UserLocation, ResourceType, ViewMode } from './types';
import { AuthProvider } from './context/AuthContext';

const FEATURED_RESOURCES: Resource[] = [
  {
    id: '1',
    type: 'location',
    transactionType: 'rent',
    price: '฿12,000 / วัน',
    name: 'โกดังลอฟท์สไตล์อินดัสเทรียล',
    description: 'พื้นที่โกดังร้างสไตล์โมเดิร์น ย่านสมุทรปราการ เพดานสูง โปร่งแสง เหมาะสำหรับถ่าย MV และโฆษณา',
    address: 'ย่านสำโรง, สมุทรปราการ',
    tags: ['Industrial', 'Modern', 'Loft'],
    imageUrl: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1200',
    rating: 4.8,
    distance: '1.2 กม.',
    capacity: '100 - 150 คน',
    rooms: ['โถงโกดังหลัก 500 ตรม.', 'ห้องพักนักแสดง 2 ห้อง', 'ห้องน้ำ 4 ห้อง', 'โซนจอดรถบรรทุก'],
    amenities: ['ไฟ 3 เฟส', 'แอร์เคลื่อนที่', 'Wi-Fi ความเร็วสูง', 'บันไดเหล็กสไตล์ Loft'],
    owner: {
      id: 'owner-1',
      name: 'คุณสมชาย โลเคชั่น',
      avatar: 'https://i.pravatar.cc/150?u=owner-1',
      rating: 4.9,
      verified: true,
      description: 'ผู้เชี่ยวชาญด้านการจัดหาโกดังและพื้นที่อุตสาหกรรมสำหรับการถ่ายทำภาพยนตร์และโฆษณา ประสบการณ์กว่า 10 ปี',
      locationsCount: 15
    }
  },
  {
    id: '2',
    type: 'studio',
    transactionType: 'rent',
    price: '฿8,500 / วัน',
    name: 'นีออนไซเบอร์ สตูดิโอ',
    description: 'สตูดิโอจัดเต็มระบบไฟ RGB และฉากสไตล์ Cyberpunk พร้อมห้องแต่งตัวและแอร์ส่วนตัว',
    address: 'รัชดา, กรุงเทพฯ',
    tags: ['Cyberpunk', 'Neon', 'Indoor'],
    imageUrl: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&q=80&w=1200',
    rating: 4.9,
    distance: '4.5 กม.',
    capacity: '30 - 50 คน',
    rooms: ['สตูดิโอไฟนีออน', 'ห้องควบคุมระบบไฟ', 'ห้องแต่งตัวกระจกไฟ'],
    amenities: ['ระบบไฟ RGB DMX', 'ควันเทียม (Smoke Machine)', 'แอร์ 24 ชม.', 'ฉากหลังเปลี่ยนสีได้'],
    owner: {
      id: 'owner-2',
      name: 'Cyber Studio Group',
      avatar: 'https://i.pravatar.cc/150?u=owner-2',
      rating: 4.8,
      verified: true,
      description: 'สตูดิโอสมัยใหม่ที่เน้นเทคโนโลยี แสง สี และความล้ำสมัย รองรับงานโปรดักชั่นทุกรูปแบบ',
      locationsCount: 5
    }
  },
  {
    id: '3',
    type: 'location',
    transactionType: 'rent',
    price: '฿15,000 / วัน',
    name: 'เมดิเตอร์เรเนียน วิลล่า',
    description: 'บ้านพักสไตล์ยุโรปริมน้ำ บรรยากาศอบอุ่น แสงธรรมชาติสวยตลอดทั้งวัน เหมาะสำหรับงาน Pre-wedding',
    address: 'นครปฐม',
    tags: ['Elegant', 'Natural Light', 'Villa'],
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
    rating: 4.7,
    distance: '32 กม.',
    capacity: '50 - 80 คน',
    rooms: ['ห้องรับแขกสไตล์ยุโรป', 'ระเบียงริมน้ำ', 'สวนดอกไม้สไตล์อังกฤษ', 'ห้องนอนมาสเตอร์'],
    amenities: ['แสงธรรมชาติ 360 องศา', 'ที่จอดรถ 15 คัน', 'ครัวสไตล์ตะวันตก', 'สระว่ายน้ำ'],
    owner: {
      id: 'owner-3',
      name: 'Baan Suan Villa',
      avatar: 'https://i.pravatar.cc/150?u=owner-3',
      rating: 4.7,
      verified: true,
      description: 'บริการบ้านพักและวิลล่าหรูสำหรับการถ่ายทำและจัดงานอีเว้นท์ บรรยากาศธรรมชาติที่หาได้ยาก',
      locationsCount: 8
    }
  },
  {
    id: '4',
    type: 'studio',
    transactionType: 'rent',
    price: '฿6,000 / วัน',
    name: 'มินิมอล ไวท์ สเปซ',
    description: 'สตูดิโอสีขาวล้วน สไตล์มินิมอล แสงธรรมชาติเข้าถึง 100% เหมาะสำหรับถ่ายแฟชั่นและสินค้า',
    address: 'อารีย์, กรุงเทพฯ',
    tags: ['Minimalist', 'White', 'Fashion'],
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200',
    rating: 4.6,
    distance: '2.8 กม.',
    capacity: '20 - 40 คน',
    rooms: ['สตูดิโอหลัก', 'โซนพักผ่อน', 'ห้องเปลี่ยนชุด'],
    amenities: ['แสงธรรมชาติ', 'ราวแขวนผ้า', 'เตารีดไอน้ำ', 'Wi-Fi'],
    owner: {
      id: 'owner-4',
      name: 'Ari Studio Hub',
      avatar: 'https://i.pravatar.cc/150?u=owner-4',
      rating: 4.5,
      verified: true,
      description: 'เครือข่ายสตูดิโอในย่านอารีย์ เน้นความเรียบง่ายแต่ใช้งานได้จริง',
      locationsCount: 3
    }
  },
  {
    id: '5',
    type: 'location',
    transactionType: 'rent',
    price: '฿25,000 / วัน',
    name: 'คฤหาสน์คลาสสิก ริมเจ้าพระยา',
    description: 'คฤหาสน์เก่าแก่สไตล์โคโลเนียล พร้อมสวนกว้างและวิวแม่น้ำเจ้าพระยา เหมาะสำหรับละครพีเรียด',
    address: 'นนทบุรี',
    tags: ['Classic', 'Colonial', 'Riverview'],
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200',
    rating: 4.9,
    distance: '15 กม.',
    capacity: '200 - 300 คน',
    rooms: ['ห้องโถงใหญ่', 'ห้องรับแขกโบราณ', 'ระเบียงริมน้ำ', 'สวนรอบบ้าน'],
    amenities: ['ที่จอดรถ 50 คัน', 'ห้องเตรียมอาหาร', 'ระบบรักษาความปลอดภัย', 'พื้นที่รับรองแขก'],
    owner: {
      id: 'owner-5',
      name: 'Heritage Locations',
      avatar: 'https://i.pravatar.cc/150?u=owner-5',
      rating: 5.0,
      verified: true,
      description: 'ผู้เชี่ยวชาญด้านสถานที่ประวัติศาสตร์และคฤหาสน์หรูทั่วไทย',
      locationsCount: 12
    }
  },
  {
    id: '6',
    type: 'studio',
    transactionType: 'rent',
    price: '฿18,000 / วัน',
    name: 'สเตจ เอ็กซ์ (Stage X)',
    description: 'สตูดิโอขนาดใหญ่พร้อมระบบ Virtual Production และจอ LED Wall สำหรับงานระดับสากล',
    address: 'บางนา, กรุงเทพฯ',
    tags: ['Virtual Production', 'LED Wall', 'High-Tech'],
    imageUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=1200',
    rating: 5.0,
    distance: '8.2 กม.',
    capacity: '150 - 200 คน',
    rooms: ['สตูดิโอ LED Wall', 'ห้องตัดต่อ Real-time', 'ห้องรับรอง VIP', 'โซนแต่งหน้า'],
    amenities: ['LED Wall 4K', 'Motion Capture', 'ระบบไฟอัจฉริยะ', 'เครื่องปั่นไฟสำรอง'],
    owner: {
      id: 'owner-6',
      name: 'X-Production Labs',
      avatar: 'https://i.pravatar.cc/150?u=owner-6',
      rating: 4.9,
      verified: true,
      description: 'ผู้นำด้านเทคโนโลยีการถ่ายทำ Virtual Production ในเอเชียตะวันออกเฉียงใต้',
      locationsCount: 2
    }
  },
  {
    id: '5',
    type: 'location',
    transactionType: 'rent',
    price: '฿25,000 / วัน',
    name: 'คฤหาสน์หรูริมน้ำเจ้าพระยา',
    description: 'บ้านพักตากอากาศสไตล์คลาสสิก พื้นที่กว้างขวาง สวนสวยริมแม่น้ำเจ้าพระยา เหมาะสำหรับถ่ายละครและภาพยนตร์',
    address: 'นนทบุรี',
    tags: ['Luxury', 'Riverfront', 'Classic'],
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200',
    rating: 4.9,
    distance: '15 กม.',
    capacity: '150 - 200 คน',
    rooms: ['ห้องโถงรับแขกขนาดใหญ่', 'ห้องรับประทานอาหารหรู', 'สวนริมน้ำ', 'สระว่ายน้ำ'],
    amenities: ['ที่จอดรถ 30 คัน', 'ครัวไทย-ฝรั่ง', 'ห้องน้ำ 8 ห้อง', 'ระบบรักษาความปลอดภัย'],
    owner: {
      id: 'owner-5',
      name: 'Riverfront Estates',
      avatar: 'https://i.pravatar.cc/150?u=owner-5',
      rating: 4.9,
      verified: true,
      description: 'ผู้ให้บริการสถานที่ถ่ายทำระดับพรีเมียม เน้นความหรูหราและเป็นส่วนตัว',
      locationsCount: 12
    }
  },
  {
    id: '6',
    type: 'studio',
    transactionType: 'rent',
    price: '฿45,000 / วัน',
    name: 'Stage X Virtual Production',
    description: 'สตูดิโอ Virtual Production ที่ทันสมัยที่สุด พร้อมจอ LED ขนาดใหญ่และระบบ Tracking แม่นยำ เหมาะสำหรับงานโฆษณาและภาพยนตร์ไซไฟ',
    address: 'ห้วยขวาง, กรุงเทพฯ',
    tags: ['Virtual Studio', 'LED Wall', 'High-Tech'],
    imageUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=1200',
    rating: 4.9,
    distance: '5.2 กม.',
    capacity: '80 - 120 คน',
    rooms: ['Virtual Stage', 'ห้องควบคุมเทคนิค', 'ห้องตัดต่อสด', 'VIP Lounge'],
    amenities: ['จอ LED 4K', 'ระบบ Mo-Cap', 'เซิร์ฟเวอร์ประมวลผลสูง', 'ไฟสตูดิโอครบวงจร'],
    owner: {
      id: 'owner-6',
      name: 'TechStage Thailand',
      avatar: 'https://i.pravatar.cc/150?u=owner-6',
      rating: 4.9,
      verified: true,
      description: 'ผู้นำด้านเทคโนโลยี Virtual Production ในประเทศไทย',
      locationsCount: 2
    }
  },
  {
    id: '7',
    type: 'location',
    transactionType: 'rent',
    price: '฿18,000 / วัน',
    name: 'เดอะ กลาส เฮาส์ สตูดิโอ',
    description: 'สตูดิโอกระจกใสรอบด้าน รับแสงธรรมชาติได้ตลอดทั้งวัน บรรยากาศโปร่งสบาย เหมาะสำหรับงานถ่ายแฟชั่นและ Lookbook',
    address: 'เลียบด่วนรามอินทรา, กรุงเทพฯ',
    tags: ['Natural Light', 'Minimalist', 'Glass House'],
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200',
    rating: 4.7,
    distance: '8.5 กม.',
    capacity: '40 - 60 คน',
    rooms: ['Glass Studio', 'Outdoor Deck', 'Makeup Room'],
    amenities: ['แสงธรรมชาติ 360 องศา', 'แอร์คอนดิชั่น', 'ที่จอดรถ 10 คัน', 'Wi-Fi'],
    owner: {
      id: 'owner-7',
      name: 'Glassy Space',
      avatar: 'https://i.pravatar.cc/150?u=owner-7',
      rating: 4.7,
      verified: true,
      description: 'สตูดิโอที่เน้นความโปร่งและแสงธรรมชาติที่สวยงามที่สุด',
      locationsCount: 4
    }
  },
  {
    id: '8',
    type: 'location',
    transactionType: 'rent',
    price: '฿20,000 / วัน',
    name: 'โอลด์ ทาวน์ เฮอริเทจ เฮาส์',
    description: 'บ้านไม้เก่าแก่อายุกว่า 100 ปี ในย่านเจริญกรุงที่ได้รับการอนุรักษ์อย่างดี บรรยากาศคลาสสิกย้อนยุคที่มีเสน่ห์',
    address: 'เจริญกรุง, กรุงเทพฯ',
    tags: ['Heritage', 'Vintage', 'Classic'],
    imageUrl: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=1200',
    rating: 4.8,
    distance: '3.1 กม.',
    capacity: '30 - 50 คน',
    rooms: ['โถงกลางไม้สัก', 'ระเบียงไม้ฉลุ', 'สวนหย่อมหน้าบ้าน', 'ห้องนอนโบราณ'],
    amenities: ['เฟอร์นิเจอร์วินเทจ', 'พัดลมโบราณ', 'มุมถ่ายภาพย้อนยุค', 'ที่จอดรถ 5 คัน'],
    owner: {
      id: 'owner-8',
      name: 'Heritage Homes',
      avatar: 'https://i.pravatar.cc/150?u=owner-8',
      rating: 4.8,
      verified: true,
      description: 'บ้านประวัติศาสตร์ที่เปิดให้สัมผัสบรรยากาศกรุงเทพฯ ในอดีต',
      locationsCount: 6
    }
  },
  {
    id: '9',
    type: 'location',
    transactionType: 'rent',
    price: '฿15,000 / คืน',
    name: 'นีออน ไซเบอร์พังค์ อัลเล่ย์',
    description: 'ตรอกส่วนตัวที่ตกแต่งด้วยไฟนีออนและป้ายไฟสไตล์ Cyberpunk เหมาะสำหรับมิวสิควิดีโอและงานถ่ายภาพแนวสตรีทล้ำสมัย',
    address: 'เยาวราช, กรุงเทพฯ',
    tags: ['Neon', 'Cyberpunk', 'Urban'],
    imageUrl: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&q=80&w=1200',
    rating: 4.6,
    distance: '2.2 กม.',
    capacity: '20 - 40 คน',
    rooms: ['Cyber Alley', 'Neon Corner', 'Control Room'],
    amenities: ['ไฟนีออนเปลี่ยนสีได้', 'เครื่องทำควัน', 'ระบบเสียงในพื้นที่', 'ที่จอดรถใกล้เคียง'],
    owner: {
      id: 'owner-9',
      name: 'Neon City Studio',
      avatar: 'https://i.pravatar.cc/150?u=owner-9',
      rating: 4.6,
      verified: true,
      description: 'ผู้สร้างสรรค์พื้นที่สไตล์ Cyberpunk ที่สมจริงที่สุดในไทย',
      locationsCount: 3
    }
  },
  {
    id: '10',
    type: 'location',
    transactionType: 'rent',
    price: '฿18,000 / วัน',
    name: 'เซน การ์เดน รีทรีท',
    description: 'สวนสไตล์เซนที่เงียบสงบ พร้อมสระน้ำและศาลาไม้ บรรยากาศเหมือนอยู่ญี่ปุ่น เหมาะสำหรับงานถ่ายโฆษณาสินค้าสุขภาพ',
    address: 'นนทบุรี',
    tags: ['Zen', 'Garden', 'Japanese'],
    imageUrl: 'https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&q=80&w=1200',
    rating: 4.9,
    distance: '18 กม.',
    capacity: '40 - 70 คน',
    rooms: ['Zen Garden', 'Wooden Pavilion', 'Tea Room', 'Stone Path'],
    amenities: ['สวนหินญี่ปุ่น', 'สระปลาคาร์ฟ', 'ห้องชงชา', 'ที่จอดรถ 15 คัน'],
    owner: {
      id: 'owner-10',
      name: 'Zen Spaces',
      avatar: 'https://i.pravatar.cc/150?u=owner-10',
      rating: 4.9,
      verified: true,
      description: 'พื้นที่แห่งความสงบและสุนทรียศาสตร์แบบตะวันออก',
      locationsCount: 5
    }
  }
];

const AppContent: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('explore');
  const [showSubscription, setShowSubscription] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ResourceType>('location');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<{ text: string; resources: Resource[] } | null>(null);
  const [userLoc, setUserLoc] = useState<UserLocation | undefined>(undefined);
  const [locStatus, setLocStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const detectLocation = () => {
    setLocStatus('loading');
    if (!navigator.geolocation) {
      alert("เบราว์เซอร์ของคุณไม่รองรับระบบ GPS");
      setLocStatus('error');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLoc({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
        setLocStatus('success');
      },
      (err) => {
        setLocStatus('error');
        console.error(err);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleSearch = async (e?: React.FormEvent, overrideQuery?: string) => {
    e?.preventDefault();
    const searchQuery = overrideQuery || query;
    if (!searchQuery.trim()) return;
    setLoading(true);
    try {
      const response = await searchResources(searchQuery, activeCategory, userLoc);
      const mappedResources: Resource[] = response.groundingChunks.map((chunk: any, index: number) => ({
        id: `ai-${index}`,
        type: activeCategory,
        transactionType: 'rent',
        price: 'สอบถามที่ Hub',
        name: chunk.maps?.title || chunk.web?.title || "พื้นที่แนะนำ",
        description: "พื้นที่แนะนำจากระบบ AI ที่ตรงกับมู้ดแอนด์โทนที่คุณต้องการ พร้อมรายละเอียดการติดต่อเช่า",
        address: chunk.maps?.uri ? "ดูบนแผนที่" : "ข้อมูลโครงข่ายโปรดักชั่น",
        tags: ['Verified', 'Production Ready'],
        imageUrl: `https://picsum.photos/seed/${index + (searchQuery.length)}/800/600`,
        uri: chunk.maps?.uri || chunk.web?.uri,
        rating: 4.5,
        distance: userLoc ? `${(Math.random() * 10).toFixed(1)} กม.` : undefined,
        capacity: '50 - 100 คน',
        rooms: ['โถงหลัก', 'ห้องรับรอง', 'ห้องน้ำ', 'โซนจอดรถ'],
        amenities: ['Wi-Fi', 'เครื่องปรับอากาศ', 'ที่จอดรถ'],
        owner: {
          id: 'ai-owner',
          name: 'Hub Verified Owner',
          avatar: 'https://i.pravatar.cc/150?u=ai-owner',
          rating: 4.9,
          verified: true,
          description: 'เจ้าของสถานที่ที่ผ่านการตรวจสอบโดยระบบ Hub',
          locationsCount: 1
        }
      }));
      setResults({ text: response.text, resources: mappedResources });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-[#366266] selection:text-white transition-colors duration-500">
      <Header 
        viewMode={viewMode} 
        setViewMode={setViewMode} 
        onOpenSubscription={() => setShowSubscription(true)} 
        onOpenAuth={() => setShowAuth(true)}
      />
      
      {showSubscription && <SubscriptionPlans onClose={() => setShowSubscription(false)} />}
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
      {selectedResource && <LocationDetailModal resource={selectedResource} onClose={() => setSelectedResource(null)} />}

      {viewMode === 'reels' ? (
        <main className="flex-1 pt-0">
          <ReelsFeed 
            locations={[...FEATURED_RESOURCES, ...(results?.resources || [])]} 
            onOpenDetail={setSelectedResource}
          />
        </main>
      ) : (
        <main className="flex-1 flex flex-col items-center pt-40 pb-20">
          <section className="w-full max-w-5xl px-6 text-center mb-32">
            <h2 className="text-6xl md:text-8xl font-serif font-black mb-10 leading-none tracking-tighter text-white italic">
              Simple <span className="text-[#366266] font-normal not-italic">&</span> Pure.
            </h2>
            <p className="text-slate-400 text-lg md:text-xl font-medium max-w-xl mx-auto mb-20 opacity-90 leading-relaxed">
              ค้นหาสถานที่ถ่ายทำด้วยความแม่นยำระดับมืออาชีพ <br/>
              เครื่องมือที่เรียบง่ายเพื่อคนทำงานกองถ่าย
            </p>

            <form onSubmit={(e) => handleSearch(e)} className="max-w-2xl mx-auto space-y-16">
              <div className="flex justify-center gap-16">
                {[
                  { id: 'location', label: 'สถานที่ (LOCATIONS)' },
                  { id: 'studio', label: 'สตูดิโอ (STUDIOS)' }
                ].map(cat => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id as ResourceType)}
                    className={`pb-4 text-[11px] font-bold tracking-[0.2em] transition-all relative ${activeCategory === cat.id ? 'text-white border-b-2 border-[#366266]' : 'text-slate-500 hover:text-slate-300'}`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="relative group">
                <input
                  type="text"
                  placeholder={`ค้นหา${activeCategory === 'location' ? 'สถานที่' : 'สตูดิโอ'}ที่คุณต้องการ...`}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full minimal-input py-6 px-4 text-2xl md:text-4xl font-serif italic text-white placeholder-slate-700 transition-all text-center"
                />
                <button 
                  type="button"
                  onClick={() => handleSearch()}
                  disabled={loading}
                  className="mt-12 flex items-center justify-center gap-3 px-14 py-5 bg-[#366266] hover:bg-[#4a7a7e] text-white font-bold text-xs uppercase tracking-widest rounded-full mx-auto shadow-xl shadow-[#366266]/10 transition-all active:scale-95 disabled:opacity-50"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  {loading ? 'กำลังค้นหา...' : 'เริ่มการค้นหา'}
                </button>
              </div>

              <button
                type="button"
                onClick={detectLocation}
                className={`text-[10px] font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 mx-auto ${locStatus === 'success' ? 'text-[#5a8c91]' : 'text-slate-500 hover:text-white'}`}
              >
                <Navigation className="w-3.5 h-3.5" />
                {locStatus === 'loading' ? 'กำลังระบุพิกัด...' : locStatus === 'success' ? 'ใช้งาน GPS แล้ว' : 'ใช้ตำแหน่งปัจจุบันของคุณ'}
              </button>
            </form>
          </section>

          <section className="w-full max-w-7xl mx-auto px-6">
            {results ? (
              <div className="space-y-20 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                <div className="flex flex-col items-center gap-6 border-b border-white/5 pb-16 text-center">
                  <div className="flex items-center gap-3 px-4 py-1.5 bg-[#366266]/10 border border-[#366266]/20 rounded-full">
                    <Sparkles className="w-3.5 h-3.5 text-[#5a8c91]" />
                    <span className="text-[10px] font-bold text-[#5a8c91] uppercase tracking-[0.4em]">AI CURATED SELECTION</span>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-4xl md:text-6xl font-serif font-black italic text-white tracking-tight">
                      ผลลัพธ์สำหรับ "{query}"
                    </h3>
                    <p className="text-slate-500 text-sm font-medium max-w-lg mx-auto">
                      เราได้คัดเลือกสถานที่ที่ดีที่สุด {results.resources.length} แห่งที่ตรงกับความต้องการของคุณ
                    </p>
                  </div>

                  <button 
                    onClick={() => {
                      setResults(null);
                      setQuery('');
                    }}
                    className="group relative flex items-center gap-4 px-10 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all duration-500 overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#366266]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <ArrowLeft className="w-4 h-4 text-white group-hover:-translate-x-1 transition-transform duration-300" />
                    <span className="text-[11px] font-bold text-white uppercase tracking-[0.2em] relative z-10">
                      ย้อนกลับไปหน้าแนะนำ (BACK TO EXPLORE)
                    </span>
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                  {results.resources.map((res, idx) => (
                    <div 
                      key={res.id} 
                      className="animate-in fade-in slide-in-from-bottom-12 duration-1000"
                      style={{ animationDelay: `${idx * 100}ms` }}
                    >
                      <ResourceCard 
                        resource={res} 
                        onClick={() => setSelectedResource(res)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-24">
                <div className="flex items-center justify-between border-b border-white/5 pb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-1 h-8 bg-[#366266] rounded-full"></div>
                    <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.4em]">สถานที่แนะนำยอดนิยม (POPULAR)</h3>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                  {FEATURED_RESOURCES.map(res => (
                    <ResourceCard 
                      key={res.id} 
                      resource={res} 
                      onClick={() => setSelectedResource(res)}
                    />
                  ))}
                </div>
              </div>
            )}
          </section>
        </main>
      )}

      {viewMode === 'explore' && (
        <footer className="bg-transparent border-t border-white/5 py-24 px-6 mt-40 text-center">
          <div className="max-w-7xl mx-auto space-y-10 flex flex-col items-center">
            <Logo className="w-24 h-24 mb-4" />
            <p className="text-slate-500 text-[11px] font-bold uppercase tracking-[0.4em]">Minimalist. Fast. Professional.</p>
            <div className="flex justify-center gap-12 text-[11px] font-bold text-slate-500 uppercase tracking-widest">
              <a href="#" className="hover:text-white transition-colors">ความเป็นส่วนตัว</a>
              <a href="#" className="hover:text-white transition-colors">เงื่อนไขการใช้งาน</a>
              <a href="#" className="hover:text-white transition-colors">ติดต่อเรา</a>
            </div>
            <p className="text-slate-600 text-[10px] font-bold uppercase tracking-widest">&copy; {new Date().getFullYear()} THAILAND PRODUCTION NETWORK.</p>
          </div>
        </footer>
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
