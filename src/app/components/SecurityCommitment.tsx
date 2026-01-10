import React from "react";
import { ShieldCheck, Lock, EyeOff } from "lucide-react";

export const SecurityCommitment = () => {
  return (
    <div className="bg-[#4A4A4A] py-24 text-center px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="inline-flex items-center justify-center p-5 bg-[#5A5A5A] rounded-2xl mb-2 shadow-inner">
          <ShieldCheck className="text-[#95E1D3] w-10 h-10" />
        </div>

        <h2 className="text-3xl md:text-5xl font-serif font-medium text-white leading-tight">
          Safe, secure, and supported.
        </h2>

        <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto font-light">
          Your family's future deserves the highest standard of
          protection. We use bank-level encryption to ensure
          your financial plans remain private, confidential, and
          accessible only to you.
        </p>

        <div className="pt-12 grid md:grid-cols-3 gap-6 text-left">
          <div className="bg-[#5A5A5A]/50 p-6 rounded-2xl border border-[#6A6A6A]">
            <div className="w-10 h-10 bg-[#4A4A4A] rounded-full flex items-center justify-center mb-4">
              <Lock className="w-5 h-5 text-[#95E1D3]" />
            </div>
            <h3 className="text-white font-bold mb-2">
              Bank-Level Security
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your data is encrypted with industry-leading
              standards, keeping your information safe at all
              times.
            </p>
          </div>

          <div className="bg-[#5A5A5A]/50 p-6 rounded-2xl border border-[#6A6A6A]">
            <div className="w-10 h-10 bg-[#4A4A4A] rounded-full flex items-center justify-center mb-4">
              <EyeOff className="w-5 h-5 text-[#F38181]" />
            </div>
            <h3 className="text-white font-bold mb-2">
              Strictly Private
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              We never sell your personal data. Your financial
              journey is yours alone to share.
            </p>
          </div>

          <div className="bg-[#5A5A5A]/50 p-6 rounded-2xl border border-[#6A6A6A]">
            <div className="w-10 h-10 bg-[#4A4A4A] rounded-full flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5 text-[#FFD166]" />
            </div>
            <h3 className="text-white font-bold mb-2">
              Secure Account
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your account is protected with advanced security
              features, giving you peace of mind.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};