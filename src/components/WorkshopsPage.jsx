import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  Sparkles,
  Flame,
  Search,
  ChevronDown,
  ArrowRight,
  Award,
  Code2,
  Laptop,
  Smartphone,
  Send,
} from 'lucide-react';
import { FEATURED_WORKSHOP, WORKSHOPS, APP_LINKS } from '../data/instituteData.jsx';

const PAGE_FILTERS = ['All', 'Cloud & Code'];

function useCountdown(targetISO) {
  const getTimeLeft = () => {
    const diff = new Date(targetISO).getTime() - Date.now();
    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
    }
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
      passed: false,
    };
  };

  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(id);
  }, [targetISO]);

  return timeLeft;
}

export default function WorkshopsPage({ onBackHome }) {
  const heroFormRef = useRef(null);
  const nameInputRef = useRef(null);
  const agendaRef = useRef(null);

  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [expandedAgendaId, setExpandedAgendaId] = useState('ws-dec19-genai');

  // Hero Right-Side Workshop Registration Form state
  const [selectedWorkshopId, setSelectedWorkshopId] = useState('ws-dec19-genai');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [background, setBackground] = useState('College Student');
  const [registeredPass, setRegisteredPass] = useState(null);

  const countdown = useCountdown(FEATURED_WORKSHOP.eventDateISO);

  const selectedWorkshop = useMemo(
    () => WORKSHOPS.find((w) => w.id === selectedWorkshopId) || WORKSHOPS[0],
    [selectedWorkshopId]
  );

  const filteredWorkshops = useMemo(() => {
    return WORKSHOPS.filter((ws) => {
      const matchesFilter = filter === 'All' || ws.category === filter;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        ws.title.toLowerCase().includes(q) ||
        ws.description.toLowerCase().includes(q) ||
        ws.category.toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });
  }, [filter, search]);

  const jumpToHeroRegistration = (workshopId) => {
    if (workshopId) setSelectedWorkshopId(workshopId);
    setRegisteredPass(null);
    if (window.__lifeboatLenis) {
      window.__lifeboatLenis.scrollTo(0, { duration: 0.7 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setTimeout(() => {
      nameInputRef.current?.focus();
    }, 550);
  };

  const scrollToAgenda = () => {
    if (!agendaRef.current) return;
    if (window.__lifeboatLenis) {
      window.__lifeboatLenis.scrollTo(agendaRef.current, { offset: -84 });
    } else {
      agendaRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const cleanName = fullName.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();
    if (!cleanName || !cleanPhone || !cleanEmail) return;
    setFullName(cleanName);
    setPhone(cleanPhone);
    setEmail(cleanEmail);
    const code = `LB-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setRegisteredPass({
      code,
      fullName: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      background,
      workshopTitle: selectedWorkshop.title,
      schedule: selectedWorkshop.schedule,
    });
  };

  return (
    <div className="min-h-screen bg-[#F4F7FF] text-[#131842]">
      {/* Hero Section with Background Visual & Right-Side Registration Form */}
      <section className="relative overflow-hidden bg-[#0B0F38] pt-8 pb-16 text-white sm:pt-10 sm:pb-20">
        {/* Background Image Layer with Cinematic Contrast Scrim */}
        <motion.div
          initial={{ scale: 1.07, opacity: 0.45 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-0"
        >
          <img
            src={FEATURED_WORKSHOP.heroImage}
            alt="GEN AI Live Offline Workshop Classroom Lab"
            className="h-full w-full object-cover object-center"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0F38]/90 via-[#151C5B]/74 to-[#064A37]/72"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090D33]/88 via-transparent to-[#0B0F38]/45"
        />
        <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#333399]/35 blur-[100px]" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#00AD4A]/25 blur-[110px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#14D968]/50 bg-[#00AD4A]/20 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#7CFFB2]">
              <Flame className="h-3.5 w-3.5" />
              Lifeboat Hands-On Offline Workshop
            </span>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Side: Featured Dec 19 GEN AI Workshop Details & Countdown */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6"
            >
              <h1 className="font-display text-4xl font-black leading-[1.06] tracking-tight text-white sm:text-5xl">
                {FEATURED_WORKSHOP.title}
              </h1>

              <p className="mt-3 max-w-xl text-base leading-relaxed text-indigo-100/90">
                {FEATURED_WORKSHOP.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5 text-xs font-bold">
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2 backdrop-blur-md">
                  <Calendar className="h-4 w-4 text-[#7CFFB2]" />
                  Dec 19, 2026 (Saturday)
                </span>
              </div>

              <div className="mt-6">
                <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#7CFFB2]">
                  {countdown.passed ? 'Workshop Day is Here!' : 'Countdown to Dec 19 GEN AI Workshop'}
                </p>
                <div className="grid max-w-md grid-cols-4 gap-2.5">
                  {[
                    { val: countdown.days, lbl: 'Days' },
                    { val: countdown.hours, lbl: 'Hours' },
                    { val: countdown.minutes, lbl: 'Mins' },
                    { val: countdown.seconds, lbl: 'Secs' },
                  ].map((box) => (
                    <div
                      key={box.lbl}
                      className="rounded-2xl border border-white/20 bg-white/10 p-3 text-center backdrop-blur-md"
                    >
                      <span className="block font-display text-2xl font-black text-white sm:text-3xl">
                        {String(box.val).padStart(2, '0')}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-200">
                        {box.lbl}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {FEATURED_WORKSHOP.highlights.map((hl) => (
                  <div key={hl} className="flex items-start gap-2 text-xs font-semibold text-indigo-100">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#14D968]" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={scrollToAgenda}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-white/25 bg-white/12 px-5 py-3 text-xs font-extrabold text-white backdrop-blur-md transition hover:bg-white hover:text-[#333399]"
                >
                  <Sparkles className="h-4 w-4 text-[#7CFFB2]" />
                  View Workshop Modules
                </button>
              </div>
            </motion.div>

            {/* Right Side: Workshop Pass Registration Form */}
            <motion.div
              ref={heroFormRef}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <div className="mb-3.5 inline-flex items-center gap-2 rounded-full bg-[#00AD4A] px-4 py-1.5 text-xs font-black uppercase tracking-wider text-white shadow-lg">
                <Calendar className="h-3.5 w-3.5" />
                Dec 19 Special • {FEATURED_WORKSHOP.dateLabel}
              </div>

              <div className="overflow-hidden rounded-[28px] border border-white/25 bg-white p-6 text-[#131842] shadow-2xl sm:p-7">
                {!registeredPass ? (
                  <form onSubmit={handleRegisterSubmit} className="space-y-3.5" data-form="workshop-registration">
                    <div className="border-b border-indigo-50 pb-3.5">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#008236]">
                        Participant Details
                      </span>
                      <h2 className="font-display text-2xl font-black text-[#131842]">
                        Reserve Your Workshop Pass
                      </h2>
                    </div>

                    <div>
                      <label htmlFor="ws-select" className="mb-1 block text-xs font-bold text-slate-700">
                        Select Workshop
                      </label>
                      <select
                        id="ws-select"
                        name="workshopId"
                        value={selectedWorkshopId}
                        onChange={(e) => setSelectedWorkshopId(e.target.value)}
                        className="w-full rounded-xl border border-indigo-100 bg-[#F6F8FF] px-3.5 py-2.5 text-sm font-bold text-[#333399] focus:border-[#00AD4A] focus:bg-white focus:outline-none"
                      >
                        {WORKSHOPS.map((ws) => (
                          <option key={ws.id} value={ws.id}>
                            {ws.title} ({ws.dateLabel})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="ws-fullname" className="mb-1 block text-xs font-bold text-slate-700">
                          Full Name
                        </label>
                        <input
                          id="ws-fullname"
                          name="fullName"
                          ref={nameInputRef}
                          required
                          minLength={2}
                          autoComplete="name"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Enter your full name"
                          className="w-full rounded-xl border border-indigo-100 bg-[#F6F8FF] px-3.5 py-2.5 text-sm text-[#131842] placeholder-slate-400 focus:border-[#00AD4A] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="ws-phone" className="mb-1 block text-xs font-bold text-slate-700">
                          Phone / WhatsApp Number
                        </label>
                        <input
                          id="ws-phone"
                          name="phone"
                          required
                          autoComplete="tel"
                          type="tel"
                          pattern="[0-9+\-\s()]{10,16}"
                          title="Please enter a valid 10-digit phone or WhatsApp number"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full rounded-xl border border-indigo-100 bg-[#F6F8FF] px-3.5 py-2.5 text-sm text-[#131842] placeholder-slate-400 focus:border-[#00AD4A] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="ws-email" className="mb-1 block text-xs font-bold text-slate-700">
                          Email Address
                        </label>
                        <input
                          id="ws-email"
                          name="email"
                          required
                          autoComplete="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-indigo-100 bg-[#F6F8FF] px-3.5 py-2.5 text-sm text-[#131842] placeholder-slate-400 focus:border-[#00AD4A] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="ws-background" className="mb-1 block text-xs font-bold text-slate-700">
                          Current Background
                        </label>
                        <select
                          id="ws-background"
                          name="background"
                          value={background}
                          onChange={(e) => setBackground(e.target.value)}
                          className="w-full rounded-xl border border-indigo-100 bg-[#F6F8FF] px-3.5 py-2.5 text-sm text-[#131842] focus:border-[#00AD4A] focus:bg-white focus:outline-none"
                        >
                          <option value="College Student">College Student</option>
                          <option value="Fresh Graduate">Fresh Graduate</option>
                          <option value="Working Professional">Working Professional</option>
                          <option value="Tech Enthusiast">Tech Enthusiast</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="mt-1 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#333399] via-[#2656B0] to-[#00AD4A] py-3.5 text-sm font-extrabold text-white shadow-[0_12px_30px_rgba(51,51,153,0.28)] transition hover:scale-[1.01] animate-gradient-shift"
                    >
                      <Send className="h-4 w-4" />
                      Complete Workshop Registration
                    </button>
                  </form>
                ) : (
                  <div className="py-6 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#00AD4A]/15 text-[#00AD4A]">
                      <CheckCircle2 className="h-9 w-9" />
                    </div>
                    <span className="mt-4 inline-block rounded-full bg-[#333399]/10 px-3.5 py-1 font-mono text-xs font-black text-[#333399]">
                      PASS ID: {registeredPass.code}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-black text-[#131842]">
                      Workshop Seat Confirmed!
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                      Thank you, <strong className="text-[#131842]">{registeredPass.fullName}</strong>!
                      Your seat for <strong className="text-[#008236]">{registeredPass.workshopTitle}</strong>{' '}
                      ({registeredPass.schedule}) is reserved.
                    </p>
                    <div className="mx-auto mt-5 max-w-md rounded-2xl border border-indigo-100 bg-[#F6F8FF] p-4 text-left text-xs font-semibold text-[#1E2258]">
                      <p>
                        Contact: <span className="font-mono">{registeredPass.phone}</span> •{' '}
                        {registeredPass.email}
                      </p>
                      <p className="mt-1">Background: {registeredPass.background}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setFullName('');
                        setPhone('');
                        setEmail('');
                        setRegisteredPass(null);
                      }}
                      className="mt-6 cursor-pointer rounded-xl bg-gradient-to-r from-[#333399] to-[#00AD4A] px-6 py-3 text-sm font-bold text-white"
                    >
                      Register Another Participant
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Highlighted 4-Module Workshop Curriculum Showcase */}
      <section ref={agendaRef} className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="rounded-[28px] border border-indigo-100 bg-gradient-to-br from-white via-[#F8FAFF] to-[#EEFDF4] p-6 shadow-[0_14px_45px_rgba(51,51,153,0.08)] sm:p-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#333399] to-[#00AD4A] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                <Sparkles className="h-3.5 w-3.5" />
                What You Will Cover • 4 Focused Modules
              </span>
              <h3 className="mt-2.5 font-display text-2xl font-black text-[#131842] sm:text-3xl">
                Workshop Curriculum Highlights
              </h3>
            </div>
            <p className="text-xs font-bold text-[#008236]">
              100% Practical • Bring Your Laptop or Phone
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_WORKSHOP.modules.map((mod) => (
              <div
                key={mod.num}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-indigo-100/90 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00AD4A]/60 hover:shadow-[0_16px_36px_rgba(0,173,74,0.12)]"
              >
                <div className="h-1.5 w-16 rounded-full bg-gradient-to-r from-[#333399] to-[#00AD4A]" />
                <div className="mt-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-black uppercase tracking-wider text-[#333399]">
                      {mod.num}
                    </span>
                    <span className="rounded-full bg-[#00AD4A]/12 px-2.5 py-0.5 text-[10px] font-extrabold text-[#008236]">
                      {mod.tag}
                    </span>
                  </div>
                  <h4 className="mt-2 font-display text-lg font-black leading-snug text-[#131842] group-hover:text-[#333399]">
                    {mod.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {mod.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Offline Workshop Section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#333399]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#333399]">
              <Sparkles className="h-3.5 w-3.5 text-[#00AD4A]" />
              Lifeboat Offline Workshop
            </span>
            <h2 className="mt-2.5 font-display text-3xl font-black text-[#131842] sm:text-4xl">
              Featured{' '}
              <span className="bg-gradient-to-r from-[#333399] to-[#00AD4A] bg-clip-text text-transparent">
                Offline Workshop
              </span>
            </h2>
          </div>

          {WORKSHOPS.length > 1 && (
            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search workshops..."
                className="w-full rounded-full border border-indigo-100 bg-white py-2.5 pr-4 pl-10 text-sm text-[#131842] placeholder-slate-400 shadow-sm focus:border-[#00AD4A] focus:outline-none"
              />
            </div>
          )}
        </div>

        {WORKSHOPS.length > 1 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {PAGE_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-extrabold transition ${
                    active
                      ? 'bg-gradient-to-r from-[#333399] to-[#00AD4A] text-white shadow-md'
                      : 'border border-indigo-100 bg-white text-[#1E2258] hover:border-[#00AD4A]/50'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        <div
          className={
            filteredWorkshops.length === 1 ? 'mt-8' : 'mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3'
          }
        >
          <AnimatePresence mode="popLayout">
            {filteredWorkshops.map((ws) => {
              const agendaOpen = expandedAgendaId === ws.id;
              const isSingle = filteredWorkshops.length === 1;

              return (
                <motion.article
                  layout
                  key={ws.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.28 }}
                  className={`overflow-hidden rounded-[26px] border bg-white shadow-[0_12px_34px_rgba(51,51,153,0.08)] transition-all hover:-translate-y-1 ${
                    isSingle ? 'grid lg:grid-cols-12' : 'flex flex-col justify-between'
                  } ${
                    ws.id === 'ws-dec19-genai'
                      ? 'border-[#00AD4A] ring-2 ring-[#00AD4A]/20'
                      : 'border-indigo-100'
                  }`}
                >
                  <div className={isSingle ? 'relative min-h-[260px] lg:col-span-5' : 'relative h-44 overflow-hidden'}>
                    <img
                      src={ws.image}
                      alt={ws.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#131842]/75 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 rounded-full bg-gradient-to-r from-[#00AD4A] to-[#333399] px-3 py-1 text-[11px] font-extrabold text-white shadow">
                      {ws.badge}
                    </span>
                    <span className="absolute top-3 right-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#333399]">
                      {ws.dateLabel}
                    </span>
                  </div>

                  <div className={isSingle ? 'flex flex-col justify-between lg:col-span-7' : 'flex flex-1 flex-col justify-between'}>
                    <div className="p-6 pb-4">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#008236]">
                        <Calendar className="h-3.5 w-3.5" />
                        {ws.schedule}
                      </div>

                      <h3 className="mt-2 font-display text-xl font-black text-[#131842]">
                        {ws.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {ws.description}
                      </p>

                      <div className="mt-4 space-y-1.5">
                        {ws.takeaways.map((point) => (
                          <div
                            key={point}
                            className="flex items-center gap-2 text-xs font-semibold text-[#1E2258]"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#00AD4A]" />
                            {point}
                          </div>
                        ))}
                      </div>

                      {ws.agenda && (
                        <div className="mt-4">
                          <button
                            type="button"
                            onClick={() => setExpandedAgendaId(agendaOpen ? null : ws.id)}
                            className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-indigo-100 bg-[#F6F8FF] px-3.5 py-2 text-xs font-extrabold text-[#333399]"
                          >
                            <span>Workshop Agenda</span>
                            <ChevronDown
                              className={`h-4 w-4 transition-transform ${agendaOpen ? 'rotate-180' : ''}`}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {agendaOpen && (
                              <motion.ul
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="mt-2 space-y-1.5 overflow-hidden px-1"
                              >
                                {ws.agenda.map((step, i) => (
                                  <li
                                    key={step}
                                    className="flex items-center gap-2 text-xs font-medium text-slate-600"
                                  >
                                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#00AD4A]/15 text-[10px] font-bold text-[#008236]">
                                      {i + 1}
                                    </span>
                                    {step}
                                  </li>
                                ))}
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </div>
                      )}
                    </div>

                    <div className="border-t border-indigo-50 p-6 pt-4">
                      <button
                        type="button"
                        onClick={() => jumpToHeroRegistration(ws.id)}
                        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#333399] to-[#00AD4A] py-3 text-xs font-extrabold text-white shadow transition hover:scale-[1.02]"
                      >
                        Register for This Workshop
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Workshop Perks Strip */}
        <div className="mt-14 grid gap-4 rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Laptop, title: 'Offline Lab Systems', desc: 'Dedicated classroom workstations & guided AI sandboxes' },
            { icon: Code2, title: 'Live Project Build', desc: 'Leave every workshop with a working build' },
            { icon: Award, title: 'Verified Certificate', desc: 'Lifeboat Institute workshop completion badge' },
            { icon: Smartphone, title: 'Recorded App Follow-up', desc: 'Continue revising on our mobile app' },
          ].map((perk) => {
            const Icon = perk.icon;
            return (
              <div key={perk.title} className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#333399] to-[#00AD4A] text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-extrabold text-[#131842]">{perk.title}</h4>
                  <p className="mt-0.5 text-xs text-slate-600">{perk.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Compact Footer */}
      <footer className="bg-[#131842] py-8 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Lifeboat" className="h-9 w-9 rounded-xl bg-white p-1 object-contain" />
            <span className="font-display text-sm font-bold">
              Lifeboat Offline Institute — Dec 19 GEN AI Workshop
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
            <button
              type="button"
              onClick={onBackHome}
              className="cursor-pointer rounded-full bg-white/10 px-4 py-2 hover:bg-white/20"
            >
              Back to Home &amp; Courses
            </button>
            <a
              href={APP_LINKS.appStore}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-black/60 px-4 py-2 hover:bg-black"
            >
              App Store
            </a>
            <a
              href={APP_LINKS.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#00AD4A] px-4 py-2 hover:bg-[#14D968]"
            >
              Google Play
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
