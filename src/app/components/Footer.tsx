import React, { useState } from 'react';
import { Kangaroo } from './ui/Kangaroo';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
import { isValidEmail, getEmailError } from '../utils/validation';

const FORMSPARK_FORM_ID = import.meta.env.VITE_FORMSPARK_FORM_ID;

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationError = getEmailError(email);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const response = await fetch(`https://submit-form.com/${FORMSPARK_FORM_ID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ email })
      });

      if (!response.ok) throw new Error('Failed to subscribe');

      toast.success("Thanks for subscribing!");
      setEmail('');

    } catch (error) {
      console.error(error);
      toast.error("Failed to subscribe. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-[#4A4A4A] text-white py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-white">
                        <Kangaroo className="w-5 h-5" />
                    </div>
                    <span className="text-xl font-bold tracking-tight">Pouch</span>
                </div>
                <p className="text-gray-400 max-w-sm">
                    Empowering parents with financial clarity and privacy. Built with ❤️ for moms and moms-to-be everywhere.
                </p>
            </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">© 2026 Pouch App Inc. All rights reserved.</p>
            <div className="flex flex-col md:flex-row items-center gap-6 text-sm text-gray-400">
                <a href="/privacy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="/terms" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Terms of Service</a>
                <span className="flex items-center gap-2 text-[#95E1D3] bg-[#95E1D3]/10 px-3 py-1 rounded-full text-xs font-medium">
                    <div className="w-1.5 h-1.5 bg-[#95E1D3] rounded-full"></div>
                    No data collection, all data local
                </span>
            </div>
        </div>
      </div>
    </footer>
  );
};
