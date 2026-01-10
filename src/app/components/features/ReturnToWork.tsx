import React from 'react';
import { PhoneMockup } from '../ui/PhoneMockup';
import { Scale, Briefcase, Home, Heart } from 'lucide-react';

export const ReturnToWork = () => {
  return (
    <div className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1 space-y-8">
          <h2 className="text-3xl md:text-5xl font-serif font-medium text-[#4A4A4A] leading-tight">
            Your career, <br/>
            <span className="text-[#F38181]">your choice.</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed font-light">
            Deciding between returning to work or staying home is personal. Pouch helps you model different scenarios so you can make the decision that feels right for your heart and your household.
          </p>
          <ul className="space-y-4">
             <li className="flex items-center text-[#5A5A5A]">
              <div className="w-8 h-8 rounded-full bg-[#FFEBEE] flex items-center justify-center mr-3">
                 <Scale className="w-4 h-4 text-[#F38181]" />
              </div>
              <span className="font-medium">Compare options side-by-side</span>
            </li>
             <li className="flex items-center text-[#5A5A5A]">
               <div className="w-8 h-8 rounded-full bg-[#FFEBEE] flex items-center justify-center mr-3">
                 <Scale className="w-4 h-4 text-[#F38181]" />
               </div>
              <span className="font-medium">See the true impact of childcare costs</span>
            </li>
             <li className="flex items-center text-[#5A5A5A]">
               <div className="w-8 h-8 rounded-full bg-[#FFEBEE] flex items-center justify-center mr-3">
                 <Scale className="w-4 h-4 text-[#F38181]" />
               </div>
              <span className="font-medium">Find your family's financial balance</span>
            </li>
          </ul>
        </div>
        
        <div className="flex-1 flex justify-center">
           <PhoneMockup className="h-[600px] w-[300px] border-4 border-[#FAF3E0] shadow-2xl shadow-gray-100">
             <div className="h-full bg-[#FAF3E0]/30 flex flex-col">
               <div className="p-8 bg-white border-b border-gray-50 pb-6">
                 <p className="text-xs text-gray-400 font-bold uppercase tracking-widest text-center mb-1">Scenario Planning</p>
                 <h3 className="text-xl font-serif text-[#4A4A4A] text-center">Finding Balance</h3>
               </div>
               
               <div className="p-5 flex-1 overflow-y-auto space-y-4">
                 
                 {/* Scenario A */}
                 <div className="bg-white p-5 rounded-2xl shadow-sm border border-white relative overflow-hidden group hover:border-[#95E1D3]/50 transition-colors">
                   <div className="absolute top-0 left-0 w-1 h-full bg-[#95E1D3]"></div>
                   <div className="flex justify-between items-center mb-4">
                     <div className="flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-[#95E1D3]" />
                        <span className="text-sm font-bold text-[#4A4A4A]">Return to Work</span>
                     </div>
                     <span className="text-[10px] bg-[#E0F2F1] text-[#26A69A] px-2 py-1 rounded-full font-bold">OPTION A</span>
                   </div>
                   <div className="space-y-3">
                     <div className="flex justify-between text-sm">
                       <span className="text-gray-500">Monthly Salary</span>
                       <span className="font-medium text-gray-900">$4,500</span>
                     </div>
                     <div className="flex justify-between text-sm">
                       <span className="text-gray-400">Childcare Invest.</span>
                       <span className="font-medium text-[#F38181]">-$1,800</span>
                     </div>
                     <div className="pt-3 border-t border-gray-50 flex justify-between items-center">
                       <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Family Net</span>
                       <span className="text-lg font-bold text-[#95E1D3]">$2,400</span>
                     </div>
                   </div>
                 </div>

                 {/* Scenario B */}
                 <div className="bg-white/60 p-5 rounded-2xl shadow-sm border border-white relative overflow-hidden group hover:bg-white transition-colors">
                   <div className="absolute top-0 left-0 w-1 h-full bg-gray-300"></div>
                   <div className="flex justify-between items-center mb-4">
                     <div className="flex items-center gap-2">
                        <Home className="w-4 h-4 text-gray-400" />
                        <span className="text-sm font-bold text-[#4A4A4A]">Stay at Home</span>
                     </div>
                     <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-1 rounded-full font-bold">OPTION B</span>
                   </div>
                   <div className="space-y-3">
                     <div className="flex justify-between text-sm">
                       <span className="text-gray-500">Partner Income</span>
                       <span className="font-medium text-gray-900">$5,200</span>
                     </div>
                     <div className="flex justify-between text-sm">
                       <span className="text-gray-400">Childcare Savings</span>
                       <span className="font-medium text-[#95E1D3] flex items-center gap-1">
                         <Heart className="w-3 h-3" />
                         Priceless
                       </span>
                     </div>
                     <div className="pt-3 border-t border-gray-50 flex justify-between items-center">
                       <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Family Net</span>
                       <span className="text-lg font-bold text-gray-500">$5,200</span>
                     </div>
                   </div>
                 </div>

               </div>
             </div>
          </PhoneMockup>
        </div>
      </div>
    </div>
  );
};
