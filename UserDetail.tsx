
import React from 'react';
import { UserProfile } from '../types';
// Fixed missing 'Users' import from lucide-react
import { ChevronLeft, MapPin, BadgeCheck, Heart, Info, AlertCircle, Ban, Sun, Moon, Cigarette, Coffee, UserX, UserPlus, Users } from 'lucide-react';

interface UserDetailProps {
  user: UserProfile;
  onBack: () => void;
  onSendVibeRequest: () => void;
}

const UserDetail: React.FC<UserDetailProps> = ({ user, onBack, onSendVibeRequest }) => {
  return (
    <div className="pb-40 bg-white animate-in slide-in-from-right-10 duration-500 overflow-y-auto h-screen custom-scrollbar">
      {/* Header Image Section */}
      <div className="relative h-[40vh] border-b-4 border-black overflow-hidden">
        <img src={user.imageUrl} className="w-full h-full object-cover" alt={user.name} />
        <button 
          onClick={onBack} 
          className="absolute top-6 left-6 p-3 bg-white border-4 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-20 active:translate-x-1 active:translate-y-1 transition-all"
        >
          <ChevronLeft size={22} strokeWidth={3} />
        </button>
        <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
          <div className="bg-black text-white p-4 border-4 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(255,222,89,1)]">
            <h2 className="text-3xl font-black uppercase tracking-tighter leading-none mb-1">{user.name}</h2>
            <p className="text-[10px] font-black uppercase tracking-widest text-[#FFDE59]">{user.age} Yrs • {user.city}</p>
          </div>
          {user.isVerified && (
            <div className="bg-[#4CC9F0] p-3 border-4 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <BadgeCheck size={28} strokeWidth={3} className="text-black" />
            </div>
          )}
        </div>
      </div>

      <div className="p-8 space-y-10 text-left">
        {/* Lifestyle Quick Info */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-slate-50 border-2 border-black rounded-2xl flex flex-col items-center gap-2">
            <div className="p-2 bg-white border-2 border-black rounded-lg">
              {user.routine.includes('Night') ? <Moon size={20} /> : <Sun size={20} />}
            </div>
            <p className="text-[8px] font-black uppercase text-slate-400">Routine</p>
            <p className="text-xs font-black uppercase text-black">{user.routine}</p>
          </div>
          <div className="p-4 bg-slate-50 border-2 border-black rounded-2xl flex flex-col items-center gap-2">
            <div className="p-2 bg-white border-2 border-black rounded-lg">
              <Coffee size={20} />
            </div>
            <p className="text-[8px] font-black uppercase text-slate-400">Cleanliness</p>
            <p className="text-xs font-black uppercase text-black">{user.cleanliness}</p>
          </div>
        </div>

        {/* Roommate Rules */}
        <div className="space-y-4">
          <h3 className="text-xl font-black uppercase tracking-tighter italic border-b-4 border-black w-fit mb-4">Roommate Rules</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border-2 border-black rounded-xl bg-slate-50">
              <div className="flex items-center gap-3">
                <Cigarette size={18} className={user.rules.smoking === 'Non-smoker only' ? 'text-red-500' : 'text-green-500'} />
                <span className="text-[10px] font-black uppercase">Smoking</span>
              </div>
              <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded border-2 border-black ${user.rules.smoking === 'Non-smoker only' ? 'bg-red-100' : 'bg-green-100'}`}>
                {user.rules.smoking}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 border-2 border-black rounded-xl bg-slate-50">
              <div className="flex items-center gap-3">
                <Users size={18} />
                <span className="text-[10px] font-black uppercase">Guests</span>
              </div>
              <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded border-2 border-black bg-white">
                {user.rules.guests}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 border-2 border-black rounded-xl bg-slate-50">
              <div className="flex items-center gap-3">
                <Ban size={18} className="text-red-500" />
                <span className="text-[10px] font-black uppercase">Dietary Pref</span>
              </div>
              <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded border-2 border-black bg-white">
                {user.rules.diet}
              </span>
            </div>
          </div>
        </div>

        {/* Interests */}
        <div className="space-y-4">
          <h3 className="text-xl font-black uppercase tracking-tighter italic border-b-4 border-black w-fit mb-4">Interests</h3>
          <div className="flex flex-wrap gap-2">
            {user.interests.map(interest => (
              <span key={interest} className="px-4 py-2 bg-[#FFDE59] border-2 border-black rounded-xl text-[10px] font-black uppercase shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                {interest}
              </span>
            ))}
          </div>
        </div>

        {/* Vibe Request Action */}
        <div className="pt-6">
          <button 
            onClick={onSendVibeRequest}
            className="w-full py-6 bg-black text-white rounded-[2rem] font-black text-xl shadow-[8px_8px_0px_0px_rgba(255,222,89,1)] active:translate-x-1 active:translate-y-1 transition-all flex items-center justify-center gap-3"
          >
            Send Vibe Request
            <UserPlus size={24} strokeWidth={3} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;
