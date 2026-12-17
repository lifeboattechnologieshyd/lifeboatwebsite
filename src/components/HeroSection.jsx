import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Send,
  Smartphone,
  MapPin,
  Calendar,
} from 'lucide-react';
import { HERO_SLIDES, COURSES } from '../data/instituteData.jsx';

export default function HeroSection({ onOpenWorkshops }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFormActive, setIsFormActive] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState('GEN AI');
  const [batch, setBatch] = useState('Morning Batch');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isFormActive) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isFormActive]);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setName((prev) => prev.trim());
    setPhone((prev) => prev.trim());
    setNotes((prev) => prev.trim());
    setSubmitted(true);
  };

  const handleResetForm = () => {
    setName('');
    setPhone('');
    setNotes('');
    setSubmitted(false);
  };

  return (
    <section
      id="hero"
      className="relative z-10 overflow-hidden bg-[#141854] text-white"
    >
      {/* Background Image Carousel Layer */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0.25, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <img
              src={currentSlide.image}
              alt={currentSlide.title}
              className="h-full w-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-r from-[#0E1242]/92 via-[#192066]/82 to-[#093D28]/78" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D113D]/90 via-transparent to-[#0D113D]/45" />
      </div>

      {/* Main Hero Content Container */}
      <div className="relative z-10 mx-auto flex min-h-[660px] max-w-7xl flex-col justify-between px-4 pt-10 pb-8 sm:px-6 lg:min-h-[700px] lg:px-8 lg:pt-14 lg:pb-10">
        <div className="my-auto">
          <AnimatePresence mode="wait">
            {currentSlide.hasEnquiryForm ? (
              <motion.div
                key="slide-enquiry-layout"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45 }}
                className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10"
              >
                {/* LEFT SIDE: Student Quick Enquiry Contact Form */}
                <div
                  onFocus={() => setIsFormActive(true)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                      setIsFormActive(false);
                    }
                  }}
                  className="order-2 lg:order-1 lg:col-span-5"
                >
                  <div className="overflow-hidden rounded-[26px] border border-white/30 bg-white p-6 text-[#131842] shadow-[0_24px_70px_rgba(0,0,0,0.4)] sm:p-7">
                    <div className="mb-4 flex items-center justify-between gap-2 border-b border-indigo-100 pb-3.5">
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00AD4A]/12 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#008236]">
                          <Sparkles className="h-3 w-3" />
                          Instant Student Enquiry
                        </span>
                        <h2 className="mt-1 font-display text-xl font-black text-[#333399]">
                          Enquire &amp; Book Free Demo
                        </h2>
                      </div>
                      <img
                        src="/logo.png"
                        alt="Lifeboat"
                        className="h-9 w-9 rounded-xl border border-indigo-100 p-1 object-contain"
                      />
                    </div>

                    {!submitted ? (
                      <form onSubmit={handleEnquirySubmit} className="space-y-3.5" data-form="hero-enquiry">
                        <div>
                          <label htmlFor="hero-name" className="mb-1 block text-xs font-bold text-slate-700">
                            Full Name
                          </label>
                          <input
                            id="hero-name"
                            name="fullName"
                            required
                            minLength={2}
                            autoComplete="name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your name"
                            className="w-full rounded-xl border border-indigo-100 bg-[#F6F8FF] px-3.5 py-2.5 text-sm font-medium text-[#131842] placeholder-slate-400 focus:border-[#00AD4A] focus:bg-white focus:outline-none"
                          />
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <label htmlFor="hero-phone" className="mb-1 block text-xs font-bold text-slate-700">
                              Phone / WhatsApp
                            </label>
                            <input
                              id="hero-phone"
                              name="phone"
                              required
                              autoComplete="tel"
                              type="tel"
                              pattern="[0-9+\-\s()]{10,16}"
                              title="Please enter a valid 10-digit phone or WhatsApp number"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="+91 98765 43210"
                              className="w-full rounded-xl border border-indigo-100 bg-[#F6F8FF] px-3.5 py-2.5 text-sm font-medium text-[#131842] placeholder-slate-400 focus:border-[#00AD4A] focus:bg-white focus:outline-none"
                            />
                          </div>

                          <div>
                            <label htmlFor="hero-batch" className="mb-1 block text-xs font-bold text-slate-700">
                              Preferred Batch
                            </label>
                            <select
                              id="hero-batch"
                              name="batch"
                              value={batch}
                              onChange={(e) => setBatch(e.target.value)}
                              className="w-full rounded-xl border border-indigo-100 bg-[#F6F8FF] px-3 py-2.5 text-sm font-medium text-[#131842] focus:border-[#00AD4A] focus:bg-white focus:outline-none"
                            >
                              <option value="Morning Batch">Morning Batch</option>
                              <option value="Afternoon Lab">Afternoon Lab</option>
                              <option value="Evening Batch">Evening Batch</option>
                              <option value="Weekend Workshop">Weekend Workshop</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label htmlFor="hero-course" className="mb-1 block text-xs font-bold text-slate-700">
                            Select Course / Track
                          </label>
                          <select
                            id="hero-course"
                            name="course"
                            value={course}
                            onChange={(e) => setCourse(e.target.value)}
                            className="w-full rounded-xl border border-indigo-100 bg-[#F6F8FF] px-3.5 py-2.5 text-sm font-semibold text-[#333399] focus:border-[#00AD4A] focus:bg-white focus:outline-none"
                          >
                            {COURSES.map((c) => (
                              <option key={c.id} value={c.name}>
                                {c.name} {c.isNew ? '(New)' : ''}
                              </option>
                            ))}
                            <option value="GEN AI Workshop — Dec 19">GEN AI Workshop — Dec 19</option>
                          </select>
                        </div>

                        <div>
                          <label htmlFor="hero-notes" className="mb-1 block text-xs font-bold text-slate-700">
                            Message (Optional)
                          </label>
                          <input
                            id="hero-notes"
                            name="notes"
                            type="text"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Any question about fees, timings or syllabus?"
                            className="w-full rounded-xl border border-indigo-100 bg-[#F6F8FF] px-3.5 py-2.5 text-sm font-medium text-[#131842] placeholder-slate-400 focus:border-[#00AD4A] focus:bg-white focus:outline-none"
                          />
                        </div>

                        <button
                          type="submit"
                          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#333399] via-[#245EB2] to-[#00AD4A] py-3.5 text-sm font-extrabold text-white shadow-[0_10px_28px_rgba(0,173,74,0.3)] transition hover:scale-[1.02] animate-gradient-shift"
                        >
                          <Send className="h-4 w-4" />
                          Submit Quick Enquiry
                        </button>
                      </form>
                    ) : (
                      <div className="py-6 text-center">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#00AD4A]/15 text-[#00AD4A]">
                          <CheckCircle2 className="h-8 w-8" />
                        </div>
                        <h3 className="mt-3 font-display text-xl font-black text-[#333399]">
                          Enquiry Received!
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                          Thanks <strong className="text-[#131842]">{name}</strong>! Our counselor
                          will contact <span className="font-mono font-bold">{phone}</span> for{' '}
                          <strong className="text-[#008236]">{course}</strong> ({batch}).
                        </p>
                        <button
                          type="button"
                          onClick={handleResetForm}
                          className="mt-4 cursor-pointer rounded-xl border border-indigo-200 bg-[#F4F7FF] px-4 py-2 text-xs font-bold text-[#333399] hover:bg-indigo-50"
                        >
                          Submit Another Enquiry
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* RIGHT SIDE: Hero Copy & Offline Stats */}
                <div className="order-1 lg:order-2 lg:col-span-7">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#14D968]/50 bg-[#00AD4A]/20 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#8EFFBC] backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-[#14D968]" />
                    {currentSlide.badge}
                  </span>

                  <h1 className="mt-5 font-display text-4xl font-black leading-[1.07] tracking-tight text-white sm:text-5xl lg:text-6xl">
                    {currentSlide.title}
                  </h1>

                  <p className="mt-3 inline-block rounded-xl bg-white/10 px-3.5 py-1.5 font-display text-sm font-bold text-[#7CFFB2] backdrop-blur-md sm:text-base">
                    {currentSlide.highlight}
                  </p>

                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-indigo-100/90 sm:text-base">
                    {currentSlide.description}
                  </p>

                  <div className="mt-6 grid max-w-xl grid-cols-3 gap-3">
                    {currentSlide.stats.map((st) => (
                      <div
                        key={st.label}
                        className="rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-md"
                      >
                        <p className="font-display text-2xl font-black text-[#66FFA8]">
                          {st.value}
                        </p>
                        <p className="text-xs font-semibold text-indigo-100/90">{st.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href="#courses"
                      className="inline-flex items-center gap-2 rounded-2xl bg-[#00AD4A] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_30px_rgba(0,173,74,0.4)] transition hover:scale-105 hover:bg-[#14D968]"
                    >
                      Explore All 13 Courses
                      <ArrowRight className="h-4 w-4" />
                    </a>
                    {onOpenWorkshops && (
                      <button
                        type="button"
                        onClick={onOpenWorkshops}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-[#7CFFB2]/60 bg-[#333399]/60 px-5 py-3.5 text-sm font-extrabold text-[#7CFFB2] backdrop-blur-md transition hover:bg-[#00AD4A] hover:text-white"
                      >
                        <Calendar className="h-4 w-4" />
                        Dec 19 GEN AI Workshop
                      </button>
                    )}
                    <a
                      href="#support"
                      className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/12 px-5 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/20"
                    >
                      <Smartphone className="h-4 w-4 text-[#7CFFB2]" />
                      Recorded App &amp; Support
                    </a>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.45 }}
                className="max-w-3xl py-6"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-[#14D968]/50 bg-[#00AD4A]/20 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#8EFFBC] backdrop-blur-md">
                  <MapPin className="h-3.5 w-3.5" />
                  {currentSlide.badge}
                </span>

                <h1 className="mt-5 font-display text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                  {currentSlide.title}
                </h1>

                <p className="mt-3 font-display text-lg font-bold text-[#7CFFB2] sm:text-xl">
                  {currentSlide.highlight}
                </p>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-indigo-100/90">
                  {currentSlide.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {currentSlide.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-xl border border-white/25 bg-white/12 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={currentSlide.ctaPrimary.href}
                    className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#00AD4A] to-[#00C896] px-6 py-4 text-sm font-extrabold text-white shadow-[0_10px_30px_rgba(0,173,74,0.45)] transition hover:scale-105"
                  >
                    {currentSlide.ctaPrimary.label}
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  {currentSlide.ctaSecondary.action === 'goToForm' ? (
                    <button
                      type="button"
                      onClick={() => setActiveIndex(0)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-white/30 bg-white/12 px-6 py-4 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white hover:text-[#333399]"
                    >
                      {currentSlide.ctaSecondary.label}
                    </button>
                  ) : (
                    <a
                      href={currentSlide.ctaSecondary.href}
                      className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/12 px-6 py-4 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white hover:text-[#333399]"
                    >
                      {currentSlide.ctaSecondary.label}
                    </a>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Minimal Carousel Dots & Arrows */}
        <div className="mt-8 flex items-center justify-between pt-4">
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((s, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                    active ? 'w-8 bg-[#00AD4A]' : 'w-2.5 bg-white/35 hover:bg-white/65'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={handlePrev}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-[#00AD4A]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={handleNext}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-[#00AD4A]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
