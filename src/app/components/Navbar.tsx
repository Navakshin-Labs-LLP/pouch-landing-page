import React from 'react';
import { Kangaroo } from './ui/Kangaroo';
import { WaitlistDialog } from './WaitlistDialog';
import { Heart } from 'lucide-react';

export const Navbar = () => {
  return (
    <nav className="fixed w-full z-50 bg-[#FAF3E0]/80 backdrop-blur-md border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#FF6B6B] rounded-xl flex items-center justify-center text-white">
                <Kangaroo className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold text-[#4A4A4A] tracking-tight">Pouch</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-[#4A4A4A] font-medium hover:text-[#FF6B6B] transition-colors">Features</a>
            <a href="#security" className="text-[#4A4A4A] font-medium hover:text-[#FF6B6B] transition-colors">Privacy</a>
            <WaitlistDialog>
              <button className="px-9 py-2.5 bg-[#FF6B6B] text-white rounded-2xl font-semibold text-lg hover:bg-[#ff8585] transition-all transform hover:scale-[1.02] shadow-xl shadow-[#FF6B6B]/20 flex items-center justify-center gap-2">
                <Heart className="w-5 h-5 fill-current" />
                Join our waitlist
              </button>
            </WaitlistDialog>
        </div>
      </div>
    </nav>
  );
};
