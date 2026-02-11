
import React, { useState, useEffect } from 'react';
import { 
  BadgeCheck, Settings, Bell, CreditCard, Shield, LogOut, ChevronRight, 
  Edit3, X, Save, MapPin, UserCheck, AlertTriangle, Fingerprint, 
  GraduationCap, Search, CheckCircle2, Zap, Moon, Sun, Type, 
  ChevronLeft, Info, Home as HomeIcon, Users, Heart, ShieldCheck, Lock
} from 'lucide-react';
import { CompatibilityAnswer, UserProfile } from '../types';
import { NotificationItem } from '../App';

interface ProfileProps {
  answers: CompatibilityAnswer | null;
  profile: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  onLogout: () => void;
  appTheme: 'light' | 'dark';
  setAppTheme: (theme: 'light' | 'dark') => void;
  appFont: 'jakarta' | 'sans';
  setAppFont: (font: 'jakarta' | 'sans') => void;
  notifications: NotificationItem[];
  onNotificationClick: (notif: NotificationItem) => void;
}

type SubPage = 'Main' | 'Settings' | 'Notifications' | 'Privacy' | 'EditProfile';

const Profile: React.FC<ProfileProps> = ({ 
  answers, profile, onUpdateProfile, onLogout, 
  appTheme, setAppTheme, appFont, setAppFont, notifications, onNotificationClick
}) => {
  const [activePage, setActivePage] = useState<SubPage>('Main');
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [verificationStep, setVerificationStep] = useState<'FORM' | 'SCANNING' | 'SUCCESS'>('FORM');
  
  const [formData, setFormData] = useState({
    name: profile.name,
    age: profile.age.toString(),
    gender: profile.gender,
    preferredRoommateGender: profile.preferredRoommateGender || 'Both',
    localities: profile.preferredLocalities?.join(', ') || '',
    minBudget: profile.budget[0].toString(),
    maxBudget: profile.budget[1].toString(),
  });

  // Sync form data when entering Edit mode to ensure we have the latest profile values
  useEffect(() => {
    if (activePage === 'EditProfile') {
      setFormData({
        name: profile.name,
        age: profile.age.toString(),
        gender: profile.gender,
        preferredRoommateGender: profile.preferredRoommateGender || 'Both',
        localities: profile.preferredLocalities?.join(', ') || '',
        minBudget: profile.budget[0].toString(),
        maxBudget: profile.budget[1].toString(),
      });
    }
  }, [activePage, profile]);

  const [verifyData, setVerifyData] = useState({ studentId: '', course: '' });

  const handleSave = () => {
    onUpdateProfile({
      name: formData.name,
      age: parseInt(formData.age) || profile.age,
      gender: formData.gender as 'Male' | 'Female' | 'Other',
      preferredRoommateGender: formData.preferredRoommateGender as 'Male' | 'Female' | 'Both',
      preferredLocalities: formData.localities.split(',').map(s => s.trim()).filter(s => s),
      budget: [parseInt(formData.minBudget) || 0, parseInt(formData.maxBudget) || 0],
    });
    setActivePage('Main');
  };

  const isDark = appTheme === 'dark';

  const EditProfileView = () => (
    <div className="space-y-8 animate-in slide-in-from-right-10 duration-300 pb-64">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={() => setActivePage('Main')} className={`p-3 border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${isDark ? 'bg-[#2D2D2D]' : 'bg-white'}`}><ChevronLeft size={20} strokeWidth={3} /></button>
        <h3 className="text-3xl font-black uppercase tracking-tighter italic text-black">Edit Info</h3>
      </header>
      <div className={`p-8 border-4 border-black rounded-[2.5rem] shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] ${isDark ? 'bg-[#2D2D2D]' : 'bg-white'}`}>
        <div className="space-y-6">
          <div className="space-y-1 text-left">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 italic">Full Name</label>
            <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className={`w-full p-4 border-4 border-black rounded-2xl font-black focus:bg-[#FFDE59] focus:text-black focus:outline-none transition-colors ${isDark ? 'bg-[#1A1A1A] text-white' : 'bg-white text-black'}`} />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1 text-left">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 italic">Age</label>
              <input type="number" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} className={`w-full p-4 border-4 border-black rounded-2xl font-black focus:bg-[#FFDE59] focus:text-black focus:outline-none transition-colors ${isDark ? 'bg-[#1A1A1A] text-white' : 'bg-white text-black'}`} />
            </div>
            <div className="space-y-1 text-left">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 italic">Gender</label>
              <select value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value as any})} className={`w-full p-4 border-4 border-black rounded-2xl font-black focus:bg-[#FFDE59] focus:text-black focus:outline-none transition-colors appearance-none ${isDark ? 'bg-[#1A1A1A] text-white' : 'bg-white text-black'}`}>
                <option value="Male">MALE</option>
                <option value="Female">FEMALE</option>
                <option value="Other">OTHER</option>
              </select>
            </div>
          </div>
          
          {/* Numeric Budget Inputs */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1 text-left">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 italic">Min Budget (₹)</label>
              <input 
                type="number" 
                value={formData.minBudget} 
                onChange={e => setFormData({...formData, minBudget: e.target.value})} 
                className={`w-full p-4 border-4 border-black rounded-2xl font-black focus:bg-[#FFDE59] focus:text-black focus:outline-none transition-colors ${isDark ? 'bg-[#1A1A1A] text-white' : 'bg-white text-black'}`} 
              />
            </div>
            <div className="space-y-1 text-left">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 italic">Max Budget (₹)</label>
              <input 
                type="number" 
                value={formData.maxBudget} 
                onChange={e => setFormData({...formData, maxBudget: e.target.value})} 
                className={`w-full p-4 border-4 border-black rounded-2xl font-black focus:bg-[#FFDE59] focus:text-black focus:outline-none transition-colors ${isDark ? 'bg-[#1A1A1A] text-white' : 'bg-white text-black'}`} 
              />
            </div>
          </div>

          <div className="space-y-1 text-left">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 italic">Preferred Localities (Comma separated)</label>
            <input 
              type="text" 
              value={formData.localities} 
              onChange={e => setFormData({...formData, localities: e.target.value})} 
              placeholder="e.g. Saket, Hauz Khas"
              className={`w-full p-4 border-4 border-black rounded-2xl font-black focus:bg-[#FFDE59] focus:text-black focus:outline-none transition-colors ${isDark ? 'bg-[#1A1A1A] text-white' : 'bg-white text-black'}`} 
            />
          </div>

          <div className="space-y-1 text-left">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 italic block mb-2">Roommate Preference</label>
            <div className="flex flex-col gap-2">
              {['Male', 'Female', 'Both'].map((pref) => (
                <button key={pref} type="button" onClick={() => setFormData({...formData, preferredRoommateGender: pref as any})} className={`py-3 px-4 border-2 border-black rounded-xl font-black uppercase text-[10px] transition-all flex items-center justify-between ${formData.preferredRoommateGender === pref ? 'bg-[#FFDE59] text-black shadow-none' : 'bg-white text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'}`}>
                  {pref === 'Both' ? 'Open to both' : `${pref}s only`}
                  {formData.preferredRoommateGender === pref && <CheckCircle2 size={16} />}
                </button>
              ))}
            </div>
          </div>
          
          <button onClick={handleSave} className="w-full py-5 bg-black text-white rounded-2xl font-black uppercase text-xl shadow-[6px_6px_0px_0px_rgba(255,222,89,1)] flex items-center justify-center gap-3 mt-6 active:translate-x-1 active:translate-y-1 transition-all">
            <Save size={24} strokeWidth={3} /> Save Profile
          </button>
        </div>
      </div>
    </div>
  );

  const NotificationsView = () => (
    <div className="space-y-8 animate-in slide-in-from-right-10 duration-300 pb-64">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={() => setActivePage('Main')} className={`p-3 border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${isDark ? 'bg-[#2D2D2D]' : 'bg-white'}`}><ChevronLeft size={20} strokeWidth={3} /></button>
        <h3 className="text-3xl font-black uppercase tracking-tighter italic text-black">Alerts</h3>
      </header>
      <div className="space-y-4">
        {notifications.length === 0 ? (
          <div className="p-12 text-center bg-slate-100 border-4 border-black border-dashed rounded-[2.5rem]">
             <Bell className="mx-auto mb-4 text-slate-300" size={48} />
             <p className="font-black uppercase text-xs text-slate-400">All Quiet For Now</p>
          </div>
        ) : (
          notifications.map((n) => (
            <div 
              key={n.id} 
              onClick={() => onNotificationClick(n)}
              className={`p-6 border-4 border-black rounded-3xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex gap-4 cursor-pointer active:translate-x-1 transition-all ${isDark ? 'bg-[#2D2D2D]' : 'bg-white'}`}
            >
              <div className={`p-3 border-2 border-black rounded-2xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-black flex-shrink-0 self-start ${n.color}`}>
                {n.icon === 'home' ? <HomeIcon size={18} /> : n.icon === 'heart' ? <Heart size={18} /> : <Shield size={18} />}
              </div>
              <div className="flex-1 space-y-1 text-left">
                <div className="flex justify-between items-start"><h4 className="font-black text-xs uppercase text-black">{n.title}</h4><span className="text-[8px] font-black uppercase text-slate-400">{n.time}</span></div>
                <p className="text-[10px] font-bold text-slate-400 leading-tight uppercase">{n.desc}</p>
                {n.linkTo && <p className="text-[8px] font-black text-[#4361EE] uppercase tracking-widest mt-1">Tap to view chat &rarr;</p>}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );

  const TrustSafetyView = () => (
    <div className="space-y-8 animate-in slide-in-from-right-10 duration-300 pb-64 text-left">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={() => setActivePage('Main')} className={`p-3 border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${isDark ? 'bg-[#2D2D2D]' : 'bg-white'}`}><ChevronLeft size={20} strokeWidth={3} /></button>
        <h3 className="text-3xl font-black uppercase tracking-tighter italic text-black">Trust & Safety</h3>
      </header>
      <div className={`p-8 border-4 border-black rounded-[2.5rem] shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] space-y-8 ${isDark ? 'bg-[#2D2D2D]' : 'bg-white'}`}>
        <div className="space-y-6">
          <div className="p-5 bg-red-50 border-4 border-black rounded-3xl flex items-start gap-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
             <div className="p-2 bg-red-500 text-white border-2 border-black rounded-xl shrink-0"><AlertTriangle size={24} /></div>
             <div className="space-y-2">
                <h4 className="font-black uppercase text-xs text-red-600">Legal Disclaimer</h4>
                <p className="text-[10px] font-bold leading-relaxed uppercase text-red-900 italic">
                  "MyNestia is a platform for discovery. We do not perform background checks on individual users. MyNestia is not liable for the conduct of individuals discovered via this app."
                </p>
             </div>
          </div>
          <div className="space-y-4">
             <div className="flex items-center gap-3"><ShieldCheck className="text-green-500" size={20} /><p className="font-black uppercase text-[10px] text-black">Property Verification is on-site only.</p></div>
             <div className="flex items-center gap-3"><Lock className="text-blue-500" size={20} /><p className="font-black uppercase text-[10px] text-black">End-to-end encrypted identity shield.</p></div>
          </div>
        </div>
      </div>
    </div>
  );

  const SettingsView = () => (
    <div className="space-y-8 animate-in slide-in-from-right-10 duration-300 pb-64">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={() => setActivePage('Main')} className={`p-3 border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${isDark ? 'bg-[#2D2D2D]' : 'bg-white'}`}><ChevronLeft size={20} strokeWidth={3} /></button>
        <h3 className="text-3xl font-black uppercase tracking-tighter italic text-black">Settings</h3>
      </header>
      <div className={`p-8 border-4 border-black rounded-[2.5rem] shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] ${isDark ? 'bg-[#2D2D2D]' : 'bg-white'}`}>
        <div className="space-y-8 text-left">
          <div className="space-y-4">
             <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 italic">Visual Theme</label>
             <div className="flex gap-4">
                <button onClick={() => setAppTheme('light')} className={`flex-1 p-4 border-2 border-black rounded-2xl flex flex-col items-center gap-2 transition-all ${!isDark ? 'bg-[#FFDE59] shadow-none' : 'bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'}`}>
                   <Sun size={20} /><span className="text-[9px] font-black uppercase">Light</span>
                </button>
                <button onClick={() => setAppTheme('dark')} className={`flex-1 p-4 border-2 border-black rounded-2xl flex flex-col items-center gap-2 transition-all ${isDark ? 'bg-[#4361EE] text-white shadow-none' : 'bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'}`}>
                   <Moon size={20} /><span className="text-[9px] font-black uppercase">Dark</span>
                </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (activePage === 'EditProfile') return <div className="p-8"><EditProfileView /></div>;
  if (activePage === 'Settings') return <div className="p-8"><SettingsView /></div>;
  if (activePage === 'Notifications') return <div className="p-8"><NotificationsView /></div>;
  if (activePage === 'Privacy') return <div className="p-8"><TrustSafetyView /></div>;

  return (
    <div className={`pb-64 min-h-screen transition-colors ${isDark ? 'bg-[#1A1A1A]' : 'bg-white'}`}>
      <div className={`${isDark ? 'bg-[#2D2D2D]' : 'bg-[#4361EE]'} pt-16 pb-24 px-8 border-b-4 border-black relative overflow-hidden text-center`}>
        <div className="absolute top-8 right-8 z-20"><button onClick={() => setActivePage('EditProfile')} className="p-4 bg-[#FFDE59] border-2 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center gap-2 font-black text-xs uppercase text-black"><Edit3 size={18} strokeWidth={3} />Edit Info</button></div>
        <div className="flex flex-col items-center relative z-10">
          <div className="relative mb-6">
            <div className="w-32 h-32 rounded-[2.5rem] border-4 border-black overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-white">
              <img src={profile.imageUrl} className="w-full h-full object-cover" alt="Profile" />
            </div>
            {profile.isVerified && <div className="absolute -bottom-2 -right-2 bg-[#4CC9F0] text-black p-2 rounded-xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] animate-bounce"><Fingerprint size={24} strokeWidth={3} /></div>}
          </div>
          <div className="space-y-2">
            <h2 className={`text-3xl font-black uppercase tracking-tighter drop-shadow-md text-white`}>{profile.name}</h2>
            <div className="flex flex-wrap justify-center gap-2">
              <span className="bg-black text-[#FFDE59] px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] rounded-md border-2 border-black">
                {profile.discipline || 'MEMBER'} • {profile.age} YRS
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="px-8 -mt-10 space-y-8 relative z-30">
        {!profile.isVerified && <div className="bg-[#FF6B6B] border-4 border-black p-6 rounded-[2.5rem] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-5"><div className="flex items-start gap-4 text-white text-left"><div className="bg-white text-black p-3 rounded-2xl border-2 border-black flex-shrink-0 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.2)]"><AlertTriangle size={24} strokeWidth={3} /></div><div className="space-y-1"><h4 className="font-black uppercase text-base leading-none">Trust Shield Required</h4><p className="text-[10px] font-bold uppercase text-white/90 tracking-tight leading-relaxed">Discovery is locked. Verify your student status to browse matches.</p></div></div><button onClick={() => { setVerificationStep('FORM'); setShowVerifyModal(true); }} className="w-full py-4 bg-white text-black border-4 border-black rounded-2xl font-black uppercase text-sm tracking-widest shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-3">Verify My ID</button></div>}
        
        <div className={`p-8 rounded-[2.5rem] border-4 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] text-left ${isDark ? 'bg-[#2D2D2D]' : 'bg-white'}`}>
          <div className="space-y-10">
            <div className="space-y-8">
               <div className="space-y-4">
                 <p className="text-[10px] font-black uppercase tracking-[0.3em] flex items-center gap-2 italic"><MapPin size={14} strokeWidth={3} className="text-[#FF6B6B]" /> Current City: {profile.city}</p>
                 <div className="flex flex-wrap gap-3">
                   {profile.preferredLocalities?.map(l => (
                     <span key={l} className={`border-2 border-black px-4 py-2 rounded-xl text-[10px] font-black uppercase shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${isDark ? 'bg-black/40 text-white' : 'bg-[#F4F4F4] text-black'}`}>
                       {l}
                     </span>
                   ))}
                 </div>
               </div>
               
               <div className="grid grid-cols-2 gap-8">
                 <div className="space-y-2">
                   <p className="text-[10px] font-black uppercase tracking-[0.3em] flex items-center gap-2 italic"><CreditCard size={14} strokeWidth={3} className="text-[#4CC9F0]" /> Budget Range</p>
                   <div className="flex items-baseline gap-2 italic">
                     <span className={`text-2xl font-black tracking-tighter ${isDark ? 'text-white' : 'text-black'}`}>
                       ₹{(profile.budget[0]/1000).toFixed(0)}k-{(profile.budget[1]/1000).toFixed(0)}k
                     </span>
                   </div>
                 </div>
                 <div className="space-y-2">
                   <p className="text-[10px] font-black uppercase tracking-[0.3em] flex items-center gap-2 italic"><Heart size={14} strokeWidth={3} className="text-[#FF6B6B]" /> Preference</p>
                   <div className="flex items-baseline gap-1 italic">
                     <span className={`text-2xl font-black tracking-tighter capitalize ${isDark ? 'text-white' : 'text-black'}`}>
                       {profile.preferredRoommateGender}
                     </span>
                   </div>
                 </div>
               </div>
            </div>
            
            <div className="space-y-4 pt-8 border-t-4 border-black border-dashed">
              {[ 
                { icon: <Settings size={18} strokeWidth={3} />, label: 'Settings', page: 'Settings' as SubPage }, 
                { icon: <Bell size={18} strokeWidth={3} />, label: 'Alerts', page: 'Notifications' as SubPage },
                { icon: <Shield size={18} strokeWidth={3} />, label: 'Safety & privacy settings', page: 'Privacy' as SubPage }
              ].map(item => (
                <button key={item.label} onClick={() => setActivePage(item.page)} className="w-full py-4 flex items-center justify-between group active:translate-x-1 transition-transform text-black"><div className="flex items-center gap-4"><div className={`p-2 border-2 border-black rounded-xl group-hover:bg-[#FFDE59] group-hover:text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-colors ${isDark ? 'bg-black/20 text-white' : 'bg-white text-black'}`}>{item.icon}</div><span className={`font-black uppercase text-xs tracking-widest italic ${isDark ? 'text-white' : 'text-black'}`}>{item.label}</span></div><ChevronRight size={22} strokeWidth={3} className={isDark ? 'text-white' : 'text-black'} /></button>
              ))}
            </div>

            <div className="pt-6 border-t-2 border-black border-dotted">
              <div className="bg-red-50 p-4 border-2 border-black rounded-2xl flex gap-3 items-start">
                <AlertTriangle size={20} className="text-red-500 shrink-0 mt-0.5" />
                <p className="text-[8px] font-black uppercase leading-tight text-red-900">
                  Disclaimer: MyNestia only helps identify potential roommates. We are NOT liable for any conduct of individuals discovered via this app.
                </p>
              </div>
            </div>
          </div>
        </div>
        <button onClick={onLogout} className={`w-full py-6 border-4 border-black rounded-[2.5rem] font-black uppercase tracking-widest shadow-[8px_8px_0px_0px_rgba(255,107,107,0.3)] flex items-center justify-center gap-3 active:translate-x-1 transition-all ${isDark ? 'bg-red-900/40 text-red-200' : 'bg-white text-black'}`}><LogOut size={24} strokeWidth={3} />Sign Out</button>
      </div>

      {showVerifyModal && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"><div className="bg-white border-4 border-black rounded-[3rem] w-full max-sm shadow-[12px_12px_0px_0px_rgba(76,201,240,1)] overflow-hidden text-black text-center"><div className="bg-black p-6 flex justify-between items-center text-white"><h4 className="text-xl font-black uppercase tracking-tighter italic">Identity Verification</h4><button onClick={() => setShowVerifyModal(false)}><X size={24} strokeWidth={3} /></button></div><div className="p-8">{verificationStep === 'FORM' && (<form onSubmit={(e) => { e.preventDefault(); setVerificationStep('SCANNING'); setTimeout(() => { setVerificationStep('SUCCESS'); onUpdateProfile({ isVerified: true, discipline: verifyData.course }); }, 2000); }} className="space-y-6"><div className="space-y-4"><div className="space-y-1 text-left"><label className="text-[10px] font-black uppercase tracking-widest ml-1">Student ID</label><input required placeholder="e.g. DU-2023-01" onChange={e => setVerifyData({...verifyData, studentId: e.target.value})} className="w-full p-4 border-4 border-black rounded-2xl font-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" /></div><div className="space-y-1 text-left"><label className="text-[10px] font-black uppercase tracking-widest ml-1">Course</label><input required placeholder="e.g. MBA" onChange={e => setVerifyData({...verifyData, course: e.target.value})} className="w-full p-4 border-4 border-black rounded-2xl font-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" /></div></div><button type="submit" className="w-full py-5 bg-[#4361EE] text-white rounded-2xl font-black uppercase text-sm tracking-widest shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">Initiate Document Scan</button></form>)}{verificationStep === 'SCANNING' && (<div className="py-12 flex flex-col items-center space-y-6 animate-pulse"><div className="w-24 h-24 bg-[#FFDE59] border-4 border-black rounded-[2rem] flex items-center justify-center"><Search size={48} strokeWidth={3} /></div><div className="space-y-2"><h5 className="text-2xl font-black uppercase italic">Validating ID...</h5></div></div>)}{verificationStep === 'SUCCESS' && (<div className="py-12 flex flex-col items-center space-y-8 animate-in zoom-in duration-500"><div className="w-28 h-28 bg-[#FFDE59] border-4 border-black rounded-[2.5rem] flex items-center justify-center shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]"><CheckCircle2 size={64} strokeWidth={3} /></div><div className="space-y-1"><h5 className="text-3xl font-black uppercase text-[#4361EE] italic">Shield On!</h5></div><button onClick={() => setShowVerifyModal(false)} className="w-full py-5 bg-black text-[#FFDE59] rounded-2xl font-black uppercase shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">Access Discovery</button></div>)}</div></div></div>
      )}
    </div>
  );
};

export default Profile;
