import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Clock,
  MapPin,
  Award,
  Wrench,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  Briefcase,
  Layers,
  Send,
  ArrowRight,
  Terminal,
  Cloud,
  Smartphone,
  Tablet,
  Globe,
  GitBranch,
  Network,
  Cpu,
  Server,
  Router,
  Brain,
  Code2,
  BookOpen,
} from 'lucide-react';
import { COURSES, APP_LINKS } from '../data/instituteData.jsx';

const COURSE_ICONS = {
  'gen-ai': Brain,
  fullstack: Code2,
  python: Terminal,
  aws: Cloud,
  ios: Tablet,
  android: Smartphone,
  flutter: Layers,
  web: Globe,
  devops: GitBranch,
  networking: Network,
  hardware: Cpu,
  'windows-server': Server,
  ccna: Router,
};

export default function CourseDetailPage({
  course,
  onBackCourses,
  onSelectCoursePage,
  onOpenWorkshops,
}) {
  const [openPhases, setOpenPhases] = useState([0, 1]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [batch, setBatch] = useState('Morning Batch');
  const [submitted, setSubmitted] = useState(false);

  // Reset local form & expand first 2 phases whenever course switches
  useEffect(() => {
    setOpenPhases([0, 1]);
    setSubmitted(false);
  }, [course.id]);

  const Icon = COURSE_ICONS[course.id] || Terminal;

  const relatedCourses = useMemo(() => {
    const sameTrack = COURSES.filter(
      (c) => c.id !== course.id && (c.track === course.track || c.category === course.category)
    );
    const others = COURSES.filter(
      (c) => c.id !== course.id && !sameTrack.some((s) => s.id === c.id)
    );
    return [...sameTrack, ...others].slice(0, 3);
  }, [course]);

  const togglePhase = (idx) => {
    setOpenPhases((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const allExpanded = course.curriculum && openPhases.length === course.curriculum.length;

  const handleToggleAll = () => {
    if (!course.curriculum) return;
    if (allExpanded) {
      setOpenPhases([]);
    } else {
      setOpenPhases(course.curriculum.map((_, i) => i));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) return;
    setName((prev) => prev.trim());
    setPhone((prev) => prev.trim());
    setEmail((prev) => prev.trim());
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F4F7FF] text-[#131842]">
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0A0E36] via-[#1B226B] to-[#064A37] pt-8 pb-16 text-white sm:pt-10 sm:pb-20">
        {/* Subtle Lab Photo Backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={course.image}
            alt=""
            className="h-full w-full object-cover opacity-20 blur-[2px]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0E36]/95 via-[#171E61]/88 to-[#073E2E]/85" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb & Quick Course Switcher */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onBackCourses}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-extrabold text-white backdrop-blur-md transition hover:bg-white hover:text-[#333399]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to All Courses
              </button>
              <span className="hidden text-xs font-semibold text-indigo-200/80 sm:inline">
                Home / Courses / <strong className="text-[#7CFFB2]">{course.name}</strong>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="course-switcher"
                className="hidden text-xs font-bold text-indigo-200 sm:inline"
              >
                Switch Course:
              </label>
              <select
                id="course-switcher"
                value={course.id}
                onChange={(e) => {
                  const next = COURSES.find((c) => c.id === e.target.value);
                  if (next) onSelectCoursePage(next);
                }}
                className="cursor-pointer rounded-full border border-white/25 bg-[#0D1345]/90 px-4 py-2 text-xs font-bold text-white backdrop-blur-md focus:border-[#00AD4A] focus:outline-none"
              >
                {COURSES.map((c) => (
                  <option key={c.id} value={c.id} className="bg-[#0D1345] text-white">
                    {c.name} ({c.shortCode})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Main Hero Grid */}
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Left Course Overview */}
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${course.gradient} text-white shadow-lg`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <span className="rounded-full border border-white/25 bg-white/12 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#7CFFB2]">
                  {course.category}
                </span>
                <span className="rounded-full bg-black/35 px-3 py-1 font-mono text-xs font-bold text-indigo-100">
                  {course.shortCode}
                </span>
                {course.isNew && (
                  <span className="rounded-full bg-[#00AD4A] px-3 py-1 text-[11px] font-black uppercase tracking-wider text-white">
                    NEW PROGRAM
                  </span>
                )}
              </div>

              <h1 className="mt-5 font-display text-4xl font-black leading-[1.07] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {course.name}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-indigo-100/90 sm:text-lg">
                {course.tagline}
              </p>

              {/* Key Course Specs Grid */}
              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { icon: Clock, label: 'Duration', val: course.duration },
                  { icon: MapPin, label: 'Training Mode', val: 'Offline Classroom' },
                  { icon: Award, label: 'Skill Level', val: course.level },
                  { icon: BookOpen, label: 'Phases', val: `${course.curriculum?.length || 4} Modules` },
                ].map((spec) => {
                  const SpecIcon = spec.icon;
                  return (
                    <div
                      key={spec.label}
                      className="rounded-2xl border border-white/18 bg-white/10 p-3.5 backdrop-blur-md"
                    >
                      <SpecIcon className="h-4 w-4 text-[#7CFFB2]" />
                      <p className="mt-2 text-[10px] font-bold uppercase tracking-wider text-indigo-200/80">
                        {spec.label}
                      </p>
                      <p className="mt-0.5 font-display text-sm font-extrabold text-white">
                        {spec.val}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Prerequisites & Lab Mode Box */}
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#14D968]/35 bg-[#00AD4A]/15 p-4 backdrop-blur-md">
                  <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#7CFFB2]">
                    <Wrench className="h-3.5 w-3.5" />
                    Offline Lab Focus
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-indigo-100">{course.labFocus}</p>
                </div>

                <div className="rounded-2xl border border-white/18 bg-white/8 p-4 backdrop-blur-md">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#8E93FF]">
                    Prerequisites
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-indigo-100">
                    {course.prerequisites}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right Course Admission & Demo Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-5"
            >
              <div className="overflow-hidden rounded-[28px] border border-white/25 bg-white p-6 text-[#131842] shadow-2xl sm:p-7">
                {!submitted ? (
                  <>
                    <div className="mb-4 border-b border-indigo-50 pb-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00AD4A]/12 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#008236]">
                        <Sparkles className="h-3 w-3" />
                        Admissions &amp; Free Demo
                      </span>
                      <h2 className="mt-1.5 font-display text-xl font-black text-[#131842]">
                        Enquire for {course.name}
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-500">
                        Get batch dates, fee details, and attend a free offline lab demo.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-3.5" data-form="course-enquiry">
                      <div>
                        <label htmlFor="course-name" className="mb-1 block text-xs font-bold text-slate-700">
                          Full Name
                        </label>
                        <input
                          id="course-name"
                          name="fullName"
                          required
                          minLength={2}
                          autoComplete="name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Enter your name"
                          className="w-full rounded-xl border border-indigo-100 bg-[#F6F8FF] px-3.5 py-2.5 text-sm text-[#131842] placeholder-slate-400 focus:border-[#00AD4A] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label htmlFor="course-phone" className="mb-1 block text-xs font-bold text-slate-700">
                            Phone / WhatsApp
                          </label>
                          <input
                            id="course-phone"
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

                        <div>
                          <label htmlFor="course-email" className="mb-1 block text-xs font-bold text-slate-700">
                            Email Address
                          </label>
                          <input
                            id="course-email"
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
                      </div>

                      <div>
                        <label htmlFor="course-batch" className="mb-1 block text-xs font-bold text-slate-700">
                          Preferred Offline Schedule
                        </label>
                        <select
                          id="course-batch"
                          name="batch"
                          value={batch}
                          onChange={(e) => setBatch(e.target.value)}
                          className="w-full rounded-xl border border-indigo-100 bg-[#F6F8FF] px-3.5 py-2.5 text-sm font-semibold text-[#333399] focus:border-[#00AD4A] focus:bg-white focus:outline-none"
                        >
                          <option value="Morning Batch">Morning Batch</option>
                          <option value="Afternoon Lab">Afternoon Lab</option>
                          <option value="Evening Batch">Evening Batch</option>
                          <option value="Weekend Track">Weekend Track</option>
                        </select>
                      </div>

                      <button
                        type="submit"
                        className="mt-1 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#333399] via-[#2656B0] to-[#00AD4A] py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:scale-[1.02] animate-gradient-shift"
                      >
                        <Send className="h-4 w-4" />
                        Request {course.name} Demo &amp; Syllabus
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="py-6 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#00AD4A]/15 text-[#00AD4A]">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="mt-3 font-display text-xl font-black text-[#333399]">
                      Demo Enquiry Confirmed!
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      Thanks <strong className="text-[#131842]">{name}</strong>! Our Lifeboat team
                      will share <strong className="text-[#008236]">{course.name}</strong> ({batch})
                      details via <span className="font-mono font-bold">{phone}</span> and {email}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setName('');
                        setPhone('');
                        setEmail('');
                        setSubmitted(false);
                      }}
                      className="mt-5 cursor-pointer rounded-xl border border-indigo-200 bg-[#F4F7FF] px-4 py-2 text-xs font-bold text-[#333399]"
                    >
                      Submit Another Request
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Course Curriculum + Projects + Careers Body */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left 7 Cols: Phase-by-Phase Curriculum & Lab Projects */}
          <div className="space-y-10 lg:col-span-7">
            {/* Curriculum Breakdown */}
            <div>
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#008236]">
                    Detailed Syllabus
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-black text-[#131842] sm:text-3xl">
                    {course.name} Step-by-Step Curriculum
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={handleToggleAll}
                  className="cursor-pointer rounded-full border border-indigo-200 bg-white px-4 py-1.5 text-xs font-extrabold text-[#333399] hover:bg-indigo-50"
                >
                  {allExpanded ? 'Collapse All' : 'Expand All Phases'}
                </button>
              </div>

              <div className="space-y-3.5">
                {(course.curriculum || []).map((item, idx) => {
                  const isOpen = openPhases.includes(idx);
                  return (
                    <div
                      key={item.phase}
                      className="overflow-hidden rounded-2xl border border-indigo-100 bg-white shadow-sm"
                    >
                      <button
                        type="button"
                        onClick={() => togglePhase(idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <div className="flex items-center gap-3">
                          <span className="rounded-lg bg-gradient-to-r from-[#333399] to-[#00AD4A] px-2.5 py-1 font-mono text-[11px] font-black text-white">
                            {item.phase}
                          </span>
                          <span className="font-display text-base font-extrabold text-[#131842]">
                            {item.title}
                          </span>
                        </div>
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
                            className="overflow-hidden border-t border-indigo-50"
                          >
                            <div className="space-y-3 bg-[#F8FAFF] p-5">
                              <ul className="space-y-2">
                                {item.topics.map((t) => (
                                  <li
                                    key={t}
                                    className="flex items-center gap-2.5 text-sm font-medium text-[#1E2258]"
                                  >
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00AD4A]" />
                                    {t}
                                  </li>
                                ))}
                              </ul>

                              <div className="rounded-xl border border-[#00AD4A]/25 bg-[#00AD4A]/8 p-3.5">
                                <span className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#008236]">
                                  <Wrench className="h-3.5 w-3.5" />
                                  Classroom Lab Exercise
                                </span>
                                <p className="mt-1 text-xs font-semibold text-[#131842]">
                                  {item.labExercise}
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Real-World Capstone & Lab Projects */}
            {course.projects && (
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#008236]">
                  Hands-On Portfolio
                </span>
                <h2 className="mt-1 font-display text-2xl font-black text-[#131842] sm:text-3xl">
                  Real Projects You Will Build in Class
                </h2>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {course.projects.map((proj, i) => (
                    <div
                      key={proj.title}
                      className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm"
                    >
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#333399] to-[#00AD4A] font-mono text-xs font-black text-white">
                        0{i + 1}
                      </span>
                      <h3 className="mt-3 font-display text-lg font-black text-[#131842]">
                        {proj.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{proj.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right 5 Cols: Tools, Roles, Outcomes & Offline Advantage */}
          <div className="space-y-6 lg:col-span-5">
            {/* Tools & Technologies */}
            <div className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm">
              <h3 className="font-display text-lg font-black text-[#131842]">
                Tools, Stack &amp; Equipment Covered
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {course.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-xl border border-indigo-100 bg-[#F4F7FF] px-3.5 py-2 text-xs font-extrabold text-[#333399]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Target Job Roles */}
            {course.targetRoles && (
              <div className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm">
                <h3 className="flex items-center gap-2 font-display text-lg font-black text-[#131842]">
                  <Briefcase className="h-5 w-5 text-[#00AD4A]" />
                  Target Job Roles
                </h3>
                <div className="mt-4 space-y-2.5">
                  {course.targetRoles.map((role) => (
                    <div
                      key={role}
                      className="flex items-center gap-2.5 rounded-xl bg-[#F6F8FF] px-4 py-2.5 text-sm font-bold text-[#1E2258]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00AD4A]" />
                      {role}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Key Outcomes */}
            <div className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm">
              <h3 className="font-display text-lg font-black text-[#131842]">
                Career Outcomes &amp; Support
              </h3>
              <ul className="mt-3 space-y-2.5">
                {course.outcomes.map((out) => (
                  <li
                    key={out}
                    className="flex items-start gap-2.5 text-sm font-medium text-slate-600"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00AD4A]" />
                    <span>{out}</span>
                  </li>
                ))}
                <li className="flex items-start gap-2.5 text-sm font-medium text-slate-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00AD4A]" />
                  <span>Mock technical interviews, resume review &amp; portfolio guidance</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm font-medium text-slate-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00AD4A]" />
                  <span>
                    Companion recorded video revision access via <strong>{APP_LINKS.appName}</strong>
                  </span>
                </li>
              </ul>
            </div>

            {/* Lab Photo Highlight */}
            <div className="overflow-hidden rounded-3xl border border-indigo-100 bg-white shadow-sm">
              <img
                src={course.image}
                alt={`${course.name} Offline Lab`}
                className="h-44 w-full object-cover"
              />
              <div className="p-5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#008236]">
                  100% Practical Offline Format
                </p>
                <p className="mt-1 text-sm font-bold text-[#131842]">
                  {course.mode} • Small Batch Mentoring
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Courses */}
        <div className="mt-16 border-t border-indigo-100 pt-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#333399]">
                Recommended Next Tracks
              </span>
              <h2 className="mt-1 font-display text-2xl font-black text-[#131842]">
                Explore Related Lifeboat Courses
              </h2>
            </div>
            <button
              type="button"
              onClick={onBackCourses}
              className="cursor-pointer text-xs font-extrabold text-[#333399] underline hover:text-[#00AD4A]"
            >
              View All 13 Courses →
            </button>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {relatedCourses.map((rel) => {
              const RelIcon = COURSE_ICONS[rel.id] || Terminal;
              return (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectCoursePage(rel)}
                  className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-indigo-100 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-[#00AD4A] hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${rel.gradient} text-white`}
                      >
                        <RelIcon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs font-bold text-slate-400">
                        {rel.shortCode}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-black text-[#131842] group-hover:text-[#333399]">
                      {rel.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {rel.tagline}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-indigo-50 pt-3 text-xs font-extrabold">
                    <span className="text-[#008236]">{rel.duration}</span>
                    <span className="inline-flex items-center gap-1 text-[#333399] group-hover:text-[#00AD4A]">
                      View Course
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#131842] py-8 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Lifeboat" className="h-9 w-9 rounded-xl bg-white p-1 object-contain" />
            <span className="font-display text-sm font-bold">
              Lifeboat Offline Institute — {course.name} ({course.shortCode})
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
            <button
              type="button"
              onClick={onBackCourses}
              className="cursor-pointer rounded-full bg-white/10 px-4 py-2 hover:bg-white/20"
            >
              All 13 Courses
            </button>
            {onOpenWorkshops && (
              <button
                type="button"
                onClick={onOpenWorkshops}
                className="cursor-pointer rounded-full bg-white/10 px-4 py-2 text-[#7CFFB2] hover:bg-white/20"
              >
                Workshops (Dec 19)
              </button>
            )}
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
