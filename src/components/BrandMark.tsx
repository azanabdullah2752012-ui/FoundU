import React from 'react';

/** FoundU lockup using Pickle Corp's official torch mark. */
export const BrandMark: React.FC = () => (
  <span className="flex items-center gap-3">
    <svg viewBox="0 0 120 150" className="h-10 w-8 shrink-0" role="img" aria-label="Pickle Corp torch mark">
      <path d="M41 71C36 67 29 55 29 44c0-8 5-14 9-19 .8 3.5 3 8 6 9.5-1-7.5 1-19.5 10-26.5 1 4 3 8.5 4 11.5 2.5-6.5 7-10.5 9-13.5 1 8 4 15 11 20-2.5 2.5-4.5 6-4.5 10 5-4 10.5-3.5 13.5-.5 5 5 5 14.5 1 23.5-3 6-9 11-15 11H41Z" fill="#1076fc" />
      <path d="M49 71c-4-5-6-12-4-19 2-6 6-12 7-18 2.5 6 6 11 9 17 3 6 4 13 2 20H49Z" fill="#F4EFE6" />
      <path d="M23 73h74c1.6 0 3 1.4 2.8 3l-3.3 10c-.3 1.2-1.4 2-2.7 2H26.2c-1.3 0-2.4-.8-2.7-2l-3.3-10c-.2-1.6 1.2-3 2.8-3Z" fill="#121011" />
      <rect x="33" y="78" width="20" height="3.5" rx="1.75" fill="#F4EFE6" />
      <path d="m32 92 12 48c.5 2.5 2.5 4 5 4h22c2.5 0 4.5-1.5 5-4l12-48H32Z" fill="#121011" />
      <path d="m40 98 7 34c.3 1.5 1.7 2.5 3.2 2.5 1.6 0 2.9-1.3 2.6-2.9l-6.8-33.2c-.3-1.5-1.7-2.5-3.2-2.5-1.6 0-2.9 1.3-2.6 2.9Z" fill="#F4EFE6" />
    </svg>
    <span className="text-left"><span className="block text-lg font-extrabold leading-none tracking-[-0.03em] text-[#211B18]">FoundU</span><span className="hidden text-[10px] font-bold uppercase tracking-[0.12em] text-[#857A6C] sm:block">A Pickle Corp product</span></span>
  </span>
);
