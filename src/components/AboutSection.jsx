import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { ABOUT_PILLARS } from '../data/instituteData.jsx';

export default function AboutSection() {
  const [selectedId, setSelectedId] = useState(ABOUT_PILLARS[0].id);
  const active = ABOUT_PILLARS.find((p) => p.id === selectedId) || ABOUT_PILLARS[0];

  return (
    <section id="about" className="relative z-10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#333399]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#333399]">
              <Sparkles className="h-3.5 w-3.5 text-[#00AD4A]" />
              About Lifeboat Institute
            </span>
            <h2 className="mt-3 font-display text-3xl font-black tracking-tight text-[#131842] sm:text-5xl">
              Practical Offline{' '}
              <span className="bg-gradient-to-r from-[#333399] to-[#00AD4A] bg-clip-text text-transparent">
                Mentorship &amp; Real Labs.
              </span>
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Lifeboat is built around real classroom interaction. Students train face-to-face with
            mentors on live coding projects, cloud clusters, desktop teardowns, and Cisco hardware
            racks—backed by recorded video revision on our mobile app.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-5">
            {ABOUT_PILLARS.map((pillar) => {
              const isSelected = pillar.id === selectedId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setSelectedId(pillar.id)}
                  className={`cursor-pointer rounded-2xl border p-5 text-left transition-all ${
                    isSelected
                      ? 'border-[#00AD4A] bg-gradient-to-r from-[#333399] to-[#00AD4A] text-white shadow-[0_12px_32px_rgba(51,51,153,0.22)]'
                      : 'border-indigo-100 bg-white/95 text-[#131842] shadow-sm hover:border-[#333399]/35 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-lg font-extrabold">{pillar.title}</span>
                    <span
                      className={`shrink-0 rounded-full px-3 py-0.5 text-[11px] font-bold ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-[#00AD4A]/12 text-[#008236]'
                      }`}
                    >
                      {pillar.stat}
                    </span>
                  </div>
                  <p
                    className={`mt-1 text-xs font-medium ${
                      isSelected ? 'text-indigo-100' : 'text-slate-500'
                    }`}
                  >
                    {pillar.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          <motion.div
            key={active.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7"
          >
            <div className="flex h-full flex-col overflow-hidden rounded-[28px] border border-indigo-100 bg-white shadow-[0_20px_50px_rgba(51,51,153,0.1)]">
              <div className="relative h-64 overflow-hidden sm:h-72">
                <img
                  src={active.image}
                  alt={active.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#131842]/70 via-transparent to-transparent" />
                <span className="absolute right-4 bottom-4 rounded-full bg-[#00AD4A] px-4 py-1.5 text-xs font-extrabold text-white shadow-lg">
                  {active.stat} • Lifeboat Campus
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <h3 className="font-display text-2xl font-black text-[#131842]">
                    {active.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {active.description}
                  </p>
                </div>

                <div className="mt-6 grid gap-2.5 border-t border-indigo-50 pt-5 sm:grid-cols-2">
                  {[
                    'Face-to-face classroom guidance',
                    'Hands-on physical routers & hardware',
                    'Live coding & project reviews',
                    'App revision for every topic',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs font-bold text-[#1E2258]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00AD4A]" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
