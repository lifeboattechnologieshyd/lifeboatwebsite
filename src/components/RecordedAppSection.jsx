import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Smartphone,
  Download,
  Wifi,
  ShieldCheck,
  ExternalLink,
  Sparkles,
  HelpCircle,
  ChevronDown,
  Headphones,
} from 'lucide-react';
import { APP_LINKS, APP_PREVIEW_TRACKS, SUPPORT_FAQS } from '../data/instituteData.jsx';

export default function RecordedAppSection({ onOpenBooking }) {
  const [activeTrackIdx, setActiveTrackIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const currentTrack = APP_PREVIEW_TRACKS[activeTrackIdx];

  return (
    <section id="support" className="relative z-10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          id="recorded-app"
          className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#191E63] via-[#272D85] to-[#064E3B] p-6 text-white shadow-[0_28px_80px_rgba(25,30,99,0.28)] sm:p-10 lg:p-12"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#00AD4A]/25 blur-[90px]" />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#14D968]/50 bg-[#00AD4A]/20 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#7CFFB2]">
                <Smartphone className="h-3.5 w-3.5" />
                Companion Mobile App • Recorded Classes
              </div>

              <h2 className="mt-4 font-display text-3xl font-black leading-tight text-white sm:text-5xl">
                {APP_LINKS.appName}
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-indigo-100/90 sm:text-base">
                Our institute specializes in live offline classes—and our companion mobile app is
                built exclusively for{' '}
                <strong className="font-bold text-[#7CFFB2]">online recorded video classes</strong>{' '}
                so students can revise lectures, review labs, and keep learning on the go.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { icon: Play, text: 'HD Recorded Lectures' },
                  { icon: Download, text: 'Revise Anytime' },
                  { icon: ShieldCheck, text: 'Chapter-Wise Tracks' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.text}
                      className="flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs font-bold text-white"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-[#66FFA8]" />
                      {item.text}
                    </div>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={APP_LINKS.appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 rounded-2xl border border-white/25 bg-black/80 px-5 py-3.5 text-white shadow-lg transition-all hover:-translate-y-1 hover:border-[#00AD4A] hover:bg-black"
                >
                  <svg className="h-8 w-8 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.05.62-2.71 1.4-.59.68-1.1 1.78-.96 2.84 1.04.08 2.07-.52 2.71-1.3z" />
                  </svg>
                  <div className="text-left">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-indigo-200">
                      Download on the
                    </span>
                    <span className="font-display text-lg font-extrabold leading-none">
                      App Store
                    </span>
                  </div>
                  <ExternalLink className="ml-1 h-4 w-4 text-indigo-300" />
                </a>

                <a
                  href={APP_LINKS.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 rounded-2xl border border-[#14D968]/50 bg-[#00AD4A] px-5 py-3.5 text-white shadow-[0_10px_28px_rgba(0,173,74,0.35)] transition-all hover:-translate-y-1 hover:bg-[#12C75D]"
                >
                  <svg className="h-7 w-7 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#FFFFFF"
                      d="M3.609 1.814L13.792 12 3.61 22.186a1.98 1.98 0 0 1-.61-1.434V3.248c0-.544.222-1.057.609-1.434zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.801 8.99l-2.302 2.302-8.635-8.634z"
                    />
                  </svg>
                  <div className="text-left">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-white/90">
                      Get it on
                    </span>
                    <span className="font-display text-lg font-extrabold leading-none">
                      Google Play
                    </span>
                  </div>
                  <ExternalLink className="ml-1 h-4 w-4 text-white/90" />
                </a>
              </div>

              <p className="mt-4 flex items-center gap-2 text-xs font-medium text-indigo-100/80">
                <Wifi className="h-3.5 w-3.5 text-[#66FFA8]" />
                Dedicated strictly to online recorded classes by Lifeboat.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="grid gap-4 sm:grid-cols-12">
                <div className="relative overflow-hidden rounded-[24px] border border-white/20 bg-white shadow-xl sm:col-span-6">
                  <img
                    src="/images/lifeboat-app-mobile.jpg"
                    alt="Lifeboat - Skills for Everyone Mobile App"
                    className="h-full min-h-[280px] w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#131842]/90 via-[#131842]/50 to-transparent p-4">
                    <div className="flex items-center gap-2.5">
                      <img
                        src="/app-logo.png"
                        alt="App Icon"
                        className="h-9 w-9 rounded-xl bg-white p-1 object-contain"
                      />
                      <div>
                        <p className="font-display text-xs font-extrabold text-white">
                          Lifeboat App
                        </p>
                        <p className="text-[10px] text-[#7CFFB2]">Skills for Everyone</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-[24px] border border-white/15 bg-[#0F1445]/90 p-5 backdrop-blur-xl sm:col-span-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-[#66FFA8]">
                        <Sparkles className="h-3.5 w-3.5" />
                        Featured Video Series
                      </span>
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold">
                        Course Library
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-1.5">
                      {APP_PREVIEW_TRACKS.map((track, idx) => (
                        <button
                          key={track.id}
                          type="button"
                          onClick={() => setActiveTrackIdx(idx)}
                          className={`cursor-pointer rounded-xl px-2.5 py-2 text-left text-[11px] font-bold transition ${
                            activeTrackIdx === idx
                              ? `bg-gradient-to-r ${track.color} text-white`
                              : 'bg-white/10 text-indigo-100 hover:bg-white/20'
                          }`}
                        >
                          {track.course.split(' ')[0]} {track.course.split(' ')[1]}
                        </button>
                      ))}
                    </div>

                    <div className="mt-4 rounded-2xl border border-white/12 bg-white/5 p-3.5">
                      <p className="font-display text-sm font-extrabold text-white">
                        {currentTrack.course}
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold text-[#66FFA8]">
                        {currentTrack.lessons} • {currentTrack.duration}
                      </p>
                      <div className="mt-3 space-y-2">
                        {currentTrack.chapters.map((ch) => (
                          <div
                            key={ch.title}
                            className="flex items-center justify-between gap-2 rounded-xl bg-[#191E63]/90 px-3 py-2 text-[11px]"
                          >
                            <div className="flex items-center gap-2 truncate text-white">
                              <Play className="h-3 w-3 shrink-0 fill-[#14D968] text-[#14D968]" />
                              <span className="truncate">{ch.title}</span>
                            </div>
                            <span className="shrink-0 font-mono text-[10px] text-indigo-200">
                              {ch.time}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#333399]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#333399]">
              <Headphones className="h-3.5 w-3.5 text-[#00AD4A]" />
              Student Support Desk
            </span>
            <h3 className="mt-3 font-display text-2xl font-black text-[#131842] sm:text-4xl">
              Got Questions?{' '}
              <span className="text-[#00AD4A]">We&apos;re Here to Help.</span>
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Need help picking between GEN AI, FullStack Development, AWS, or Cisco CCNA? Reach
              our student support desk for syllabus walkthroughs, batch timings, or workshop passes.
            </p>
            <button
              type="button"
              onClick={() =>
                onOpenBooking({
                  type: 'Student Support Request',
                  title: 'Talk to Lifeboat Student Support',
                })
              }
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-gradient-to-r from-[#333399] to-[#00AD4A] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:scale-105"
            >
              <HelpCircle className="h-4 w-4" />
              Request Callback / Support
            </button>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {SUPPORT_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-indigo-100 bg-white shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-sm font-extrabold text-[#131842] sm:text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#333399] transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#00AD4A]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-indigo-50 px-5 py-4 text-sm leading-relaxed text-slate-600">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
