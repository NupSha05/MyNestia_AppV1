
import React from 'react';
import { Search, MapPin, TrendingUp, Users, Heart, Zap, AlertCircle } from 'lucide-react';
import { UserProfile } from '../types';
import { LogoIcon } from './Onboarding';

interface HomeProps {
  user: UserProfile;
  onFindRoommate: () => void;
  onFindHome: () => void;
}

const Home: React.FC<HomeProps> = ({ user, onFindRoommate, onFindHome }) => {
  return (
    <div className="pb-32 bg-white min-h-screen">
      {/* Welcome Header */}
      <div className="px-6 pt-12 pb-6 flex justify-between items-end">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#FFDE59] border-2 border-black rounded-xl p-1.5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            <LogoIcon />
          </div>
          <div>
            <h2 className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-0.5 italic leading-none">MyNestia</h2>
            <h3 className="text-3xl font-black text-black uppercase tracking-tighter leading-none">{user.name.split(' ')[0]}</h3>
          </div>
        </div>
        <div className="relative group cursor-pointer">
          <div className="w-12 h-12 rounded-2xl border-2 border-black overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
             <img src={user.imageUrl} className="w-full h-full object-cover" alt="avatar" />
          </div>
          {user.isVerified && (
            <div className="absolute -bottom-1 -right-1 bg-[#4CC9F0] border-2 border-black p-0.5 rounded-lg shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
              <Zap size={10} strokeWidth={4} fill="black" />
            </div>
          )}
        </div>
      </div>

      {/* Feature Section: Primary Discovery */}
      <section className={`mx-6 p-8 border-4 border-black rounded-[2.5rem] overflow-hidden relative shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] transition-colors ${!user.isVerified ? 'bg-[#FF6B6B]' : 'bg-black'}`}>
        <div className="absolute -top-10 -right-10 opacity-10 pointer-events-none">
          <Heart size={200} className="text-white" />
        </div>
        
        <div className="relative z-10">
          <div className="bg-[#FFDE59] text-black px-2 py-0.5 text-[10px] font-black uppercase tracking-widest w-fit mb-4 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            Unified Hub
          </div>
          <h2 className="text-white font-black text-4xl mb-2 leading-none uppercase tracking-tighter">
            Total<br/><span className="text-[#FFDE59]">Discovery</span>
          </h2>
          
          <p className="text-white mb-8 font-black uppercase text-[10px] tracking-widest max-w-[220px] leading-relaxed opacity-90">
            {!user.isVerified 
              ? "Verification is mandatory to browse rooms or roommates." 
              : "Discover compatible people and perfect living spaces."}
          </p>

          <button 
            onClick={onFindRoommate}
            className="w-full py-5 bg-[#FFDE59] text-black border-4 border-black rounded-2xl font-black uppercase text-base shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-3"
          >
            {!user.isVerified ? 'Verify My Identity' : 'Explore Community'}
            {!user.isVerified ? <AlertCircle size={20} strokeWidth={3} /> : <Zap size={20} strokeWidth={3} fill="currentColor" />}
          </button>
        </div>
      </section>

      {/* Discovery Options */}
      <div className="px-6 py-10 space-y-10">
        <div>
          <h3 className="text-xl font-black text-black mb-6 uppercase tracking-tighter flex items-center gap-2 italic">
            <div className="bg-[#FF6B6B] p-1 border-2 border-black rounded-lg">
              <Search size={18} strokeWidth={3} className="text-white" />
            </div>
            Discovery Channels
          </h3>
          <div className="grid grid-cols-2 gap-6">
            <div 
              onClick={onFindHome}
              className="p-6 bg-[#4CC9F0] border-4 border-black rounded-3xl flex flex-col items-start cursor-pointer shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
            >
              <div className="w-12 h-12 bg-white border-2 border-black rounded-xl flex items-center justify-center text-black mb-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <MapPin size={24} strokeWidth={3} />
              </div>
              <h4 className="font-black text-black uppercase text-sm leading-none">Find<br/>Spaces</h4>
            </div>
            <div 
              onClick={onFindRoommate}
              className="p-6 bg-[#FFDE59] border-4 border-black rounded-3xl flex flex-col items-start cursor-pointer shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
            >
              <div className="w-12 h-12 bg-white border-2 border-black rounded-xl flex items-center justify-center text-black mb-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <Users size={24} strokeWidth={3} />
              </div>
              <h4 className="font-black text-black uppercase text-sm leading-none">Find<br/>Roomies</h4>
            </div>
          </div>
        </div>

        {/* Scalable Tips Section */}
        <div className="p-8 bg-black border-4 border-black rounded-[2.5rem] text-white relative overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)]">
          <div className="relative z-10">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-3 text-[#FFDE59] italic">Nestia Intelligence</h4>
            <p className="text-xl font-black leading-tight text-white mb-2 uppercase">Verified student IDs get 3x more acceptance.</p>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-relaxed">Safety First. Match Right.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
