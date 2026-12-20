import React, { useState } from 'react';
import type { ActModule } from '../../types';
import { Eye, ArrowRight, Zap, XCircle, CheckCircle2 } from 'lucide-react';
import { sound } from '../../utils/sound';

interface ConceptGuideProps {
  module: ActModule;
  isOpenDefault?: boolean;
}

export const ConceptGuide: React.FC<ConceptGuideProps> = ({ module, isOpenDefault = true }) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(isOpenDefault);
  const { blueprint } = module;

  const toggleExpanded = () => {
    sound.playClick();
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="rounded-2xl bg-white border border-[#D8E6D7] shadow-xs overflow-hidden transition-all duration-200">
      {/* 1. Interactive Header Bar */}
      <div
        onClick={toggleExpanded}
        className="p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-[#F9FAF9] transition-colors select-none"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleExpanded();
          }
        }}
        aria-expanded={isExpanded}
        aria-label="Toggle Visual Blueprint"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-[#E8F5E9] border border-[#C8E6C9] flex items-center justify-center shrink-0 text-[#005b32]">
            <Eye className="w-4 h-4" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#005b32]">
                Quick Visual Guide
              </span>
              <span className="text-xs text-[#C8DBC8]">·</span>
              <span className="text-[11px] text-[#6B8B74] font-medium hidden sm:inline">
                The Simple Trick
              </span>
            </div>
            <h3 className="display-type text-lg sm:text-xl text-[#0F2417]">
              {blueprint.headline}
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleExpanded();
          }}
          className="text-xs font-semibold text-[#3D5947] bg-[#EDF3ED] px-3 py-1.5 rounded-lg border border-[#D8E6D7] hover:bg-[#E2EDE2] transition-colors shrink-0 cursor-pointer"
        >
          {isExpanded ? 'Hide Guide' : 'Show Guide'}
        </button>
      </div>

      {/* 2. Graphical Blueprint Canvas (NO PARAGRAPHS) */}
      {isExpanded && (
        <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-[#E2EDE2] bg-[#FAFBF9] space-y-5 animate-fadeIn">
          {/* A. The Visual Schematic Nodes Flow */}
          <div className="p-4 rounded-xl bg-white border border-[#D8E6D7] shadow-2xs space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#6B8B74] uppercase tracking-wider text-[10px] font-bold">
                Schematic Flow:
              </span>
              <span className="text-[#005b32] font-semibold text-[11px] bg-[#E8F5E9] px-2 py-0.5 rounded-md border border-[#C8E6C9]">
                {blueprint.formula}
              </span>
            </div>

            {/* Visual Node Diagram */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {blueprint.nodes.map((node, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl border border-[#D8E6D7] bg-[#F4F7F4] flex items-center gap-3.5 shadow-2xs relative overflow-hidden"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 shadow-xs"
                    style={{ backgroundColor: `${node.color}15`, color: node.color }}
                  >
                    {node.symbol}
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase font-bold tracking-wider block" style={{ color: node.color }}>
                      {node.badge}
                    </span>
                    <div className="font-sans text-sm font-bold text-[#0F2417] leading-tight">
                      {node.label}
                    </div>
                    <div className="text-[11px] text-[#4A6B53] font-sans leading-tight pt-0.5">
                      {node.role}
                    </div>
                  </div>
                  {i < blueprint.nodes.length - 1 && (
                    <div className="hidden sm:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10">
                      <div className="w-5 h-5 rounded-full bg-white border border-[#D8E6D7] flex items-center justify-center text-[#6B8B74] shadow-2xs">
                        <ArrowRight className="w-2.5 h-2.5" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* B. Visual Side-by-Side Contrast (What Fails vs What Works) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* The Trap (Failure) */}
            <div className="p-4 rounded-xl bg-[#FFFDF7] border border-[#FED7AA] space-y-2 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-bold text-[#C2410C]">
                <XCircle className="w-4 h-4 text-[#EA580C] shrink-0" />
                <span>{blueprint.contrast.badTag}</span>
              </div>
              <div className="font-sans font-medium text-sm text-[#7C2D12] italic bg-white p-2.5 rounded-lg border border-[#FED7AA]">
                {blueprint.contrast.badExample}
              </div>
              <div className="text-xs text-[#9A3412] leading-relaxed">
                <strong>Why it fails:</strong> {blueprint.contrast.badReason}
              </div>
            </div>

            {/* The Solution (Success) */}
            <div className="p-4 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] space-y-2 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-bold text-[#15803D]">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>{blueprint.contrast.goodTag}</span>
              </div>
              <div className="font-sans font-medium text-sm text-[#14532D] italic bg-white p-2.5 rounded-lg border border-[#BBF7D0]">
                {blueprint.contrast.goodExample}
              </div>
              <div className="text-xs text-[#166534] leading-relaxed">
                <strong>Why it works:</strong> {blueprint.contrast.goodReason}
              </div>
            </div>
          </div>

          {/* C. The 1-Line Punchline */}
          <div className="p-3 bg-[#EDF3ED] border border-[#D8E6D7] rounded-xl flex items-center gap-2.5 shadow-2xs">
            <Zap className="w-4 h-4 text-[#005b32] shrink-0" />
            <div className="text-xs text-[#005b32] font-bold leading-tight">
              <strong>The Rule:</strong> {blueprint.rulePunch}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
