
import React from 'react';
import { ArrowRight } from 'lucide-react';

interface OnboardingProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

/**
 * Replicates the provided brand logo:
 * A solid black house silhouette with a white heart-shaped speech bubble.
 */
export const LogoIcon = ({ className = "w-full h-full" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
    {/* Solid Black House */}
    <path 
      d="M18 88 Q18 92 22 92 H78 Q82 92 82 88 V48 L50 16 L18 48 Z" 
      fill="black" 
    />
    {/* Chimney on the right slope */}
    <rect x="66" y="26" width="12" height="18" fill="black" />
    
    {/* White Heart Speech Bubble inside the house */}
    <path 
      d="M50 78 C50 78 32 66 32 52 C32 45 37 40 42 40 C46 40 49 42 50 45 C51 42 54 40 58 40 C63 40 68 45 68 52 C68 66 50 78 50 78Z" 
      fill="white" 
    />
    {/* Speech Bubble Tail at bottom-left of heart */}
    <path 
      d="M40 72 L32 80 L46 76 Z" 
      fill="white" 
    />
  </svg>
);

const Onboarding: React.FC<OnboardingProps> = ({ onGetStarted, onLogin }) => {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-between p-8 bg-[#FFDE59] text-black relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
      
      <div className="flex-1 flex flex-col items-center justify-center space-y-4 z-10 text-center">
        <div className="w-36 h-36 bg-white border-4 border-black rounded-[2.5rem] flex items-center justify-center mb-6 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] p-4">
          <LogoIcon />
        </div>
        <h1 className="text-6xl font-black leading-none uppercase tracking-tighter transform -rotate-2">
          My<br/><span className="bg-black text-[#FFDE59] px-2">Nestia</span>
        </h1>
        <div className="mt-8 space-y-1">
          <p className="text-black text-2xl font-black uppercase tracking-tight italic">
            Match Right.
          </p>
          <p className="text-black text-2xl font-black uppercase tracking-tight italic">
            Move Right.
          </p>
        </div>
      </div>

      <div className="w-full space-y-4 z-10 mb-12">
        <button 
          onClick={onGetStarted}
          className="w-full py-6 bg-black text-white border-4 border-black rounded-2xl font-black text-xl shadow-[6px_6px_0px_0px_rgba(255,255,255,0.5)] flex items-center justify-center gap-3 active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
        >
          GET STARTED
          <ArrowRight size={24} strokeWidth={3} />
        </button>
        <p className="text-center text-black font-bold uppercase tracking-widest text-xs">
          ALREADY A MEMBER? <span onClick={onLogin} className="underline cursor-pointer font-black">LOG IN</span>
        </p>
      </div>
    </div>
  );
};

export default Onboarding;
