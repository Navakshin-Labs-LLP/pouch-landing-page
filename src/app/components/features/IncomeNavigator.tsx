import React from 'react';
import { PhoneMockup } from '../ui/PhoneMockup';
import { Heart, ShieldCheck, Sparkles, Calendar } from 'lucide-react';

export const IncomeNavigator = () => {
  return (
    <div className="py-24 bg-[#FAF3E0]">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row-reverse items-center gap-16">
        <div className="flex-1 space-y-8">
          <h2 className="text-3xl md:text-5xl font-bold text-[#4A4A4A] font-sans leading-tight">
            Focus on your baby, <br/>
            <span className="text-[#FF6B6B]">we'll handle the numbers.</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Pregnancy is a journey of love, not financial stress. Pouch gently guides you through your income timeline, helping you weave together benefits and savings so you can step into motherhood with a full heart and a secure plan.
          </p>
          <ul className="space-y-6">
            <li className="flex items-start text-[#4A4A4A]">
              <div className="w-10 h-10 rounded-full bg-[#95E1D3]/20 flex items-center justify-center mr-4 mt-1 shrink-0">
                 <Calendar className="w-5 h-5 text-[#2A524D]" />
              </div>
              <div>
                 <span className="font-bold text-lg block mb-1">A Roadmap Designed for You</span>
                 <span className="text-base text-gray-500 leading-relaxed">Visualize your leave week by week, bringing clarity to what’s coming so you can rest easy.</span>
              </div>
            </li>
            <li className="flex items-start text-[#4A4A4A]">
               <div className="w-10 h-10 rounded-full bg-[#F38181]/20 flex items-center justify-center mr-4 mt-1 shrink-0">
                 <ShieldCheck className="w-5 h-5 text-[#F38181]" />
               </div>
               <div>
                 <span className="font-bold text-lg block mb-1">Support Where You Need It</span>
                 <span className="text-base text-gray-500 leading-relaxed">We quietly spot any dips in income and help you plan gentle adjustments to keep your family secure.</span>
               </div>
            </li>
            <li className="flex items-start text-[#4A4A4A]">
               <div className="w-10 h-10 rounded-full bg-[#FFD166]/20 flex items-center justify-center mr-4 mt-1 shrink-0">
                 <Heart className="w-5 h-5 text-[#D4A017]" />
               </div>
               <div>
                 <span className="font-bold text-lg block mb-1">Nurturing Your Nest Egg</span>
                 <span className="text-base text-gray-500 leading-relaxed">Simple, manageable steps today that ensure you're fully present for every precious moment later.</span>
               </div>
            </li>
          </ul>
        </div>
        
        <div className="flex-1 flex justify-center">
          <PhoneMockup className="h-[600px] w-[300px] shadow-2xl shadow-[#FF6B6B]/10">
             <div className="h-full bg-white flex flex-col">
               {/* Header */}
               <div className="p-8 bg-[#4A4A4A] text-white rounded-b-[2rem]">
                 <p className="text-xs font-medium opacity-80 uppercase tracking-widest mb-2">My Peace of Mind</p>
                 <h3 className="text-2xl font-serif">Leave Plan</h3>
               </div>
               
               <div className="flex-1 overflow-y-auto p-6 space-y-6">
                 
                 {/* Summary Card */}
                 <div className="bg-[#FAF3E0]/50 p-5 rounded-2xl border border-[#FAF3E0]">
                    <div className="flex justify-between items-center mb-3">
                        <span className="text-xs font-bold text-[#4A4A4A] uppercase tracking-wider">Status</span>
                        <div className="flex items-center gap-1.5 bg-[#95E1D3]/20 text-[#2A524D] text-[11px] font-bold px-3 py-1 rounded-full">
                           <CheckCircle2 className="w-3 h-3" />
                           SECURE
                        </div>
                    </div>
                    <p className="text-xl font-serif text-[#4A4A4A] mb-1">You are covered.</p>
                    <p className="text-sm text-gray-500 leading-relaxed">Your plan fully covers your 12 weeks of bonding time.</p>
                 </div>

                 {/* Gentle Suggestion */}
                 <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#FFD166]/20 flex items-center justify-center shrink-0">
                        <Sparkles className="w-4 h-4 text-[#D4A017]" />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-[#4A4A4A]">A Gentle Suggestion</p>
                        <p className="text-xs text-gray-500 leading-relaxed mt-1">We found a way to bridge your final weeks comfortably. A small monthly save makes this time purely yours.</p>
                    </div>
                 </div>

                 {/* Timeline Items */}
                 <div className="space-y-4 pt-2">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-2">Timeline</p>
                    
                    {/* Paid Week */}
                    <div className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-xl transition-all group">
                        <div className="w-1 h-12 bg-[#95E1D3] rounded-full group-hover:h-14 transition-all"></div>
                        <div className="flex-1">
                            <p className="text-sm font-bold text-[#4A4A4A]">Weeks 1-4</p>
                            <p className="text-xs text-gray-500">Employer Pay</p>
                        </div>
                        <span className="text-xs font-medium text-gray-400">Full Pay</span>
                    </div>

                    {/* Partial Week */}
                    <div className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-xl transition-all group">
                        <div className="w-1 h-12 bg-[#FFD166] rounded-full group-hover:h-14 transition-all"></div>
                        <div className="flex-1">
                            <p className="text-sm font-bold text-[#4A4A4A]">Weeks 5-8</p>
                            <p className="text-xs text-gray-500">State Benefits</p>
                        </div>
                        <span className="text-xs font-medium text-gray-400">Partial</span>
                    </div>

                    {/* Bridge Week */}
                    <div className="flex items-center gap-4 p-3 bg-[#FAF3E0]/30 rounded-xl border border-[#FAF3E0] group">
                        <div className="w-1 h-12 bg-[#FF6B6B] rounded-full group-hover:h-14 transition-all"></div>
                        <div className="flex-1">
                            <p className="text-sm font-bold text-[#4A4A4A]">Weeks 9-12</p>
                            <p className="text-xs text-[#FF6B6B] font-medium">Covered by Savings</p>
                        </div>
                        <Heart className="w-4 h-4 text-[#FF6B6B] opacity-50" />
                    </div>
                 </div>
               </div>

               {/* Bottom CTA */}
               <div className="p-6 bg-white border-t border-gray-50">
                  <div className="bg-[#4A4A4A] text-white p-4 rounded-xl text-center shadow-lg shadow-[#4A4A4A]/10">
                    <p className="text-xs opacity-70 mb-1">Your Comfort Plan</p>
                    <p className="text-sm font-medium">Save $450/mo to fully enjoy your time off</p>
                  </div>
               </div>
             </div>
          </PhoneMockup>
        </div>
      </div>
    </div>
  );
};

// Import necessary icon for status check
import { CheckCircle2 } from 'lucide-react';
