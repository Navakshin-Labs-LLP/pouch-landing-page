import React from 'react';
import { Kangaroo } from './ui/Kangaroo';
import { WaitlistDialog } from './WaitlistDialog';
import { PhoneMockup } from './ui/PhoneMockup';
import { Heart, Shield, Sparkles } from 'lucide-react';

export const Hero = () => {
  return (
    <div className="bg-[#FAF3E0] pt-32 pb-24 relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-20 right-[-100px] w-80 h-80 bg-[#F38181] rounded-full mix-blend-multiply filter blur-[80px] opacity-20 animate-blob"></div>
        <div className="absolute top-60 left-[-100px] w-80 h-80 bg-[#95E1D3] rounded-full mix-blend-multiply filter blur-[80px] opacity-20 animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <div className="space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/80 backdrop-blur-sm rounded-full shadow-sm text-sm font-medium text-[#5A5A5A] mb-4 border border-[#FAF3E0]">
            <Shield className="w-4 h-4 text-[#95E1D3]" />
            <span className="tracking-wide">Your private financial sanctuary</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-serif font-medium text-[#4A4A4A] leading-[1.1] tracking-tight">
            Welcoming baby, <br/>
            <span className="text-[#FF6B6B] italic">protecting your peace.</span>
          </h1>
          
          <p className="text-xl text-[#6A6A6A] max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
            Focus on the joy of pregnancy, not the stress of numbers. Pouch is your gentle companion for planning finances, keeping every detail safe, secure, and private.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start pt-2">
            <WaitlistDialog>
              <button className="px-9 py-4 bg-[#FF6B6B] text-white rounded-2xl font-semibold text-lg hover:bg-[#ff8585] transition-all transform hover:scale-[1.02] shadow-xl shadow-[#FF6B6B]/20 flex items-center justify-center gap-2">
                <Heart className="w-5 h-5 fill-current" />
                Join our waitlist
              </button>
            </WaitlistDialog>
          </div>

          <div className="pt-8 flex items-center justify-center lg:justify-start gap-4 text-sm text-[#7A7A7A]">
             <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full bg-[#E0F2F1] border-2 border-[#FAF3E0] flex items-center justify-center text-xs font-bold text-[#2A524D]">A</div>
                <div className="w-10 h-10 rounded-full bg-[#FFEBEE] border-2 border-[#FAF3E0] flex items-center justify-center text-xs font-bold text-[#C62828]">M</div>
                <div className="w-10 h-10 rounded-full bg-[#FFF3E0] border-2 border-[#FAF3E0] flex items-center justify-center text-xs font-bold text-[#EF6C00]">S</div>
             </div>
             <p className="font-medium">Loved by 2,000+ growing families</p>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end relative mt-8 lg:mt-0">
            <PhoneMockup className="w-[340px] h-[680px] shadow-2xl shadow-[#F38181]/15 border-4 border-white/50">
                <div className="h-full bg-[#FAF3E0] flex flex-col relative overflow-hidden">
                    {/* App Header */}
                    <div className="pt-14 px-8 pb-8 bg-white rounded-b-[2.5rem] shadow-sm relative z-10">
                        <div className="flex justify-between items-center mb-8">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-[#FF6B6B] rounded-xl flex items-center justify-center shadow-md shadow-[#FF6B6B]/20">
                                    <Kangaroo className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <span className="font-serif font-bold text-xl text-[#4A4A4A] block">Pouch</span>
                                    <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">My Nest</span>
                                </div>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center">
                                <Sparkles className="w-5 h-5 text-[#FFD166]" />
                            </div>
                        </div>
                        <div className="space-y-2 text-center">
                            <p className="text-sm font-medium text-gray-400 uppercase tracking-widest">Baby Fund</p>
                            <h2 className="text-4xl font-serif text-[#4A4A4A]">$12,500</h2>
                            <p className="text-sm text-[#95E1D3] font-medium flex items-center justify-center gap-1">
                                <Sparkles className="w-3 h-3" />
                                You're doing great, Mama
                            </p>
                        </div>
                    </div>

                    {/* App Body */}
                    <div className="p-6 space-y-6 overflow-y-auto">
                        {/* Monthly Insight */}
                        <div className="bg-white p-5 rounded-3xl shadow-sm border border-white">
                            <div className="flex gap-4 items-center">
                                <div className="w-12 h-12 rounded-full bg-[#95E1D3]/10 flex items-center justify-center shrink-0">
                                    <Heart className="w-6 h-6 text-[#95E1D3] fill-current" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#4A4A4A] text-sm">Peace of Mind</h3>
                                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">Your 12-week bonding time is fully covered. Breathe easy.</p>
                                </div>
                            </div>
                        </div>

                        {/* Recent Activity */}
                        <div>
                            <div className="flex justify-between items-end mb-4 px-2">
                                <h3 className="font-bold text-[#4A4A4A] text-lg font-serif">Nesting Wishlist</h3>
                                <span className="text-xs text-[#FF6B6B] font-medium">View all</span>
                            </div>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-white shadow-sm group hover:shadow-md transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-[#FAF3E0] rounded-full flex items-center justify-center text-xl group-hover:scale-110 transition-transform">🍼</div>
                                        <div>
                                            <p className="font-bold text-[#4A4A4A] text-sm">Dream Stroller</p>
                                            <p className="text-xs text-gray-400">Saved for Oct 15</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="font-bold text-[#4A4A4A] text-sm block">$450</span>
                                        <span className="text-[10px] text-[#95E1D3] font-bold">READY</span>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-white shadow-sm group hover:shadow-md transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-[#FAF3E0] rounded-full flex items-center justify-center text-xl group-hover:scale-110 transition-transform">🌿</div>
                                        <div>
                                            <p className="font-bold text-[#4A4A4A] text-sm">Nursery Decor</p>
                                            <p className="text-xs text-gray-400">Goal: Nov 01</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="font-bold text-[#4A4A4A] text-sm block">$120</span>
                                        <div className="w-12 h-1.5 bg-gray-100 rounded-full mt-1">
                                            <div className="w-2/3 h-full bg-[#FFD166] rounded-full"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* FAB */}
                    <div className="absolute bottom-8 right-8 w-16 h-16 bg-[#4A4A4A] rounded-full flex items-center justify-center shadow-xl shadow-[#4A4A4A]/20 text-white hover:scale-105 transition-transform cursor-pointer">
                        <Sparkles className="w-6 h-6" />
                    </div>
                </div>
            </PhoneMockup>
        </div>
      </div>
    </div>
  );
};
