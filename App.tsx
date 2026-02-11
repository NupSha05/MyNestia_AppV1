
import React, { useState, useEffect } from 'react';
import { AppState, UserProfile, Property, CompatibilityAnswer } from './types';
import Onboarding from './pages/Onboarding';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Home from './pages/Home';
import CompatibilityTest from './pages/CompatibilityTest';
import Discovery from './pages/Discovery';
import PropertySearch from './pages/PropertySearch';
import Profile from './pages/Profile';
import UserDetail from './pages/UserDetail';
import ChatView from './pages/ChatView';
import { Home as HomeIcon, Search, Heart, UserCircle } from 'lucide-react';

export interface NotificationItem {
  id: string;
  icon: string; 
  title: string;
  desc: string;
  time: string;
  color: string;
  linkTo?: AppState;
  meta?: any;
}

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<AppState>('ONBOARDING');
  const [userAnswers, setUserAnswers] = useState<CompatibilityAnswer | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [font, setFont] = useState<'jakarta' | 'sans'>('jakarta');
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    { id: '1', icon: 'shield', title: 'Identity Verified', desc: 'Your student shield is now active.', time: '1h ago', color: 'bg-green-400' },
  ]);

  const [userProfile, setUserProfile] = useState<UserProfile>({
    id: 'USR-ARJUN',
    name: 'Arjun Patel',
    age: 22,
    gender: 'Male',
    city: 'Delhi',
    preferredRoommateGender: 'Both',
    discipline: 'MBA Student',
    routine: 'Night-owl',
    noiseTolerance: 'Silence',
    cleanliness: 'Organized',
    budget: [12000, 18000],
    tags: [],
    imageUrl: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=400&h=400',
    preferredLocalities: ['Hauz Khas', 'Saket'],
    testCompleted: false,
    isVerified: false,
    interests: ['Travel', 'Coffee', 'Music'],
    rules: { smoking: 'Non-smoker only', alcohol: 'Allowed', guests: 'Flexible', diet: 'No-restriction' }
  });

  useEffect(() => {
    document.body.style.fontFamily = font === 'jakarta' ? "'Plus Jakarta Sans', sans-serif" : "system-ui, sans-serif";
  }, [font]);

  const navigate = (page: AppState) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentPage(page);
  };

  const handleUpdateProfile = (updated: Partial<UserProfile>) => {
    setUserProfile(prev => ({ ...prev, ...updated }));
  };

  const addNotification = (title: string, desc: string, icon: string = 'home', color: string = 'bg-[#FFDE59]', linkTo?: AppState, meta?: any) => {
    const newNotif = {
      id: Date.now().toString(),
      icon,
      title,
      desc,
      time: 'Just now',
      color,
      linkTo,
      meta
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const handleLogout = () => {
    setCurrentPage('ONBOARDING');
    setUserProfile({
      id: 'USR-ARJUN',
      name: 'Arjun Patel',
      age: 22,
      gender: 'Male',
      city: 'Delhi',
      preferredRoommateGender: 'Both',
      discipline: 'MBA Student',
      routine: 'Night-owl',
      noiseTolerance: 'Silence',
      cleanliness: 'Organized',
      budget: [12000, 18000],
      tags: [],
      imageUrl: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=400&h=400',
      preferredLocalities: ['Hauz Khas', 'Saket'],
      testCompleted: false,
      isVerified: false,
      interests: ['Travel', 'Coffee', 'Music'],
      rules: { smoking: 'Non-smoker only', alcohol: 'Allowed', guests: 'Flexible', diet: 'No-restriction' }
    });
    setUserAnswers(null);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'ONBOARDING':
        return <Onboarding onGetStarted={() => navigate('SIGNUP')} onLogin={() => navigate('LOGIN')} />;
      case 'SIGNUP':
        return <SignUp onSignUp={(name) => {
          handleUpdateProfile({ name });
          navigate('HOME');
        }} onBack={() => navigate('ONBOARDING')} />;
      case 'LOGIN':
        return <Login onLogin={() => navigate('HOME')} onBack={() => navigate('ONBOARDING')} />;
      case 'HOME':
        return (
          <Home 
            user={userProfile}
            onFindRoommate={() => {
              if (!userProfile.isVerified) { navigate('PROFILE'); return; }
              userProfile.testCompleted ? navigate('DISCOVERY') : navigate('COMPATIBILITY_TEST');
            }} 
            onFindHome={() => navigate('PROPERTIES')} 
          />
        );
      case 'COMPATIBILITY_TEST':
        return (
          <CompatibilityTest 
            onCancel={() => navigate('DISCOVERY')}
            onComplete={(answers) => {
              setUserAnswers(answers);
              handleUpdateProfile({ testCompleted: true, answers });
              navigate('DISCOVERY');
            }} 
          />
        );
      case 'DISCOVERY':
        return (
          <Discovery 
            currentUser={userProfile} 
            onUserClick={(u) => { setSelectedUser(u); navigate('USER_DETAIL'); }}
            onStartTest={() => navigate('COMPATIBILITY_TEST')}
          />
        );
      case 'USER_DETAIL':
        return selectedUser ? (
          <UserDetail 
            user={selectedUser} 
            onBack={() => navigate('DISCOVERY')} 
            onSendVibeRequest={() => {
              // Only navigate, don't notify yet until message is sent in Chat
              navigate('CHAT');
            }}
          />
        ) : null;
      case 'CHAT':
        return selectedUser ? (
          <ChatView 
            user={selectedUser} 
            currentUser={userProfile} 
            onBack={() => navigate('DISCOVERY')} 
            onMessageSent={(text) => {
              // Add tracking notification once user actually clicks send
              addNotification(
                'Vibe Request Sent', 
                `Tracking conversation with ${selectedUser.name}...`, 
                'heart', 
                'bg-[#FF6B6B]', 
                'CHAT', 
                selectedUser
              );
            }}
          />
        ) : null;
      case 'PROPERTIES':
        return <PropertySearch onBookingConfirmed={(prop, date, time) => {
          addNotification('Booking Confirmed', `Visit to ${prop.name} set for ${date} at ${time}.`, 'home', 'bg-[#4CC9F0]');
        }} />;
      case 'PROFILE':
        return (
          <Profile 
            answers={userAnswers} 
            profile={userProfile} 
            onUpdateProfile={handleUpdateProfile}
            onLogout={handleLogout}
            appTheme={theme}
            setAppTheme={setTheme}
            appFont={font}
            setAppFont={setFont}
            notifications={notifications}
            onNotificationClick={(n) => {
              if (n.linkTo) {
                if (n.meta) setSelectedUser(n.meta);
                navigate(n.linkTo);
              }
            }}
          />
        );
      default:
        return <Home user={userProfile} onFindRoommate={() => navigate('COMPATIBILITY_TEST')} onFindHome={() => navigate('PROPERTIES')} />;
    }
  };

  const showNavbar = !['ONBOARDING', 'LOGIN', 'SIGNUP', 'COMPATIBILITY_TEST', 'CHAT'].includes(currentPage);

  return (
    <div className={`min-h-screen max-w-md mx-auto relative overflow-x-hidden flex flex-col border-x-4 border-black transition-colors duration-300 ${theme === 'dark' ? 'bg-[#1A1A1A] text-white' : 'bg-[#F4F4F4] text-black'}`}>
      <main className="flex-grow">
        {renderPage()}
      </main>

      {showNavbar && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm z-50">
          <nav className={`${theme === 'dark' ? 'bg-[#2D2D2D]' : 'bg-white'} border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] rounded-2xl px-6 py-3 flex justify-between items-center`}>
            <button onClick={() => navigate('HOME')} className={`flex flex-col items-center gap-1 transition-transform active:scale-90 ${currentPage === 'HOME' ? (theme === 'dark' ? 'text-[#FFDE59]' : 'text-black') : 'text-slate-400'}`}>
              <HomeIcon size={22} strokeWidth={3} />
              <span className="text-[10px] font-black uppercase">Home</span>
            </button>
            <button onClick={() => navigate('DISCOVERY')} className={`flex flex-col items-center gap-1 transition-transform active:scale-90 ${currentPage === 'DISCOVERY' ? (theme === 'dark' ? 'text-[#FFDE59]' : 'text-black') : 'text-slate-400'}`}>
              <Heart size={22} strokeWidth={3} />
              <span className="text-[10px] font-black uppercase">Vibe</span>
            </button>
            <button onClick={() => navigate('PROPERTIES')} className={`flex flex-col items-center gap-1 transition-transform active:scale-90 ${currentPage === 'PROPERTIES' ? (theme === 'dark' ? 'text-[#FFDE59]' : 'text-black') : 'text-slate-400'}`}>
              <Search size={22} strokeWidth={3} />
              <span className="text-[10px] font-black uppercase">Search</span>
            </button>
            <button onClick={() => navigate('PROFILE')} className={`flex flex-col items-center gap-1 transition-transform active:scale-90 ${currentPage === 'PROFILE' ? (theme === 'dark' ? 'text-[#FFDE59]' : 'text-black') : 'text-slate-400'}`}>
              <UserCircle size={22} strokeWidth={3} />
              <span className="text-[10px] font-black uppercase">Me</span>
            </button>
          </nav>
        </div>
      )}
    </div>
  );
};

export default App;
