import React, { useState } from 'react';
import { PhoneMockup } from '../ui/PhoneMockup';
import { Check, Sparkles, Stethoscope, Baby, RockingChair } from 'lucide-react';

export const BabyCostProjector = () => {
  const [gear, setGear] = useState(1500);
  const [childcare, setChildcare] = useState(800);
  const [medical, setMedical] = useState(1200);

  const total = gear + childcare + medical;

  return (
    <div className="py-24 bg-[#FAF3E0]">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row-reverse items-center gap-16">
        <div className="flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/60 rounded-full text-xs font-bold text-[#FF6B6B] uppercase tracking-wider mb-2">
            <Sparkles className="w-3 h-3" />
            Nesting Mode
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-medium text-[#4A4A4A] leading-tight">
            Preparing for <br/>
            your new arrival.
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed font-light">
            Nesting is about more than just a nursery. It's about feeling ready. Estimate what you'll need for your first year, from essential gear to wellness care, tailored to your family's lifestyle.
          </p>
          <ul className="space-y-4">
             <li className="flex items-center text-[#5A5A5A]">
              <div className="w-6 h-6 rounded-full bg-[#95E1D3] flex items-center justify-center mr-3 text-white">
                <Check className="w-3 h-3" />
              </div>
              Curated checklists for every stage
            </li>
             <li className="flex items-center text-[#5A5A5A]">
              <div className="w-6 h-6 rounded-full bg-[#95E1D3] flex items-center justify-center mr-3 text-white">
                <Check className="w-3 h-3" />
              </div>
              Local cost benchmarks to guide you
            </li>
             <li className="flex items-center text-[#5A5A5A]">
              <div className="w-6 h-6 rounded-full bg-[#95E1D3] flex items-center justify-center mr-3 text-white">
                <Check className="w-3 h-3" />
              </div>
              Distinguish one-time buys from monthly needs
            </li>
          </ul>
        </div>
        
        <div className="flex-1 flex justify-center">
          <PhoneMockup className="h-[600px] w-[300px] shadow-2xl shadow-[#FF6B6B]/10">
             <div className="h-full bg-white flex flex-col">
               <div className="p-8 bg-[#95E1D3] rounded-b-[2rem] shadow-sm relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10"></div>
                 <p className="text-xs text-[#2A524D] font-bold uppercase tracking-widest mb-1 opacity-80">First Year Investment</p>
                 <h3 className="text-4xl font-serif text-[#1e3b37] mt-1">${total.toLocaleString()}</h3>
                 <p className="text-xs text-[#2A524D] mt-2 opacity-80">Adjusted for your location</p>
               </div>
               
               <div className="p-6 space-y-8 overflow-y-auto flex-1">
                 
                 <div className="space-y-4">
                   <div className="flex items-center gap-3 mb-2">
                     <div className="w-8 h-8 rounded-full bg-[#FFEBEE] flex items-center justify-center">
                        <RockingChair className="w-4 h-4 text-[#FF6B6B]" />
                     </div>
                     <div className="flex-1">
                        <label className="text-sm font-bold text-[#4A4A4A] block">Nursery & Gear</label>
                        <span className="text-xs text-gray-400">Strollers, car seats, furniture</span>
                     </div>
                     <span className="text-sm text-[#FF6B6B] font-bold bg-[#FFEBEE] px-2 py-1 rounded-md">${gear}</span>
                   </div>
                   <input 
                      type="range" 
                      min="500" 
                      max="5000" 
                      step="100"
                      value={gear}
                      onChange={(e) => setGear(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-[#FF6B6B]"
                   />
                 </div>

                 <div className="space-y-4">
                   <div className="flex items-center gap-3 mb-2">
                     <div className="w-8 h-8 rounded-full bg-[#FFF3E0] flex items-center justify-center">
                        <Baby className="w-4 h-4 text-[#FF9800]" />
                     </div>
                     <div className="flex-1">
                        <label className="text-sm font-bold text-[#4A4A4A] block">Monthly Care</label>
                        <span className="text-xs text-gray-400">Daycare, nanny share, family</span>
                     </div>
                     <span className="text-sm text-[#FF9800] font-bold bg-[#FFF3E0] px-2 py-1 rounded-md">${childcare}<span className="text-[10px] font-normal">/mo</span></span>
                   </div>
                   <input 
                      type="range" 
                      min="0" 
                      max="3000" 
                      step="50"
                      value={childcare}
                      onChange={(e) => setChildcare(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-[#FF9800]"
                   />
                 </div>

                 <div className="space-y-4">
                   <div className="flex items-center gap-3 mb-2">
                     <div className="w-8 h-8 rounded-full bg-[#E0F2F1] flex items-center justify-center">
                        <Stethoscope className="w-4 h-4 text-[#26A69A]" />
                     </div>
                     <div className="flex-1">
                        <label className="text-sm font-bold text-[#4A4A4A] block">Wellness & Care</label>
                        <span className="text-xs text-gray-400">Prenatal, delivery, pediatrician</span>
                     </div>
                     <span className="text-sm text-[#26A69A] font-bold bg-[#E0F2F1] px-2 py-1 rounded-md">${medical}</span>
                   </div>
                   <input 
                      type="range" 
                      min="0" 
                      max="8000" 
                      step="100"
                      value={medical}
                      onChange={(e) => setMedical(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-[#26A69A]"
                   />
                 </div>

               </div>
             </div>
          </PhoneMockup>
        </div>
      </div>
    </div>
  );
};
