
import React, { useState } from 'react';
import { CompatibilityAnswer } from '../types';
import { ChevronRight, ChevronLeft, Sparkles, Zap, X } from 'lucide-react';

interface CompatibilityTestProps {
  onComplete: (answers: CompatibilityAnswer) => void;
  onCancel: () => void;
}

const CompatibilityTest: React.FC<CompatibilityTestProps> = ({ onComplete, onCancel }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<CompatibilityAnswer>>({});

  const questions = [
    {
      key: 'discipline',
      question: 'Primary daily focus?',
      options: ['MBA Student', 'Engineering Student', 'Arts / Creative', 'Working Professional'],
      desc: 'Helps match lifestyle intensity levels.'
    },
    {
      key: 'routine',
      question: 'Your active hours?',
      options: ['9-5 Academic', 'Night-owl Editor', 'Early Morning Hustler'],
      desc: 'Prevents noise conflicts during rest.'
    },
    {
      key: 'noise',
      question: 'Noise tolerance?',
      options: ['Silence Required', 'Music-friendly', 'Occasional Chill Vibes'],
      desc: 'Critical for long-term harmony.'
    },
    {
      key: 'cleanliness',
      question: 'Cleanliness style?',
      options: ['Organized / OCD', 'Flexible / Creative', 'Middle of the road'],
      desc: 'Ensures shared space expectations meet.'
    }
  ];

  const handleSelect = (val: string) => {
    const updated = { ...answers, [questions[step].key]: val };
    setAnswers(updated);
    if (step < questions.length - 1) {
      setStep(s => s + 1);
    } else {
      onComplete(updated as CompatibilityAnswer);
    }
  };

  const progress = ((step + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-white p-8 flex flex-col">
      {/* Header with Exit and Step-Back */}
      <div className="flex items-center justify-between mb-12 gap-4">
        <div className="flex items-center gap-2">
          <button 
            onClick={onCancel}
            className="p-3 border-2 border-black rounded-xl transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-white active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
            title="Exit Test"
          >
            <X size={20} strokeWidth={3} className="text-black" />
          </button>
          
          <button 
            onClick={() => setStep(s => Math.max(0, s - 1))}
            className={`p-3 border-2 border-black rounded-xl transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-white ${step === 0 ? 'opacity-0 pointer-events-none' : 'active:translate-x-0.5 active:translate-y-0.5 active:shadow-none'}`}
            disabled={step === 0}
            title="Previous Step"
          >
            <ChevronLeft size={20} strokeWidth={3} className="text-black" />
          </button>
        </div>

        <div className="flex-1 h-4 bg-slate-100 border-2 border-black rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#FFDE59] transition-all duration-500 ease-out" 
            style={{ width: `${progress}%` }} 
          />
        </div>
        <span className="text-black font-black text-[10px] uppercase italic tracking-widest shrink-0">Q {step + 1}/{questions.length}</span>
      </div>

      <div className="flex-1 flex flex-col justify-center animate-in fade-in slide-in-from-right-10 duration-500">
        <div className="bg-black text-white px-3 py-1.5 inline-block w-fit text-[10px] font-black uppercase tracking-widest mb-4 italic border-2 border-black">
          Compatibility Profile
        </div>
        <h3 className="text-5xl font-black text-black mb-3 uppercase tracking-tighter leading-[0.9] italic text-left">
          {questions[step].question}
        </h3>
        <p className="text-slate-400 font-bold text-xs mb-12 uppercase tracking-[0.2em] text-left">{questions[step].desc}</p>

        <div className="space-y-4">
          {questions[step].options.map((opt) => (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              className="w-full p-6 bg-white border-4 border-black rounded-2xl text-left font-black text-black uppercase tracking-tight shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FFDE59] transition-all flex justify-between items-center group active:translate-x-1 active:translate-y-1 active:shadow-none"
            >
              <span className="text-lg">{opt}</span>
              <div className="p-2 border-2 border-black rounded-lg bg-slate-50 group-hover:bg-white transition-colors">
                <ChevronRight size={20} strokeWidth={3} className="text-black group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 flex items-center justify-center gap-3 text-slate-300">
        <Zap size={16} fill="currentColor" />
        <span className="text-[10px] font-black uppercase tracking-[0.4em]">Optimizing Your Match</span>
      </div>
    </div>
  );
};

export default CompatibilityTest;
