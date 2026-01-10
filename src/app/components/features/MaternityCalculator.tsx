import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PhoneMockup } from '../ui/PhoneMockup';
import { CalendarHeart, Leaf, ArrowRight } from 'lucide-react';

const data = [
  { name: 'Month 1', income: 4000, expenses: 3200 },
  { name: 'Month 2', income: 2400, expenses: 3500 }, // Gap here
  { name: 'Month 3', income: 2400, expenses: 3500 }, // Gap here
  { name: 'Month 4', income: 4000, expenses: 3300 },
];

export const MaternityCalculator = () => {
  return (
    <div className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1 space-y-8">
          <h2 className="text-3xl md:text-5xl font-serif font-medium text-[#4A4A4A] leading-tight">
            Visualize your <br/>
            <span className="text-[#95E1D3]">time together.</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed font-light">
            See your leave timeline unfold clearly. Pouch gently highlights where your income might change, helping you make small adjustments now so you can focus entirely on bonding later.
          </p>
          <ul className="space-y-4">
            <li className="flex items-center text-[#5A5A5A] group">
              <div className="w-8 h-8 rounded-full bg-[#FFEBEE] flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                <Leaf className="w-4 h-4 text-[#FF6B6B]" />
              </div>
              <span className="font-medium">Map out state & employer benefits</span>
            </li>
            <li className="flex items-center text-[#5A5A5A] group">
              <div className="w-8 h-8 rounded-full bg-[#E0F2F1] flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                <Leaf className="w-4 h-4 text-[#26A69A]" />
              </div>
              <span className="font-medium">Identify opportunities to save</span>
            </li>
            <li className="flex items-center text-[#5A5A5A] group">
              <div className="w-8 h-8 rounded-full bg-[#FFF3E0] flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                <Leaf className="w-4 h-4 text-[#FF9800]" />
              </div>
              <span className="font-medium">Create a bridge for peace of mind</span>
            </li>
          </ul>
        </div>
        
        <div className="flex-1 flex justify-center">
          <PhoneMockup className="h-[580px] w-[300px] border-4 border-[#FAF3E0] shadow-2xl shadow-[#95E1D3]/20">
             <div className="h-full bg-[#FAF3E0]/30 p-6 flex flex-col">
               <div className="mb-6">
                 <div className="flex items-center gap-2 mb-2">
                    <CalendarHeart className="w-5 h-5 text-[#FF6B6B]" />
                    <span className="text-xs font-bold text-[#FF6B6B] uppercase tracking-widest">Your Timeline</span>
                 </div>
                 <h3 className="text-xl font-serif text-[#4A4A4A]">Family Cash Flow</h3>
                 <p className="text-xs text-gray-500 mt-1">Projecting your comfort levels</p>
               </div>
               
               <div className="bg-white p-5 rounded-2xl shadow-sm mb-6 flex-1 max-h-[220px]">
                 <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={data} margin={{ top: 10, right: 0, left: -25, bottom: 0 }} barSize={12}>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                     <XAxis dataKey="name" tick={{fontSize: 10, fill: '#9CA3AF'}} axisLine={false} tickLine={false} dy={10} />
                     <YAxis tick={{fontSize: 10, fill: '#9CA3AF'}} axisLine={false} tickLine={false} />
                     <Tooltip 
                        cursor={{fill: '#FAF3E0', opacity: 0.4}}
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', fontFamily: 'sans-serif' }}
                     />
                     <Bar dataKey="income" fill="#95E1D3" radius={[4, 4, 4, 4]} name="Income" stackId="a" />
                     {/* Using a separate bar for visualization purposes in this mockup */}
                     <Bar dataKey="expenses" fill="#FFD166" radius={[4, 4, 4, 4]} name="Projected Needs" />
                   </BarChart>
                 </ResponsiveContainer>
               </div>

               <div className="bg-white p-5 rounded-2xl shadow-sm border border-white relative overflow-hidden group hover:shadow-md transition-all cursor-default">
                 <div className="absolute top-0 left-0 w-1 h-full bg-[#FFD166]"></div>
                 <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">Planning Insight</p>
                 <div className="flex justify-between items-end">
                    <div>
                        <p className="text-2xl font-serif text-[#4A4A4A]">$550<span className="text-sm font-sans text-gray-400 font-normal">/mo</span></p>
                        <p className="text-xs text-gray-500 mt-1">recommended savings goal</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#FAF3E0] flex items-center justify-center">
                        <ArrowRight className="w-4 h-4 text-[#4A4A4A]" />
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
