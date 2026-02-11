
import React from 'react';
import { ArrowLeft, LogIn } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
  onBack: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onBack }) => {
  return (
    <div className="min-h-screen bg-white p-8 flex flex-col">
      <button onClick={onBack} className="mb-12 p-2 border-2 border-black rounded-xl w-fit active:translate-x-1 active:translate-y-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">
        <ArrowLeft size={24} strokeWidth={3} />
      </button>

      <div className="flex-1">
        <h2 className="text-5xl font-black text-black uppercase tracking-tighter leading-none mb-2">Welcome<br/>Back</h2>
        <p className="text-slate-400 font-bold uppercase text-xs mb-10 tracking-widest">Sign in to your nest</p>

        <div className="space-y-6">
          <div>
            <label className="text-[10px] font-black uppercase text-black italic ml-1 mb-1 block">Email Address</label>
            <input 
              type="email" 
              placeholder="nest@mynestia.com"
              className="w-full p-5 bg-white border-4 border-black rounded-2xl font-black text-black focus:bg-[#FFDE59] focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="text-[10px] font-black uppercase text-black italic ml-1 mb-1 block">Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full p-5 bg-white border-4 border-black rounded-2xl font-black text-black focus:bg-[#FFDE59] focus:outline-none transition-colors"
            />
          </div>
        </div>

        <button 
          onClick={onLogin}
          className="w-full py-6 bg-black text-white border-2 border-black rounded-2xl font-black text-xl shadow-[6px_6px_0px_0px_rgba(67,97,238,1)] flex items-center justify-center gap-3 mt-12 active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
        >
          LOG IN
          <LogIn size={24} strokeWidth={3} />
        </button>
      </div>
    </div>
  );
};

export default Login;
