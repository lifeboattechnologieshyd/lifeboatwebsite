import React from 'react';
import { Flame, ArrowUpRight, Sparkles } from 'lucide-react';
import { ACTIVE_BANNER_EVENTS } from '../data/instituteData.jsx';

export default function TopAnnouncementBar({ onOpenWorkshops, onNavigateSection }) {
  const repeatPerHalf =
    ACTIVE_BANNER_EVENTS.length <= 1 ? 4 : ACTIVE_BANNER_EVENTS.length < 4 ? 2 : 1;
  const halfTrack = Array.from({ length: repeatPerHalf }, () => ACTIVE_BANNER_EVENTS).flat();

  const handleClick = (evt) => {
    if (evt.openWorkshopsPage && onOpenWorkshops) {
      onOpenWorkshops();
      return;
    }
    if (onNavigateSection) {
      onNavigateSection(`#${evt.targetId}`);
    }
  };

  const renderTrackItems = (copyPrefix) =>
    halfTrack.map((evt, idx) => (
      <button
        key={`${copyPrefix}-${evt.id}-${idx}`}
        type="button"
        onClick={() => handleClick(evt)}
        style={{
          textShadow: '0 2px 10px rgba(6, 10, 45, 0.88), 0 1px 3px rgba(6, 10, 45, 0.95)',
        }}
        className="group inline-flex shrink-0 cursor-pointer items-center gap-2.5 px-2 py-0.5 text-sm font-black tracking-wide text-white transition-transform duration-200 hover:scale-[1.02] sm:text-[15px]"
      >
        <Sparkles className="h-4 w-4 shrink-0 text-[#FFE066] drop-shadow-[0_1px_4px_rgba(6,10,45,0.85)]" />
        <span className="font-black uppercase tracking-wider text-[#FFE066]">
          {evt.type}:
        </span>
        <span className="text-white transition-colors group-hover:text-[#A7FFCB]">
          {evt.label}
        </span>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#7CFFB2] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>
    ));

  return (
    <div className="relative z-50 w-full overflow-hidden bg-[#15185A] text-white shadow-[0_6px_24px_rgba(14,18,64,0.3)]">
      {/* Rich High-Contrast Futuristic 3D Holographic AI Neural Wave Background */}
      <img
        src="/images/top-banner-ai-bg.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_18%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0D1046]/35 via-[#131954]/28 to-[#053824]/35"
      />

      {/* Sweeping Holographic Light Shimmer */}
      <div
        aria-hidden="true"
        className="animate-banner-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />

      <div className="relative flex items-center">
        <button
          type="button"
          onClick={() => onOpenWorkshops && onOpenWorkshops()}
          style={{
            textShadow: '0 2px 10px rgba(6, 10, 45, 0.9), 0 1px 3px rgba(6, 10, 45, 0.95)',
          }}
          className="relative z-10 hidden shrink-0 cursor-pointer items-center gap-2 px-4 py-3 text-xs font-black tracking-wider uppercase text-[#A7FFCB] transition hover:text-white sm:flex sm:text-[13px]"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#14D968] opacity-95" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#14D968]" />
          </span>
          <Flame className="h-4 w-4 text-[#FFE066]" />
          Active Workshops &amp; Hackathons
        </button>

        <div
          className="flex-1 overflow-hidden py-3"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 28px, black calc(100% - 28px), transparent 100%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, black 28px, black calc(100% - 28px), transparent 100%)',
          }}
        >
          <div className="animate-marquee items-center">
            <div className="flex shrink-0 items-center gap-10 pr-10">{renderTrackItems('a')}</div>
            <div className="flex shrink-0 items-center gap-10 pr-10" aria-hidden="true">
              {renderTrackItems('b')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
