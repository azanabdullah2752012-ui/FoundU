import React from 'react';
import type { ActId, DisciplineTrack, ActModule, MasteryLevel } from '../../types';
import { CURRICULUM_ACTS, UNIT_TESTS } from '../../data/curriculum';
import { Check, ChevronRight, BookOpen, Trophy } from 'lucide-react';
import { sound } from '../../utils/sound';

interface KhanSidebarProps {
  activeTrack: DisciplineTrack;
  activeActId: ActId;
  completedActs: ActId[];
  unitMastery: Record<DisciplineTrack, MasteryLevel>;
  onSelectTrack: (track: DisciplineTrack) => void;
  onSelectAct: (actId: ActId) => void;
  onStartUnitTest: (track: DisciplineTrack) => void;
}

const TRACK_CONFIG: {
  id: DisciplineTrack;
  unitNumber: string;
  title: string;
  icon: string;
  color: string;
}[] = [
  {
    id: 'grammar',
    unitNumber: 'Unit 1',
    title: 'Words & Sentences',
    icon: '✍️',
    color: '#005b32',
  },
  {
    id: 'math',
    unitNumber: 'Unit 2',
    title: 'Numbers & Math',
    icon: '📐',
    color: '#2563EB',
  },
  {
    id: 'logic',
    unitNumber: 'Unit 3',
    title: 'Logic & Thinking',
    icon: '💡',
    color: '#7C3AED',
  },
];

