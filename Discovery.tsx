
import React, { useState } from 'react';
import { MOCK_USERS } from '../constants';
import { UserProfile, generateVibeTags } from '../types';
import { 
  BadgeCheck, Zap, Coffee, Music, BookOpen, Sparkles, Dumbbell, 
  Users, X, Info, ShieldAlert, AlertTriangle, ArrowRight, Filter, 
  Calendar, CreditCard, ChevronDown, Lock, MapPin, ChevronUp, 
  Cigarette, UserPlus, Star, Heart, Ban, Sun, Moon
} from 'lucide-react';
import { LogoIcon } from './Onboarding';

interface DiscoveryProps {
  currentUser: UserProfile;
  onUserClick: (user: UserProfile) => void;
  onStartTest: () => void;
}

interface FilterState {
  gender: 'All' | 'Male' | 'Female';
  minScore: number;
  ageRange: 'All' | '18-21' | '22-24' | '25+';
  maxBudget: number;
  moveIn: 'All' | 'Immediate' | 'Sept' | 'Oct';
}

const Discovery: React.FC<DiscoveryProps> = ({ currentUser, onUserClick, onStartTest }) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [expandedUsers, setExpandedUsers] = useState<Set<string>>(new Set());
  const [filters, setFilters] = useState<FilterState>({
    gender: 'All',
    minScore: 0,
    ageRange: 'All',
    maxBudget: 25000,
    moveIn: 'All'
  });

  const toggleExpand = (e: React.MouseEvent, userId: string) => {
    e.stopPropagation();
    const newExpanded = new Set(expandedUsers);
    if (newExpanded.has(userId)) {
      newExpanded.delete(userId);
    } else {
      newExpanded.add(userId);
    }
    setExpandedUsers(newExpanded);
  };

  const getIconForTag = (tag: string) => {
    if (tag.includes('Scholar') || tag.includes('Learner')) return <BookOpen size={14} />;
    if (tag.includes('Coffee')) return <Coffee size={14} />;
    if (tag.includes('Creative') || tag.includes('Spirit')) return <Music size={14} />;
    if (tag.includes('Butterfly')) return <Sparkles size={14} />;
    if (tag.includes('Fitness')) return <Dumbbell size={14} />;
    return <Zap size={14} />;
  };

  const filteredUsers = MOCK_USERS.filter(u => {
    if (u.id === currentUser.id) return false;
    if (filters.gender !== 'All' && u.gender !== filters.gender) return false;
    if (currentUser.testCompleted && (u.matchScore || 0) < filters.minScore) return false;
    if (filters.ageRange !== 'All') {
      if (filters.ageRange === '18-21' && (u.age < 18 || u.age > 21)) return false;
      if (filters.ageRange === '22-24' && (u.age < 22 || u.age > 24)) return false;
      if (filters.ageRange === '25+' && u.age < 25) return false;
    }
    if (u.budget[1] > filters.maxBudget) return false;
    return true;
  });

  const FilterModal = () => (
    <div className="fixed inset-0 z-[120] bg-black/90 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-6 animate-in fade-in duration-300">
      <div className="bg-white border-t-4 sm:border-4 border-black rounded-t-[3rem] sm:rounded-[3rem] w-full max-w-md shadow-[0px_-10px_0px_0px_rgba(255,170,0,1)] sm:shadow-[12px_12px_0px_0px_rgba(255,170,0,1)] overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-8 border-b-4 border-black bg-[#FFDE59] flex justify-between items-center">
          <h3 className="text-3xl font-black uppercase tracking-tighter italic text-black">Tune Vibe</h3>
          <button onClick={() => setIsFilterOpen(false)} className="p-2 border-2 border-black rounded-xl bg-white active:translate-x-0.5 active:translate-y-0.5 transition-all">
            <X size={24} strokeWidth={3} />
          </button>
        </div>
        <div className="p-8 overflow-y-auto custom-scrollbar space-y-8 text-left">
          {currentUser.testCompleted && (
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Match Accuracy</label>
              <div className="grid grid-cols-2 gap-2">
                {[70, 80, 90, 95].map(score => (
                  <button key={score} onClick={() => setFilters({...filters, minScore: score})} className={`py-3 border-2 border-black rounded-xl font-black text-xs uppercase transition-all ${filters.minScore === score ? 'bg-black text-[#FFDE59]' : 'bg-slate-50 text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'}`}>{score}%+</button>
                ))}
              </div>
            </div>
          )}
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Gender</label>
            <div className="flex gap-2">
              {['All', 'Male', 'Female'].map(g => (
                <button key={g} onClick={() => setFilters({...filters, gender: g as any})} className={`flex-1 py-3 border-2 border-black rounded-xl font-black text-xs uppercase transition-all ${filters.gender === g ? 'bg-black text-[#FFDE59]' : 'bg-slate-50 text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'}`}>{g}</button>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Budget Range (Max ₹)</label>
            <input type="range" min="5000" max="40000" step="1000" value={filters.maxBudget} onChange={(e) => setFilters({...filters, maxBudget: parseInt(e.target.value)})} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-black" />
            <div className="flex justify-between font-black text-xs italic"><span>₹5k</span><span className="bg-[#4CC9F0] px-2 rounded border-2 border-black">₹{filters.maxBudget.toLocaleString()}</span><span>₹40k</span></div>
          </div>
        </div>
        <div className="p-8 border-t-4 border-black bg-white flex gap-4">
          <button onClick={() => setFilters({ gender: 'All', minScore: 0, ageRange: 'All', maxBudget: 25000, moveIn: 'All' })} className="flex-1 py-4 border-4 border-black rounded-2xl font-black uppercase text-xs">Reset</button>
          <button onClick={() => setIsFilterOpen(false)} className="flex-[2] py-4 bg-black text-white border-4 border-black rounded-2xl font-black uppercase text-xs shadow-[4px_4px_0px_0px_rgba(76,201,240,1)]">Apply Filters</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6 pb-40 space-y-8 bg-white min-h-screen">
      <header className="flex flex-col gap-6 mb-4">
        <div className="flex justify-between items-start">
          <div className="flex gap-4">
            <div className="w-14 h-14 bg-black border-2 border-black rounded-2xl p-2 shadow-[4px_4px_0px_0px_rgba(255,222,89,1)]"><LogoIcon /></div>
            <div>
              <h2 className="text-5xl font-black text-black uppercase tracking-tighter leading-none">Vibe<br/>Feed</h2>
              <p className="text-black font-black uppercase text-[10px] mt-2 bg-[#FFAA00] inline-block px-2 py-0.5 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">{filteredUsers.length} Possible Vibers</p>
            </div>
          </div>
          <button onClick={() => setIsFilterOpen(true)} className="bg-black text-white p-4 rounded-2xl shadow-[6px_6px_0px_0px_rgba(76,201,240,1)] border-2 border-black active:translate-x-1 active:translate-y-1 transition-all"><Filter size={28} strokeWidth={3} className="text-[#FFAA00]" /></button>
        </div>
      </header>

      {!currentUser.testCompleted && (
        <div className="bg-[#4361EE] p-8 rounded-[2.5rem] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-white text-left relative overflow-hidden group mb-4">
           <Zap className="absolute -top-6 -right-6 opacity-10 group-hover:scale-125 transition-transform" size={140} />
           <div className="relative z-10 space-y-4">
              <h3 className="text-3xl font-black uppercase tracking-tighter italic leading-none">Unlock Compatibility</h3>
              <p className="text-[10px] font-bold uppercase tracking-widest leading-relaxed">Take the Vibe Check questionnaire to see how well you match with these people.</p>
              <button onClick={onStartTest} className="px-6 py-3 bg-[#FFDE59] text-black border-2 border-black rounded-xl font-black uppercase text-xs shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2">Start Test <ArrowRight size={16} strokeWidth={3} /></button>
           </div>
        </div>
      )}

      <div className="space-y-12">
        {filteredUsers.map((user) => {
          const dynamicTags = generateVibeTags(user.answers);
          const isExpanded = expandedUsers.has(user.id);
          const isHighMatch = (user.matchScore || 0) >= 90;
          
          return (
            <div 
              key={user.id} 
              className={`bg-white rounded-3xl border-4 border-black flex flex-col relative overflow-hidden shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] transition-all duration-500 ease-in-out`}
            >
              {/* Card Header Label */}
              <div className="py-2 px-6 border-b-4 border-black bg-[#FFDE59] text-black">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin size={12} strokeWidth={3} />
                    <span className="text-[9px] font-black uppercase tracking-[0.15em]">{user.city} • {user.routine.toUpperCase()}</span>
                  </div>
                  {isHighMatch && currentUser.testCompleted && (
                    <div className="flex items-center gap-1 animate-bounce">
                      <Star size={10} fill="black" />
                      <span className="text-[8px] font-black uppercase italic">Top Match</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Main Content */}
              <div className="p-6 space-y-6">
                <div className="flex items-center gap-4 text-left">
                  <div 
                    onClick={() => onUserClick(user)}
                    className="relative shrink-0 cursor-pointer active:scale-95 transition-transform"
                  >
                    <div className="w-20 h-20 rounded-2xl border-4 border-black overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-slate-100">
                      <img src={user.imageUrl} alt={user.name} className="w-full h-full object-cover" />
                    </div>
                    {user.isVerified && <div className="absolute -bottom-1 -right-1 bg-[#4CC9F0] text-black p-1 rounded-lg border-2 border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"><BadgeCheck size={16} strokeWidth={3} /></div>}
                  </div>
                  <div className="flex-grow min-w-0 text-left">
                    <h3 onClick={() => onUserClick(user)} className="text-2xl font-black text-black uppercase tracking-tighter leading-none truncate mb-1 cursor-pointer hover:text-[#4361EE]">{user.name}</h3>
                    <span className="text-[9px] font-black text-black bg-slate-100 px-2 py-0.5 border-2 border-black rounded uppercase">{user.age} YRS • {user.gender}</span>
                  </div>
                  
                  {/* EMPHASIZED MATCH SCORE */}
                  <div 
                    className={`shrink-0 border-4 border-black p-3 rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-center min-w-[85px] transition-all hover:rotate-3 ${currentUser.testCompleted ? 'bg-[#FFAA00] animate-pulse' : 'bg-slate-200 opacity-60'}`}
                  >
                    <div className="flex flex-col items-center">
                      <div className="flex items-center justify-center gap-0.5">
                        <p className="text-3xl font-black leading-none text-black tracking-tighter">
                          {currentUser.testCompleted ? `${user.matchScore}%` : '??%'}
                        </p>
                        {isHighMatch && currentUser.testCompleted && (
                           <Sparkles size={14} className="text-black mb-1" strokeWidth={3} />
                        )}
                      </div>
                      <p className="text-[8px] font-black uppercase text-black tracking-widest mt-1 border-t border-black/20 pt-1 w-full">
                        {currentUser.testCompleted ? 'MATCH' : 'LOCKED'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Initial Tags */}
                <div className="flex flex-wrap gap-2">
                  {dynamicTags.map(tag => (
                    <span key={tag} className="px-3 py-1.5 bg-white border-2 border-black rounded-xl text-[10px] font-black uppercase text-black flex items-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                      {getIconForTag(tag)} {tag}
                    </span>
                  ))}
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-4 py-4 border-y-4 border-black border-dashed text-center">
                  <div><p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1 italic leading-none">Max Budget</p><p className="text-xl font-black text-black italic leading-none">₹{user.budget[1].toLocaleString()}</p></div>
                  <div><p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1 italic leading-none">Preferred Zones</p><p className="text-xl font-black text-black italic leading-none truncate">{user.preferredLocalities?.[0] || 'Central'}</p></div>
                </div>

                {/* Interactive Expansion Section */}
                <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-[800px] opacity-100 py-6' : 'max-h-0 opacity-0'}`}>
                  <div className="space-y-8 text-left">
                    {/* Interests */}
                    <div className="space-y-4">
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                        <Heart size={14} className="text-[#FF6B6B]" /> Full Interests
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {user.interests.map(interest => (
                          <span key={interest} className="px-3 py-1.5 bg-[#FFDE59] border-2 border-black rounded-xl text-[9px] font-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                            {interest}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Roommate Rules */}
                    <div className="space-y-4">
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                        <ShieldAlert size={14} className="text-[#4361EE]" /> House Rules
                      </h4>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 border-2 border-black rounded-xl bg-slate-50 flex items-center gap-3">
                          <Cigarette size={16} className={user.rules.smoking === 'Non-smoker only' ? 'text-red-500' : 'text-green-500'} />
                          <div className="flex flex-col">
                            <span className="text-[7px] font-black uppercase text-slate-400">Smoking</span>
                            <span className="text-[9px] font-black uppercase">{user.rules.smoking}</span>
                          </div>
                        </div>
                        <div className="p-3 border-2 border-black rounded-xl bg-slate-50 flex items-center gap-3">
                          <Users size={16} />
                          <div className="flex flex-col">
                            <span className="text-[7px] font-black uppercase text-slate-400">Guests</span>
                            <span className="text-[9px] font-black uppercase">{user.rules.guests}</span>
                          </div>
                        </div>
                        <div className="p-3 border-2 border-black rounded-xl bg-slate-50 flex items-center gap-3">
                          <Ban size={16} className="text-red-500" />
                          <div className="flex flex-col">
                            <span className="text-[7px] font-black uppercase text-slate-400">Diet</span>
                            <span className="text-[9px] font-black uppercase">{user.rules.diet}</span>
                          </div>
                        </div>
                        <div className="p-3 border-2 border-black rounded-xl bg-slate-50 flex items-center gap-3">
                          <Sun size={16} className="text-orange-400" />
                          <div className="flex flex-col">
                            <span className="text-[7px] font-black uppercase text-slate-400">Cleanliness</span>
                            <span className="text-[9px] font-black uppercase">{user.cleanliness}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Localities */}
                    <div className="space-y-3">
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                        <MapPin size={14} className="text-[#4CC9F0]" /> Preferred Localities
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {user.preferredLocalities?.map(loc => (
                          <span key={loc} className="px-3 py-1.5 border-2 border-black rounded-xl text-[9px] font-black uppercase bg-slate-50">
                            {loc}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Send Request in Expanded Mode */}
                    <button 
                      onClick={(e) => { e.stopPropagation(); onUserClick(user); }}
                      className="w-full py-4 bg-black text-white rounded-2xl font-black uppercase text-sm border-4 border-black shadow-[4px_4px_0px_0px_rgba(255,222,89,1)] active:translate-x-1 active:translate-y-1 transition-all flex items-center justify-center gap-2"
                    >
                      <UserPlus size={18} strokeWidth={3} />
                      Send Vibe Request
                    </button>
                  </div>
                </div>

                {/* Expansion Trigger Button */}
                <button 
                  onClick={(e) => toggleExpand(e, user.id)}
                  className="w-full py-4 bg-white text-black border-4 border-black rounded-2xl font-black uppercase text-sm hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none"
                >
                  {isExpanded ? (
                    <>Show Less <ChevronUp size={18} strokeWidth={3} /></>
                  ) : (
                    <>See Full Profile <ChevronDown size={18} strokeWidth={3} /></>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
      {isFilterOpen && <FilterModal />}
    </div>
  );
};

export default Discovery;
