import React from 'react';

export const Kangaroo = ({ className = "w-24 h-24" }: { className?: string }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      <path 
        d="M65 25C65 15 55 10 50 10C45 10 40 15 40 20C40 25 45 28 45 35L40 45C30 45 20 50 20 65C20 80 30 90 50 90C70 90 80 80 80 65C80 55 75 50 70 45L75 35C78 35 85 30 85 20" 
        stroke="currentColor" 
        strokeWidth="3" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M50 55C50 55 55 60 65 60" 
        stroke="currentColor" 
        strokeWidth="3" 
        strokeLinecap="round"
      />
      <circle cx="55" cy="18" r="2" fill="currentColor"/>
      <path 
        d="M45 65C45 65 45 75 55 75" 
        stroke="currentColor" 
        strokeWidth="3" 
        strokeLinecap="round"
      />
    </svg>
  );
};