export const KhanSidebar: React.FC<KhanSidebarProps> = ({
  activeTrack,
  activeActId,
  completedActs,
  unitMastery,
  onSelectTrack,
  onSelectAct,
  onStartUnitTest,
}) => {
  return (
    <aside className="w-full lg:w-80 shrink-0 space-y-5">
      {/* Course Overview Card */}
      <div className="bg-white rounded-3xl border border-[#D8E6D7] p-5 shadow-xs space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[#005b32] uppercase tracking-wider">
          <BookOpen className="w-4 h-4 text-[#248b46]" />
          <span>Foundations Course</span>
        </div>
        <div>
          <h2 className="text-lg font-extrabold text-[#0F2417] leading-tight">
            Your learning paths
          </h2>
          <p className="text-xs text-[#4A6B53] mt-1 leading-relaxed">
            Sequential units with hands-on discovery and mastery checks.
          </p>
        </div>
      </div>

      {/* Units Accordion List */}
      <div className="space-y-3">
        {TRACK_CONFIG.map((track) => {
          const isSelectedTrack = activeTrack === track.id;
          const trackLessons: ActModule[] = CURRICULUM_ACTS.filter((a: ActModule) => a.track === track.id);
          const completedInTrack = trackLessons.filter((a: ActModule) => completedActs.includes(a.id)).length;
          const trackPercent = Math.round((completedInTrack / trackLessons.length) * 100);

          return (
            <div
              key={track.id}
              className={`rounded-3xl border transition-all duration-200 overflow-hidden ${
                isSelectedTrack
                  ? 'bg-white border-[#005b32] ring-2 ring-[#005b32]/10 shadow-xs'
                  : 'bg-white/80 border-[#D8E6D7] hover:border-[#A2D89A] hover:bg-white'
              }`}
            >
              {/* Unit Header Button */}
              <button
                type="button"
                onClick={() => onSelectTrack(track.id)}
                aria-expanded={isSelectedTrack}
                aria-controls={`unit-lessons-${track.id}`}
                className="w-full p-4 flex items-center justify-between text-left cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-2xl shrink-0">{track.icon}</span>
                  <div className="min-w-0">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#6B8B74] block">
                      {track.unitNumber}
                    </span>
                    <h3 className="font-extrabold text-sm text-[#0F2417] leading-snug truncate">
                      {track.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {/* Unit Progress Chip */}
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                      completedInTrack === trackLessons.length
                        ? 'bg-[#E8F5E9] text-[#005b32]'
                        : 'bg-[#F4F7F4] text-[#4A6B53]'
                    }`}
                  >
                    {completedInTrack}/{trackLessons.length}
                  </span>
                  <ChevronRight
                    className={`w-4 h-4 text-[#6B8B74] transition-transform duration-200 ${
                      isSelectedTrack ? 'rotate-90 text-[#005b32]' : ''
                    }`}
                  />
                </div>
              </button>

              {/* Progress Bar under Unit */}
              <div className="h-1 w-full bg-[#EDF3ED]">
                <div
                  className="h-full bg-[#248b46] transition-all duration-500"
                  style={{ width: `${trackPercent}%` }}
                />
              </div>

              {/* Lessons Stack inside Unit (Khan Academy Lesson Tree) */}
              {isSelectedTrack && (
                <div id={`unit-lessons-${track.id}`} className="p-2 space-y-1 bg-[#FAFBF9] border-t border-[#E2EDE2]">
                  {trackLessons.map((lesson: ActModule, idx: number) => {
                    const isLessonActive = activeActId === lesson.id;
                    const isMastered = completedActs.includes(lesson.id);

                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => {
                          sound.playClick(340);
                          onSelectAct(lesson.id);
                        }}
                        aria-current={isLessonActive ? 'step' : undefined}
                        className={`w-full p-3 rounded-2xl text-left transition-all flex items-center justify-between gap-3 cursor-pointer ${
                          isLessonActive
                            ? 'bg-[#005b32] text-white shadow-xs font-bold'
                            : 'hover:bg-white text-[#0F2417]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {/* Khan Academy Mastery Node Icon */}
                          <div
                            className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold transition-all ${
                              isLessonActive
                                ? 'bg-white/20 text-white'
                                : isMastered
                                ? 'bg-[#E8F5E9] text-[#005b32]'
                                : 'bg-[#EDF3ED] text-[#6B8B74]'
                            }`}
                          >
                            {isMastered ? <Check className="w-3.5 h-3.5 text-[#248b46]" /> : idx + 1}
                          </div>

                          <div className="min-w-0">
                            <span
                              className={`text-xs block leading-tight truncate ${
                                isLessonActive ? 'text-white' : 'text-[#0F2417]'
                              }`}
                            >
                              {lesson.title}
                            </span>
                            <span
                              className={`text-[10px] block leading-none mt-0.5 ${
                                isLessonActive ? 'text-[#a2d89a]' : 'text-[#6B8B74]'
                              }`}
                            >
                              {lesson.estimatedMinutes} min · {lesson.practice.length} items
                            </span>
                          </div>
                        </div>

                        {/* Khan Mastery Status */}
                        {isMastered && (
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md shrink-0 ${
                              isLessonActive ? 'bg-white/20 text-white' : 'bg-[#E8F5E9] text-[#005b32]'
                            }`}
                          >
                            Mastered
                          </span>
                        )}
                      </button>
                    );
                  })}

                  {/* Khan Academy Unit Mastery Test Challenge Card */}
                  <div className="pt-2 pb-1 border-t border-[#E2EDE2] mt-2">
                    <button
                      type="button"
                      onClick={() => {
                        sound.playFanfare();
                        onStartUnitTest(track.id);
                      }}
                      className="w-full p-3 rounded-2xl bg-[#F5FAF5] border border-[#C8E6C9] hover:border-[#248b46] text-left transition-all flex items-center justify-between gap-3 cursor-pointer group shadow-xs hover:shadow-sm"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-7 h-7 rounded-xl bg-[#E9A03F]/20 text-[#D97706] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                          <Trophy className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <span className="text-xs font-black text-[#0F2417] block leading-tight">
                            Path check
                          </span>
                          <span className="text-[10px] text-[#8C6D1F] block leading-none mt-0.5 font-medium">
                            {UNIT_TESTS[track.id]?.challenges.length || 4} questions to review the path
                          </span>
                        </div>
                      </div>

                      <div className="shrink-0">
                        {unitMastery[track.id] === 'mastered' ? (
                          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#005b32] text-white">
                            ✓ Path complete
                          </span>
                        ) : unitMastery[track.id] === 'level_1' ? (
                          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#248b46] text-white">
                            In progress
                          </span>
                        ) : unitMastery[track.id] === 'practiced' ? (
                          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#E9A03F] text-white">
                            Practised
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-[#8C6D1F] border border-[#E9A03F]/40 group-hover:bg-[#E9A03F] group-hover:text-white transition-colors">
                            Start path check
                          </span>
                        )}
                      </div>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
};
