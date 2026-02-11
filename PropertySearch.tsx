
import React, { useState, useMemo } from 'react';
import { MOCK_PROPERTIES, DELHI_NEIGHBORHOODS, TOP_CITIES } from '../constants';
import { Property } from '../types';
import { Search, MapPin, Info, ChevronLeft, CheckCircle2, BadgeCheck, ChevronRight, Calendar, Timer, AlertCircle, Save, Filter, X, Building2, TrainFront, Plane, HeartPulse, ShoppingBag, Zap, ShieldCheck, PlayCircle, Eye, BoxSelect } from 'lucide-react';

const ImageCarousel: React.FC<{ images: string[]; hasTour?: boolean; onTourClick?: () => void; className?: string; indicatorColor?: string }> = ({ images, hasTour, onTourClick, className, indicatorColor = "bg-white" }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Create virtual tour "slide" at the end if available
  const totalSlides = hasTour ? images.length + 1 : images.length;
  const isTourSlide = hasTour && currentIndex === images.length;

  const scroll = (direction: 'next' | 'prev') => {
    if (direction === 'next') setCurrentIndex(prev => (prev + 1) % totalSlides);
    else setCurrentIndex(prev => (prev - 1 + totalSlides) % totalSlides);
  };
  
  return (
    <div className={`relative group ${className} overflow-hidden`}>
      <div className="w-full h-full flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
        {images.map((img, i) => (
          <div key={i} className="w-full h-full shrink-0">
            <img src={img} className="w-full h-full object-cover" alt={`img-${i}`} />
          </div>
        ))}
        {hasTour && (
          <div className="w-full h-full shrink-0 bg-black flex flex-col items-center justify-center p-8 text-center">
            <div className="w-24 h-24 bg-white/10 backdrop-blur-xl border-4 border-white rounded-full flex items-center justify-center mb-6 shadow-2xl animate-pulse">
              <PlayCircle size={60} className="text-white" />
            </div>
            <h4 className="text-2xl font-black text-white uppercase tracking-tighter mb-2 italic">Virtual Walkthrough</h4>
            <p className="text-[10px] text-white/60 font-black uppercase tracking-widest mb-8 max-w-[200px]">360° Immersive tour of the property areas</p>
            <button 
              onClick={(e) => { e.stopPropagation(); onTourClick?.(); }}
              className="px-8 py-4 bg-[#FFDE59] text-black border-4 border-black rounded-2xl font-black uppercase text-xs shadow-[6px_6px_0px_0px_rgba(255,255,255,0.2)] active:translate-x-1 active:translate-y-1 transition-all"
            >
              Launch Tour Now
            </button>
          </div>
        )}
      </div>

      <button onClick={(e) => { e.stopPropagation(); scroll('prev'); }} className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-black/40 backdrop-blur-md rounded-full text-white border-2 border-white/20 opacity-0 group-hover:opacity-100 transition-opacity z-20"><ChevronLeft size={20} /></button>
      <button onClick={(e) => { e.stopPropagation(); scroll('next'); }} className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-black/40 backdrop-blur-md rounded-full text-white border-2 border-white/20 opacity-0 group-hover:opacity-100 transition-opacity z-20"><ChevronRight size={20} /></button>
      
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 px-3 py-1.5 bg-black/30 backdrop-blur-sm rounded-full z-20">
        {Array.from({ length: totalSlides }).map((_, i) => (
          <div key={i} className={`flex items-center justify-center transition-all ${i === currentIndex ? 'scale-110' : 'opacity-60'}`}>
            {i === images.length && hasTour ? (
              <BoxSelect size={12} className={i === currentIndex ? "text-[#FFDE59]" : "text-white"} />
            ) : (
              <div className={`w-1.5 h-1.5 rounded-full ${i === currentIndex ? `${indicatorColor}` : 'bg-white'}`} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

interface FilterState {
  city: string;
  localities: string[];
  gender: 'All' | 'Boys' | 'Girls' | 'Co-Ed';
  budget: number;
  metro: boolean;
  airport: boolean;
  hospital: boolean;
  market: boolean;
}

interface PropertySearchProps {
  onBookingConfirmed: (property: Property, date: string, time: string) => void;
}

const PropertySearch: React.FC<PropertySearchProps> = ({ onBookingConfirmed }) => {
  const [selected, setSelected] = useState<Property | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isBooking, setIsBooking] = useState(false);
  const [showVirtualTour, setShowVirtualTour] = useState(false);
  const [bookingData, setBookingData] = useState({ date: '', time: '' });
  const [showSuccess, setShowSuccess] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [filters, setFilters] = useState<FilterState>({
    city: 'Delhi',
    localities: [],
    gender: 'All',
    budget: 30000,
    metro: false,
    airport: false,
    hospital: false,
    market: false,
  });

  const filteredProperties = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    return MOCK_PROPERTIES.filter(prop => {
      const matchesSearch = !term || prop.location.toLowerCase().includes(term) || prop.name.toLowerCase().includes(term);
      const matchesCity = filters.city === 'All' || prop.city === filters.city;
      const matchesGender = filters.gender === 'All' || prop.type === filters.gender;
      const matchesBudget = prop.price <= filters.budget;
      const matchesLocalities = filters.localities.length === 0 || filters.localities.includes(prop.location);
      
      const matchesMetro = !filters.metro || prop.hasMetro;
      const matchesAirport = !filters.airport || prop.hasAirport;
      const matchesHospital = !filters.hospital || prop.hasHospital;
      const matchesMarket = !filters.market || prop.hasMarket;

      return matchesSearch && matchesCity && matchesGender && matchesBudget && matchesLocalities && matchesMetro && matchesAirport && matchesHospital && matchesMarket;
    });
  }, [searchTerm, filters]);

  const handleBookVisit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingData.date || !bookingData.time) return;
    onBookingConfirmed(selected!, bookingData.date, bookingData.time);
    setShowSuccess(true);
  };

  const VirtualTourModal = () => {
    if (!selected?.virtualTourUrl) return null;
    return (
      <div className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 animate-in zoom-in-95 fade-in duration-300">
        <div className="bg-white border-4 border-black rounded-[3rem] w-full max-w-2xl shadow-[12px_12px_0px_0px_rgba(76,201,240,1)] overflow-hidden relative">
          <div className="bg-[#4CC9F0] p-6 flex justify-between items-center border-b-4 border-black">
            <div className="flex items-center gap-3">
               <Eye size={24} strokeWidth={3} className="text-black" />
               <h4 className="text-xl font-black uppercase tracking-tighter italic text-black">Live Walkthrough</h4>
            </div>
            <button onClick={() => setShowVirtualTour(false)} className="p-2 border-2 border-black rounded-xl bg-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all">
              <X size={20} strokeWidth={3} />
            </button>
          </div>
          <div className="aspect-video w-full bg-black flex items-center justify-center relative">
            <iframe 
              src={selected.virtualTourUrl} 
              className="w-full h-full border-none"
              title="Virtual Tour"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            />
          </div>
          <div className="p-6 bg-[#EBF1FF] flex items-center gap-3 border-t-2 border-black border-dashed">
             <div className="p-2 bg-white border-2 border-black rounded-lg">
                <BoxSelect size={18} className="text-[#4361EE]" />
             </div>
             <p className="text-[10px] font-black uppercase text-black">Immersive 360° View: Swipe/Drag within the frame to explore common areas.</p>
          </div>
        </div>
      </div>
    );
  };

  const FilterModal = () => (
    <div className="fixed inset-0 z-[120] bg-black/90 backdrop-blur-md flex items-end sm:items-center justify-center animate-in fade-in duration-300">
      <div className="bg-white border-t-4 sm:border-4 border-black rounded-t-[3rem] sm:rounded-[3rem] w-full max-w-md shadow-[0px_-10px_0px_0px_rgba(255,170,0,1)] sm:shadow-[12px_12px_0px_0px_rgba(255,170,0,1)] overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-8 border-b-4 border-black bg-[#FFDE59] flex justify-between items-center">
          <h3 className="text-3xl font-black uppercase tracking-tighter italic text-black">Tune Search</h3>
          <button onClick={() => setIsFilterOpen(false)} className="p-2 border-2 border-black rounded-xl bg-white active:translate-x-0.5 active:translate-y-0.5 transition-all">
            <X size={24} strokeWidth={3} />
          </button>
        </div>
        
        <div className="p-8 overflow-y-auto custom-scrollbar space-y-10 text-left">
          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block border-b-2 border-slate-100 pb-2">Proximity Filters</label>
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setFilters({...filters, metro: !filters.metro})} 
                className={`p-4 border-4 border-black rounded-2xl flex flex-col items-center justify-center gap-2 transition-all active:scale-95 ${filters.metro ? 'bg-[#4361EE] text-white shadow-none translate-x-1 translate-y-1' : 'bg-white text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'}`}
              >
                <div className={`p-2 rounded-lg border-2 border-black ${filters.metro ? 'bg-white text-black' : 'bg-slate-100'}`}>
                  <TrainFront size={24} strokeWidth={3} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-tighter">Near Metro</span>
              </button>
              
              <button 
                onClick={() => setFilters({...filters, market: !filters.market})} 
                className={`p-4 border-4 border-black rounded-2xl flex flex-col items-center justify-center gap-2 transition-all active:scale-95 ${filters.market ? 'bg-[#FFDE59] text-black shadow-none translate-x-1 translate-y-1' : 'bg-white text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'}`}
              >
                <div className={`p-2 rounded-lg border-2 border-black ${filters.market ? 'bg-white text-black' : 'bg-slate-100'}`}>
                  <ShoppingBag size={24} strokeWidth={3} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-tighter">Near Market</span>
              </button>
              
              <button 
                onClick={() => setFilters({...filters, hospital: !filters.hospital})} 
                className={`p-4 border-4 border-black rounded-2xl flex flex-col items-center justify-center gap-2 transition-all active:scale-95 ${filters.hospital ? 'bg-[#FF6B6B] text-white shadow-none translate-x-1 translate-y-1' : 'bg-white text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'}`}
              >
                <div className={`p-2 rounded-lg border-2 border-black ${filters.hospital ? 'bg-white text-black' : 'bg-slate-100'}`}>
                  <HeartPulse size={24} strokeWidth={3} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-tighter">Near Hospital</span>
              </button>
              
              <button 
                onClick={() => setFilters({...filters, airport: !filters.airport})} 
                className={`p-4 border-4 border-black rounded-2xl flex flex-col items-center justify-center gap-2 transition-all active:scale-95 ${filters.airport ? 'bg-black text-white shadow-none translate-x-1 translate-y-1' : 'bg-white text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'}`}
              >
                <div className={`p-2 rounded-lg border-2 border-black ${filters.airport ? 'bg-white text-black' : 'bg-slate-100'}`}>
                  <Plane size={24} strokeWidth={3} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-tighter">Near Airport</span>
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Select City</label>
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
              {['All', ...TOP_CITIES].map(city => (
                <button 
                  key={city}
                  onClick={() => setFilters({...filters, city})}
                  className={`flex-shrink-0 px-4 py-2 border-2 border-black rounded-xl font-black text-[10px] uppercase transition-all ${filters.city === city ? 'bg-black text-[#FFDE59]' : 'bg-slate-50 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'}`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Home Type</label>
            <div className="flex gap-2">
              {['All', 'Boys', 'Girls', 'Co-Ed'].map(g => (
                <button 
                  key={g}
                  onClick={() => setFilters({...filters, gender: g as any})}
                  className={`flex-1 py-3 border-2 border-black rounded-xl font-black text-[10px] uppercase transition-all ${filters.gender === g ? 'bg-black text-[#FFDE59]' : 'bg-slate-50 text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'}`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Max Budget (₹)</label>
            <input 
              type="range" min="5000" max="50000" step="1000"
              value={filters.budget}
              onChange={(e) => setFilters({...filters, budget: parseInt(e.target.value)})}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-black"
            />
            <div className="flex justify-between font-black text-xs italic">
              <span>₹5k</span>
              <span className="bg-[#4361EE] text-white px-3 py-1 rounded-lg border-2 border-black">₹{filters.budget.toLocaleString()}</span>
              <span>₹50k</span>
            </div>
          </div>
        </div>

        <div className="p-8 border-t-4 border-black bg-white flex gap-4">
          <button 
            onClick={() => setFilters({ city: 'Delhi', localities: [], gender: 'All', budget: 30000, metro: false, airport: false, hospital: false, market: false })}
            className="flex-1 py-4 border-4 border-black rounded-2xl font-black uppercase text-xs active:translate-x-1 active:translate-y-1 transition-all"
          >
            Reset
          </button>
          <button 
            onClick={() => setIsFilterOpen(false)}
            className="flex-[2] py-4 bg-black text-white border-4 border-black rounded-2xl font-black uppercase text-xs shadow-[4px_4px_0px_0px_rgba(255,222,89,1)] active:translate-x-1 active:translate-y-1 transition-all"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );

  if (showSuccess && selected) {
    return (
      <div className="min-h-screen bg-white p-8 pb-32 flex flex-col items-center justify-center text-center animate-in zoom-in duration-300">
        <div className="w-20 h-20 bg-[#FFDE59] border-4 border-black rounded-[2rem] flex items-center justify-center shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-6">
          <CheckCircle2 size={40} strokeWidth={3} className="text-black" />
        </div>
        <h2 className="text-3xl font-black uppercase tracking-tighter leading-none mb-4 italic">Visit Booked!</h2>
        <div className="bg-slate-50 border-4 border-black p-5 rounded-3xl w-full space-y-3 mb-8">
          <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Booking Summary</p>
          <div className="flex justify-between items-center border-b-2 border-black border-dashed pb-2">
            <span className="font-black uppercase text-[10px]">Home</span>
            <span className="font-black text-[#4361EE] uppercase text-[10px]">{selected.name}</span>
          </div>
          <div className="flex justify-between items-center border-b-2 border-black border-dashed pb-2">
            <span className="font-black uppercase text-[10px]">Schedule</span>
            <span className="font-black uppercase text-[10px]">{bookingData.date} @ {bookingData.time}</span>
          </div>
          <div className="bg-[#FF6B6B] p-3 rounded-xl border-2 border-black text-white flex items-start gap-3 text-left">
            <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
            <p className="text-[9px] font-black uppercase leading-relaxed">Identity: Please carry your National ID Card for verification.</p>
          </div>
        </div>
        <button 
          onClick={() => { setShowSuccess(false); setIsBooking(false); setSelected(null); }}
          className="w-full py-5 bg-black text-white border-4 border-black rounded-2xl font-black uppercase text-sm shadow-[6px_6px_0px_0px_rgba(76,201,240,1)] active:translate-x-1 active:translate-y-1 transition-all"
        >
          Return to List
        </button>
      </div>
    );
  }

  if (isBooking && selected) {
    return (
      <div className="min-h-screen bg-white p-8 pb-64 animate-in slide-in-from-right-10 duration-300 overflow-y-auto custom-scrollbar">
        <button onClick={() => setIsBooking(false)} className="mb-8 p-3 border-4 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-white active:translate-x-1 active:translate-y-1 transition-all">
          <ChevronLeft size={22} strokeWidth={3} />
        </button>
        <h2 className="text-4xl font-black uppercase tracking-tighter leading-none mb-2 italic">Confirm Site Visit</h2>
        <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest mb-10">Select date & time for {selected.name}</p>
        
        <form onSubmit={handleBookVisit} className="space-y-8">
          <div className="space-y-6">
            <div className="space-y-1 text-left">
              <label className="text-[10px] font-black uppercase tracking-widest text-black ml-1">Visit Date</label>
              <input required type="date" value={bookingData.date} onChange={e => setBookingData({...bookingData, date: e.target.value})} className="w-full p-5 bg-white border-4 border-black rounded-2xl font-black text-black focus:bg-[#FFDE59] focus:outline-none transition-colors shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]" />
            </div>
            <div className="space-y-1 text-left">
              <label className="text-[10px] font-black uppercase tracking-widest text-black ml-1">Visit Time</label>
              <input required type="time" value={bookingData.time} onChange={e => setBookingData({...bookingData, time: e.target.value})} className="w-full p-5 bg-white border-4 border-black rounded-2xl font-black text-black focus:bg-[#FFDE59] focus:outline-none transition-colors shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]" />
            </div>
          </div>
          
          <button type="submit" className="w-full py-6 bg-[#4361EE] text-white border-4 border-black rounded-[2rem] font-black text-lg shadow-[8px_8px_0px_0px_rgba(255,222,89,1)] active:translate-x-1 active:translate-y-1 transition-all flex items-center justify-center gap-3">
            Confirm & Save Visit
            <Save size={24} strokeWidth={3} />
          </button>
        </form>
      </div>
    );
  }

  if (selected) {
    return (
      <div className="pb-64 bg-white animate-in fade-in slide-in-from-bottom-10 duration-500 overflow-y-auto h-screen custom-scrollbar text-left">
        <div className="relative h-[45vh] border-b-4 border-black">
          <ImageCarousel 
            images={selected.gallery || [selected.imageUrl]} 
            hasTour={!!selected.virtualTourUrl}
            onTourClick={() => setShowVirtualTour(true)}
            className="h-full" 
            indicatorColor="bg-[#FFDE59]" 
          />
          <button onClick={() => setSelected(null)} className="absolute top-6 left-6 p-3 bg-white border-4 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-20 active:translate-x-0.5 active:translate-y-0.5 transition-all"><ChevronLeft size={22} strokeWidth={3} /></button>
        </div>
        <div className="px-8 py-8 space-y-10">
          <div className="flex justify-between items-start">
            <div className="flex-1 pr-4">
              <h2 className="text-3xl font-black text-black uppercase tracking-tighter leading-none mb-2">{selected.name}</h2>
              <p className="flex items-center gap-1 text-black font-black uppercase text-[10px] tracking-widest bg-slate-100 w-fit px-2 py-1 border-2 border-black rounded shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"><MapPin size={12} strokeWidth={3} className="text-[#FF6B6B]" />{selected.location}, {selected.city}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-black text-[#4361EE] italic">₹{selected.price.toLocaleString()}</p>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">MONTHLY</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-black uppercase tracking-widest border-l-4 border-[#FFDE59] pl-3 italic">Connectivity & Hubs</h3>
            <div className="grid grid-cols-2 gap-3">
               <div className={`p-4 border-2 border-black rounded-2xl flex items-center gap-3 transition-opacity ${selected.hasMetro ? 'bg-[#EBF1FF] opacity-100' : 'bg-slate-50 opacity-40'}`}>
                 <TrainFront size={20} className="text-[#4361EE] shrink-0" />
                 <span className="text-[9px] font-black uppercase">{selected.hasMetro ? 'Metro Nearby' : 'No Metro'}</span>
               </div>
               <div className={`p-4 border-2 border-black rounded-2xl flex items-center gap-3 transition-opacity ${selected.hasMarket ? 'bg-[#FFFBEB] opacity-100' : 'bg-slate-50 opacity-40'}`}>
                 <ShoppingBag size={20} className="text-[#FFAA00] shrink-0" />
                 <span className="text-[9px] font-black uppercase">{selected.hasMarket ? 'Market Hub' : 'No Market'}</span>
               </div>
               <div className={`p-4 border-2 border-black rounded-2xl flex items-center gap-3 transition-opacity ${selected.hasHospital ? 'bg-[#FFF5F5] opacity-100' : 'bg-slate-50 opacity-40'}`}>
                 <HeartPulse size={20} className="text-[#FF6B6B] shrink-0" />
                 <span className="text-[9px] font-black uppercase">{selected.hasHospital ? '24/7 Hospital' : 'No Hospital'}</span>
               </div>
               <div className={`p-4 border-2 border-black rounded-2xl flex items-center gap-3 transition-opacity ${selected.hasAirport ? 'bg-slate-100 opacity-100' : 'bg-slate-50 opacity-40'}`}>
                 <Plane size={20} className="text-black shrink-0" />
                 <span className="text-[9px] font-black uppercase">{selected.hasAirport ? 'Airport Close' : 'No Airport'}</span>
               </div>
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t-2 border-black border-dashed">
             <div className="flex items-center gap-3"><ShieldCheck className="text-green-500" size={18} /><p className="text-[10px] font-black uppercase tracking-widest">On-Site Staff Verification available</p></div>
             <div className="flex items-center gap-3"><Zap className="text-[#FFAA00]" size={18} /><p className="text-[10px] font-black uppercase tracking-widest">Instant Booking Confirmation</p></div>
          </div>

          <div className="flex flex-col gap-4">
            {selected.virtualTourUrl && (
              <button 
                onClick={() => setShowVirtualTour(true)}
                className="w-full py-5 bg-[#4CC9F0] text-black border-4 border-black rounded-2xl font-black text-lg shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-3"
              >
                Virtual Tour (360°)
                <PlayCircle size={24} strokeWidth={3} />
              </button>
            )}
            
            <button 
              onClick={() => setIsBooking(true)} 
              className="w-full py-6 bg-black text-white rounded-[2rem] font-black text-xl shadow-[8px_8px_0px_0px_rgba(255,222,89,1)] active:translate-x-1 active:translate-y-1 transition-all flex items-center justify-center gap-3"
            >
              Book Site Visit
              <Calendar size={24} strokeWidth={3} />
            </button>
          </div>
        </div>
        
        {showVirtualTour && <VirtualTourModal />}
      </div>
    );
  }

  return (
    <div className="p-6 pb-64 space-y-8 bg-white min-h-screen overflow-y-auto custom-scrollbar">
      <header className="space-y-6">
        <div className="flex justify-between items-start">
          <h2 className="text-5xl font-black text-black uppercase tracking-tighter leading-[0.85]">Search<br/>Homes</h2>
          <button 
            onClick={() => setIsFilterOpen(true)}
            className="p-4 bg-black text-[#FFDE59] border-4 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(67,97,238,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
          >
            <Filter size={24} strokeWidth={4} />
          </button>
        </div>
        <div className="relative">
          <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search Locality..." className="w-full pl-14 pr-6 py-5 bg-white border-4 border-black rounded-[2rem] shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] focus:bg-[#FFDE59] focus:outline-none font-black text-black uppercase transition-all" />
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-black" size={24} strokeWidth={3} />
        </div>
      </header>

      <div className="grid grid-cols-1 gap-10">
        {filteredProperties.map(prop => (
          <div key={prop.id} onClick={() => setSelected(prop)} className="group bg-white rounded-[2.5rem] overflow-hidden border-4 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] cursor-pointer active:scale-[0.98] transition-all">
            <div className="relative h-60 border-b-4 border-black">
              <ImageCarousel images={prop.gallery || [prop.imageUrl]} hasTour={!!prop.virtualTourUrl} className="h-full" />
              <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                {prop.isVerified && <div className="px-3 py-1 bg-[#4CC9F0] border-2 border-black rounded-lg text-[8px] font-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">Verified</div>}
                <div className="px-3 py-1 bg-[#FFDE59] border-2 border-black rounded-lg text-[8px] font-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-black">{prop.type}</div>
                {prop.virtualTourUrl && <div className="px-3 py-1 bg-white border-2 border-black rounded-lg text-[8px] font-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-black flex items-center gap-1"><BoxSelect size={10} strokeWidth={3} /> 360° View</div>}
              </div>
              <div className="absolute bottom-4 right-4 bg-[#4361EE] text-white px-4 py-2 border-4 border-black rounded-xl text-md font-black italic shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">₹{prop.price.toLocaleString()}</div>
            </div>
            <div className="p-6 text-left">
              <h3 className="text-xl font-black text-black uppercase tracking-tighter leading-none mb-1">{prop.name}</h3>
              <p className="text-[9px] text-black font-black uppercase flex items-center gap-1 italic mb-4"><MapPin size={10} strokeWidth={3} className="text-[#FF6B6B]" />{prop.location}, {prop.city}</p>
              
              <div className="flex gap-3 pt-4 border-t-2 border-black border-dashed">
                {prop.hasMetro && <div className="p-1.5 bg-[#4361EE]/10 border border-black rounded-md" title="Metro Near"><TrainFront size={14} className="text-[#4361EE]" /></div>}
                {prop.hasMarket && <div className="p-1.5 bg-[#FFAA00]/10 border border-black rounded-md" title="Market Near"><ShoppingBag size={14} className="text-[#FFAA00]" /></div>}
                {prop.hasHospital && <div className="p-1.5 bg-[#FF6B6B]/10 border border-black rounded-md" title="Hospital Near"><HeartPulse size={14} className="text-[#FF6B6B]" /></div>}
                {prop.hasAirport && <div className="p-1.5 bg-slate-100 border border-black rounded-md" title="Airport Near"><Plane size={14} className="text-black" /></div>}
              </div>
            </div>
          </div>
        ))}
        {filteredProperties.length === 0 && (
          <div className="py-20 flex flex-col items-center opacity-30 grayscale italic">
            <Search size={64} className="mb-4" />
            <p className="font-black uppercase tracking-widest">No Matches Found</p>
          </div>
        )}
      </div>

      {isFilterOpen && <FilterModal />}
    </div>
  );
};

export default PropertySearch;
