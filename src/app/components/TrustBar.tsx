import React from 'react';
import { ShieldCheck, CloudOff, Database, WifiOff } from 'lucide-react';

const trustItems = [
  { icon: ShieldCheck, text: "No account required" },
  { icon: CloudOff, text: "No cloud storage" },
  { icon: Database, text: "No data selling" },
  { icon: WifiOff, text: "Works offline" },
];

export const TrustBar = () => {
  return (
    <div className="bg-white py-8 border-y border-gray-100">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {trustItems.map((item, index) => (
            <div key={index} className="flex flex-col items-center justify-center text-center space-y-2">
              <div className="p-3 bg-[#FAF3E0] rounded-full text-[#FF6B6B]">
                <item.icon size={24} />
              </div>
              <span className="text-sm font-medium text-[#4A4A4A]">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
