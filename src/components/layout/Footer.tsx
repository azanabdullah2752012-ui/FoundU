import React from 'react';
import { Gummy } from '../brand/Gummy';
import { PickleCorpTorchIcon } from '../brand/PickleCorpLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#E8E5DD] bg-[#FAF9F5] mt-auto py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-2">
              <span className="font-bold text-base tracking-tight text-[#1C1917]">
                FOUNDU
              </span>
              <span className="text-[#9E9B93] text-xs font-mono">/</span>
              <span className="text-xs font-mono uppercase tracking-widest text-[#6B6861]">
                Understand the basics
              </span>
            </div>
            <p className="text-sm text-[#6B6861] leading-relaxed max-w-md">
              Foundu is a calm learning space dedicated strictly to foundational
              knowledge. No gamified clutter, no badges, no embarrassment. Just
              clear, patient intuition.
            </p>
          </div>

          <div className="md:col-span-6 space-y-3 md:text-right">
            <blockquote className="text-sm font-medium text-[#1C1917] italic">
              “That’s okay. Let’s start from the beginning.”
            </blockquote>
            <div className="flex items-center md:justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  if (typeof navigator !== 'undefined' && navigator.share) {
                    navigator.share({
                      title: 'FoundU: Understand the basics',
                      text: 'Visual, tactile math & science foundations with zero jargon by Pickle Corp.',
                      url: window.location.href,
                    }).catch(() => {});
                  } else {
                    navigator.clipboard.writeText(window.location.href);
                    alert('FoundU link copied to clipboard!');
                  }
                }}
                className="btn-tactile text-xs font-mono font-bold text-[#D45B34] hover:text-[#BC4B26] bg-[#FDF4F0] border border-[#F3C3B2] px-3 py-1 rounded-xl transition-colors cursor-pointer"
              >
                Share FoundU ↗
              </button>
            </div>
            <p className="text-xs text-[#9E9B93]">
              Foundation + U &nbsp;•&nbsp; Found + U &nbsp;•&nbsp; 100% Offline PWA Ready
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#E8E5DD]/60 flex flex-col sm:flex-row items-center justify-between text-xs text-[#9E9B93] gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5 px-2 py-1 bg-[#F2EFE9] border border-[#E8E5DD] rounded-md">
              <PickleCorpTorchIcon size={18} />
              <Gummy size="sm" color="terracotta" />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
              <span className="font-mono font-bold text-[#1C1917]">
                A Pickle Corp™ Production
              </span>
              <span className="hidden sm:inline text-[#E8E5DD]">•</span>
              <span className="font-mono text-[#6B6861]">
                Azan, Thanvi &amp; Viren • Favors over fiat
              </span>
            </div>
          </div>
          <span>© {new Date().getFullYear()} Foundu &amp; Pickle Corp.</span>
        </div>
      </div>
    </footer>
  );
};
