
import React, { useState, useEffect } from 'react';
import { UserProfile } from '../types';
import { ChevronLeft, Send, MapPin, Shield } from 'lucide-react';

interface ChatViewProps {
  user: UserProfile;
  currentUser: UserProfile;
  onBack: () => void;
  onMessageSent?: (text: string) => void;
  preFilledText?: string;
}

const ChatView: React.FC<ChatViewProps> = ({ user, currentUser, onBack, onMessageSent, preFilledText }) => {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    if (preFilledText) {
      setInput(preFilledText);
    } else {
      setInput(`Hi, I am ${currentUser.name}. I saw your profile on MyNestia and I wanted to have a chat with you regarding renting the house with you.`);
    }
  }, [currentUser.name, preFilledText]);

  const handleSend = () => {
    if (!input.trim()) return;
    const msgText = input;
    setMessages([...messages, { id: Date.now().toString(), sender: 'current', text: msgText }]);
    setInput('');
    if (onMessageSent) onMessageSent(msgText);
  };

  return (
    <div className="h-screen bg-white flex flex-col relative">
      {/* Sticky Header */}
      <header className="p-6 border-b-4 border-black bg-[#FFDE59] flex items-center gap-4 shrink-0 z-10">
        <button onClick={onBack} className="p-2 border-2 border-black rounded-xl bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          <ChevronLeft size={20} strokeWidth={3} />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl border-2 border-black overflow-hidden shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <img src={user.imageUrl} className="w-full h-full object-cover" alt={user.name} />
          </div>
          <div className="text-left">
            <h3 className="font-black uppercase text-sm leading-none">{user.name}</h3>
            <p className="text-[8px] font-black uppercase text-slate-500 tracking-widest">{user.city} • Active Now</p>
          </div>
        </div>
      </header>

      {/* Safety Message */}
      <div className="px-6 py-2 bg-red-50 border-b-2 border-black flex items-center gap-3">
        <Shield size={12} className="text-red-500" />
        <p className="text-[7px] font-black uppercase text-red-900 leading-tight">Safety Notice: Never share financial details or pay before visiting.</p>
      </div>

      {/* Chat History */}
      <div className="flex-1 p-6 overflow-y-auto custom-scrollbar flex flex-col gap-6 bg-slate-50/50">
        {messages.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center opacity-30 grayscale">
             <Send size={48} className="mb-4" />
             <p className="font-black uppercase text-[10px] tracking-widest">Start the conversation</p>
          </div>
        ) : (
          messages.map((m) => (
            <div key={m.id} className={`max-w-[85%] flex flex-col ${m.sender === 'current' ? 'self-end' : 'self-start'}`}>
              <div className={`p-4 border-4 border-black rounded-2xl font-bold text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-left ${m.sender === 'current' ? 'bg-[#4361EE] text-white' : 'bg-white text-black'}`}>
                {m.text}
              </div>
              <span className={`text-[8px] font-black uppercase mt-2 ${m.sender === 'current' ? 'text-right' : 'text-left'} text-slate-400 italic`}>Sent Just Now</span>
            </div>
          ))
        )}
      </div>

      {/* Input Area */}
      <div className="p-6 border-t-4 border-black bg-white shrink-0 pb-10">
        <div className="flex gap-4">
          <textarea 
            rows={2}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..." 
            className="flex-1 p-4 border-4 border-black rounded-2xl font-black text-black focus:bg-[#FFDE59] focus:outline-none transition-colors text-sm resize-none"
          />
          <button 
            onClick={handleSend}
            className="p-4 bg-black text-[#FFDE59] border-4 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 transition-all self-end"
          >
            <Send size={24} strokeWidth={3} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatView;
