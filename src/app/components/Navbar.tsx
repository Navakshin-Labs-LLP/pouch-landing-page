import React from 'react';
import { Kangaroo } from './ui/Kangaroo';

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
            <button className="px-5 py-2.5 bg-[#4A4A4A] text-white rounded-lg font-bold hover:bg-gray-800 transition-colors">
                Get Early Access
            </button>
        </div>
      </div>
    </nav>
  );
};
