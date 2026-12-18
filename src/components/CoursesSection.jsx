import React, { useState, useMemo, useRef, useEffect, Suspense } from 'react';
import { motion } from 'framer-motion';
import {
  Terminal,
  Search,
  Clock,
  ArrowUpRight,
  Compass,
  CheckCircle2,
  Sparkles,
  LayoutGrid,
  GalleryHorizontalEnd,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Wrench,
} from 'lucide-react';
import { COURSES, COURSE_CATEGORIES, TRACK_GUIDE } from '../data/instituteData.jsx';
import { COURSE_ICONS } from '../data/courseIcons.jsx';

const CoursesBackground3D = React.lazy(() => import('./CoursesBackground3D.jsx'));

function CinematicCourseCard({
  course,
  index,
  isHighlighted,
  isFocusedReturn,
  isDimmed,
  onSelectCourse,
  onOpenBooking,
}) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: '50%', gy: '50%' });

  const col = index % 3;
  const startRotateY = col === 0 ? -16 : col === 2 ? 16 : 0;
  const startRotateX = col === 1 ? 14 : 10;

  const Icon = COURSE_ICONS[course.id] || Terminal;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    setTilt({
      rx: (0.5 - ny) * 14,
      ry: (nx - 0.5) * 14,
      gx: `${Math.round(nx * 100)}%`,
      gy: `${Math.round(ny * 100)}%`,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, gx: '50%', gy: '50%' });
  };

  return (
    <div
      id={`course-card-${course.id}`}
      data-course-id={course.id}
      className="relative h-[535px] sm:h-[520px]"
    >
      <div className="relative h-full" style={{ perspective: 1200 }}>
        <motion.div
          initial={{
            opacity: 0,
            y: 26,
            scale: 0.94,
            rotateX: startRotateX,
            rotateY: startRotateY,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            rotateY: 0,
          }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.45, delay: (index % 3) * 0.05, ease: 'easeOut' }}
          style={{ transformStyle: 'preserve-3d' }}
          className="h-full"
        >
          <div
            ref={cardRef}
            onMouseEnter={() => setHovered(true)}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${
                isHighlighted || isFocusedReturn ? 1.02 : 1
              })`,
              opacity: isDimmed ? 0.42 : 1,
              transformStyle: 'preserve-3d',
              transition: hovered
                ? 'transform 0.12s ease-out, opacity 0.25s ease'
                : 'transform 0.35s ease-out, opacity 0.25s ease',
            }}
            className="relative h-full w-full will-change-transform"
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -bottom-3 left-6 right-6 h-7 rounded-full blur-xl transition-opacity duration-300 ${
                hovered || isHighlighted || isFocusedReturn
                  ? 'bg-[#00AD4A]/50 opacity-100'
                  : 'bg-[#333399]/35 opacity-55'
              }`}
            />

            <motion.div
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ type: 'spring', stiffness: 170, damping: 22 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative h-full w-full"
            >
              {/* FRONT FACE */}
              <div
                onClick={() => onSelectCourse(course)}
                style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                className={`group relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[28px] border transition-colors duration-300 ${
                  flipped ? 'pointer-events-none' : ''
                } ${
                  isFocusedReturn
                    ? 'border-[#7CFFB2] bg-[#10164B] ring-2 ring-[#14D968]/80 shadow-[0_0_55px_rgba(20,217,104,0.45)]'
                    : isHighlighted
                      ? 'border-[#14D968] bg-[#10164B] shadow-[0_0_50px_rgba(0,173,74,0.38)]'
                      : hovered
                        ? 'border-[#00AD4A]/80 bg-[#0F1545] shadow-[0_24px_60px_rgba(0,0,0,0.6)]'
                        : 'border-white/16 bg-[#0B1038]/95 shadow-[0_16px_44px_rgba(0,0,0,0.45)]'
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
                  style={{
                    opacity: hovered ? 0.52 : 0,
                    background: `radial-gradient(circle 240px at ${tilt.gx} ${tilt.gy}, rgba(20, 217, 104, 0.3), rgba(79, 79, 224, 0.14) 50%, transparent 80%)`,
                  }}
                />

                <div className="flex min-h-0 flex-1 flex-col">
                  <div className="relative h-48 shrink-0 overflow-hidden">
                    <img
                      src={course.image}
                      alt={course.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-tr ${course.gradient} opacity-55 mix-blend-multiply`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1038] via-[#0B1038]/35 to-transparent" />

                    <div className="absolute top-4 right-4 left-4 flex items-start justify-between gap-2">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/30 bg-gradient-to-br ${course.gradient} text-white shadow-[0_10px_24px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:-translate-y-0.5`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>

                      <div className="flex flex-col items-end gap-1.5">
                        <div className="flex items-center gap-1.5">
                          {course.isNew && (
                            <span className="rounded-full bg-[#00AD4A] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white shadow-lg">
                              NEW
                            </span>
                          )}
                          <span className="rounded-full border border-white/25 bg-[#090C2B]/85 px-2.5 py-0.5 text-[11px] font-bold text-white">
                            {course.category}
                          </span>
                        </div>
                        <span className="rounded-md bg-black/60 px-2 py-0.5 font-mono text-[10px] font-bold text-[#7CFFB2]">
                          {course.shortCode}
                        </span>
                      </div>
                    </div>

                    <div className="absolute right-5 bottom-3 left-5">
                      <p className="truncate text-[11px] font-bold uppercase tracking-wider text-[#66FFA8]">
                        {course.mode}
                      </p>
                      <h3 className="truncate font-display text-2xl font-black tracking-tight text-white">
                        {course.name}
                      </h3>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 pb-4">
                    <p className="line-clamp-3 text-sm leading-relaxed text-indigo-100/85">
                      {course.tagline}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {course.tools.slice(0, 4).map((tool) => (
                        <span
                          key={tool}
                          className="rounded-lg border border-white/12 bg-white/8 px-2.5 py-1 text-[11px] font-bold text-indigo-100"
                        >
                          {tool}
                        </span>
                      ))}
                      {course.tools.length > 4 && (
                        <span className="rounded-lg border border-[#00AD4A]/40 bg-[#00AD4A]/15 px-2.5 py-1 text-[11px] font-bold text-[#66FFA8]">
                          +{course.tools.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-2 border-t border-white/10 px-5 py-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-200/85">
                    <Clock className="h-3.5 w-3.5 text-[#14D968]" />
                    {course.duration}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFlipped(true);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border border-white/20 bg-white/12 px-3 py-1.5 text-[11px] font-bold text-white transition hover:border-[#00AD4A] hover:bg-[#00AD4A]"
                    >
                      <RotateCw className="h-3 w-3" />
                      Modules
                    </button>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-gradient-to-r from-[#333399] to-[#00AD4A] px-3 py-1.5 text-[11px] font-extrabold text-white shadow">
                      Full Syllabus
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>

              {/* BACK FACE */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
                className={`absolute inset-0 flex h-full w-full flex-col overflow-hidden rounded-[28px] border border-[#00AD4A]/65 bg-gradient-to-br from-[#121852] via-[#0B1038] to-[#062F24] p-5 text-white shadow-[0_24px_60px_rgba(0,173,74,0.25)] ${
                  !flipped ? 'pointer-events-none' : ''
                }`}
              >
                <div className="flex shrink-0 items-center justify-between gap-2 border-b border-white/12 pb-3">
                  <div className="min-w-0">
                    <span className="block truncate font-mono text-[10px] font-bold uppercase tracking-wider text-[#66FFA8]">
                      {course.shortCode} • PRACTICAL MODULES
                    </span>
                    <h3 className="truncate font-display text-lg font-black text-white sm:text-xl">
                      {course.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFlipped(false)}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border border-white/20 bg-white/12 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20"
                  >
                    <RotateCw className="h-3.5 w-3.5" />
                    Overview
                  </button>
                </div>

                <div className="min-h-0 flex-1 space-y-2.5 overflow-y-auto py-3 pr-0.5">
                  <div className="rounded-xl border border-[#00AD4A]/35 bg-[#00AD4A]/12 p-3">
                    <p className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#7CFFB2]">
                      <Wrench className="h-3 w-3 shrink-0" />
                      Real Lab Setup
                    </p>
                    <p className="mt-1 line-clamp-2 text-[11.5px] leading-snug text-indigo-100">
                      {course.labFocus}
                    </p>
                  </div>

                  <ul className="space-y-1.5">
                    {course.modules.slice(0, 4).map((m, idx) => (
                      <li
                        key={m}
                        className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/6 px-2.5 py-2 text-[11.5px] leading-snug text-indigo-100"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#333399] to-[#00AD4A] text-[10px] font-bold text-white">
                          {idx + 1}
                        </span>
                        <span className="line-clamp-2">{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-2.5 border-t border-white/12 pt-3.5">
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course)}
                    className="cursor-pointer whitespace-nowrap rounded-xl border border-white/20 bg-white/12 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/20"
                  >
                    Full Details
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking({
                        type: 'Course Demo Request',
                        title: `${course.name} (${course.shortCode})`,
                      })
                    }
                    className="flex-1 cursor-pointer truncate whitespace-nowrap rounded-xl bg-gradient-to-r from-[#00AD4A] to-[#333399] px-4 py-2.5 text-center text-xs font-extrabold text-white shadow-lg transition hover:brightness-110"
                  >
                    Book Free Demo
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function Course3DCoverflow({ courses, onSelectCourse, onOpenBooking }) {
  const [centerIdx, setCenterIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = courses.length;
  const safeCenter = count > 0 ? ((centerIdx % count) + count) % count : 0;

  useEffect(() => {
    if (paused || count <= 1) return undefined;
    const id = setInterval(() => {
      setCenterIdx((prev) => (prev + 1) % count);
    }, 4500);
    return () => clearInterval(id);
  }, [paused, count]);

  if (count === 0) return null;

  const getRelativeOffset = (i) => {
    let diff = i - safeCenter;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  const activeCourse = courses[safeCenter];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="mt-10"
    >
      <div
        className="relative flex h-[490px] w-full items-center justify-center overflow-hidden rounded-[32px] border border-white/12 bg-[#070B28]/80 px-4 backdrop-blur-xl"
        style={{ perspective: 1500 }}
      >
        {courses.map((course, idx) => {
          const offset = getRelativeOffset(idx);
          const abs = Math.abs(offset);
          if (abs > 2) return null;

          const Icon = COURSE_ICONS[course.id] || Terminal;
          const isCenter = offset === 0;
          const xShift = offset * 270;
          const zShift = isCenter ? 110 : abs === 1 ? -90 : -240;
          const rotY = offset * -32;
          const scale = isCenter ? 1 : abs === 1 ? 0.84 : 0.7;
          const opacity = isCenter ? 1 : abs === 1 ? 0.72 : 0.35;

          return (
            <motion.div
              key={course.id}
              onClick={() => (isCenter ? onSelectCourse(course) : setCenterIdx(idx))}
              animate={{
                x: xShift,
                z: zShift,
                rotateY: rotY,
                scale,
                opacity,
              }}
              transition={{ type: 'spring', stiffness: 170, damping: 24 }}
              style={{
                transformStyle: 'preserve-3d',
                zIndex: 30 - abs * 10,
              }}
              className={`absolute flex h-[410px] w-[290px] cursor-pointer flex-col justify-between overflow-hidden rounded-[26px] border sm:w-[340px] ${
                isCenter
                  ? 'border-[#00AD4A] bg-[#10164B] shadow-[0_30px_90px_rgba(0,173,74,0.35)]'
                  : 'border-white/20 bg-[#0B1038]/95 shadow-2xl'
              }`}
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.name}
                  className="h-full w-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-tr ${course.gradient} opacity-50 mix-blend-multiply`} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#10164B] via-[#10164B]/30 to-transparent" />

                <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${course.gradient} text-white shadow-lg`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-white/25 bg-black/45 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#7CFFB2]">
                    {course.shortCode}
                  </span>
                </div>

                <h3 className="absolute right-4 bottom-3 left-4 truncate font-display text-2xl font-black text-white">
                  {course.name}
                </h3>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <p className="line-clamp-3 text-xs leading-relaxed text-indigo-100/85">
                  {course.tagline}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {course.tools.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/12 bg-white/8 px-2 py-1 text-[10px] font-bold text-indigo-100"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="text-[11px] font-bold text-[#66FFA8]">{course.duration}</span>
                  <span className="text-xs font-extrabold text-white">
                    {isCenter ? 'Click for Syllabus →' : 'Click to Focus'}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}

        <button
          type="button"
          aria-label="Previous course in coverflow"
          onClick={() => setCenterIdx((prev) => (prev - 1 + count) % count)}
          className="absolute left-4 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#090C2B]/80 text-white backdrop-blur-md transition hover:bg-[#00AD4A]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Next course in coverflow"
          onClick={() => setCenterIdx((prev) => (prev + 1) % count)}
          className="absolute right-4 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#090C2B]/80 text-white backdrop-blur-md transition hover:bg-[#00AD4A]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/12 bg-white/6 px-6 py-4 backdrop-blur-md">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#66FFA8]">
            Featured Course Spotlight
          </span>
          <h4 className="font-display text-xl font-black text-white">{activeCourse.name}</h4>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onSelectCourse(activeCourse)}
            className="cursor-pointer rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20"
          >
            Inspect Full Syllabus
          </button>
          <button
            type="button"
            onClick={() =>
              onOpenBooking({
                type: 'Course Demo Request',
                title: `${activeCourse.name} (${activeCourse.shortCode})`,
              })
            }
            className="cursor-pointer rounded-xl bg-gradient-to-r from-[#00AD4A] to-[#333399] px-5 py-2.5 text-xs font-extrabold text-white shadow-lg"
          >
            Join {activeCourse.name} Demo
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CoursesSection({ onSelectCourse, onOpenBooking, focusedCourseId }) {
  const [activeCategory, setActiveCategory] = useState('All Courses');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTrackGuide, setSelectedTrackGuide] = useState(null);
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    if (focusedCourseId) {
      setActiveCategory('All Courses');
      setSearchQuery('');
      setSelectedTrackGuide(null);
      setViewMode('grid');
    }
  }, [focusedCourseId]);

  const filteredCourses = useMemo(() => {
    return COURSES.filter((course) => {
      const matchesCat =
        activeCategory === 'All Courses' || course.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        course.name.toLowerCase().includes(q) ||
        course.tagline.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        course.tools.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const highlightedNames = useMemo(() => {
    if (!selectedTrackGuide) return new Set();
    const guide = TRACK_GUIDE.find((g) => g.id === selectedTrackGuide);
    return new Set(guide ? guide.courses : []);
  }, [selectedTrackGuide]);

  return (
    <section
      id="courses"
      className="relative z-10 overflow-x-clip bg-gradient-to-b from-[#060920] via-[#0C1240] to-[#070B28] py-20 text-white sm:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <Suspense fallback={null}>
            <CoursesBackground3D />
          </Suspense>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#00AD4A]/50 bg-[#00AD4A]/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#66FFA8] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            {COURSES.length} Job-Ready Offline Programs
          </span>
          <h2 className="mt-4 font-display text-3xl font-black tracking-tight text-white sm:text-5xl">
            Industry-Focused Courses Built for{' '}
            <span className="bg-gradient-to-r from-[#7CFFB2] via-[#00D2B8] to-[#8C92FF] bg-clip-text text-transparent">
              Real Tech Careers
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-indigo-100/80 sm:text-base">
            Train face-to-face with experienced mentors across{' '}
            <strong className="text-[#66FFA8]">GEN AI &amp; Vibe Coding</strong>,{' '}
            <strong className="text-white">MERN / MEAN / Python / Java FullStack</strong>, Databases,
            Cloud DevOps &amp; Mobile Apps. Preview lab modules or open the full practical syllabus.
          </p>
        </motion.div>

        <div className="mt-10 rounded-3xl border border-white/14 bg-white/6 p-5 backdrop-blur-2xl">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#66FFA8]">
              <Compass className="h-4 w-4" />
              Career Path Finder — Choose Your Goal
            </div>
            {selectedTrackGuide && (
              <button
                type="button"
                onClick={() => setSelectedTrackGuide(null)}
                className="cursor-pointer text-xs font-bold text-indigo-200 underline hover:text-white"
              >
                Clear Highlight
              </button>
            )}
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {TRACK_GUIDE.map((guide) => {
              const isSelected = selectedTrackGuide === guide.id;
              return (
                <button
                  key={guide.id}
                  type="button"
                  onClick={() => {
                    setSelectedTrackGuide(isSelected ? null : guide.id);
                    setActiveCategory('All Courses');
                  }}
                  className={`cursor-pointer rounded-2xl border p-3.5 text-left transition-all ${
                    isSelected
                      ? `border-[#14D968] bg-gradient-to-br ${guide.highlight} text-white shadow-lg`
                      : 'border-white/12 bg-white/5 text-indigo-100 hover:border-white/30 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-extrabold">{guide.title}</span>
                    {isSelected && <CheckCircle2 className="h-4 w-4 shrink-0 text-white" />}
                  </div>
                  <p className="mt-1 text-xs opacity-85">{guide.prompt}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {COURSE_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-xs font-extrabold transition-all sm:text-sm ${
                    active
                      ? 'bg-gradient-to-r from-[#333399] to-[#00AD4A] text-white shadow-[0_0_24px_rgba(0,173,74,0.45)]'
                      : 'border border-white/15 bg-white/8 text-indigo-100 hover:border-white/35'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-full border border-white/16 bg-white/8 p-1 backdrop-blur-md">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                  viewMode === 'grid'
                    ? 'bg-[#333399] text-white shadow'
                    : 'text-indigo-200 hover:text-white'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                All Courses
              </button>
              <button
                type="button"
                onClick={() => setViewMode('coverflow')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                  viewMode === 'coverflow'
                    ? 'bg-[#00AD4A] text-white shadow'
                    : 'text-indigo-200 hover:text-white'
                }`}
              >
                <GalleryHorizontalEnd className="h-3.5 w-3.5" />
                Course Spotlight
              </button>
            </div>

            <div className="relative flex-1 sm:max-w-xs">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-indigo-300" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search GEN AI, MERN, Java, KMP..."
                className="w-full rounded-full border border-white/15 bg-white/10 py-2.5 pr-4 pl-10 text-sm text-white placeholder-indigo-200/60 backdrop-blur-md focus:border-[#00AD4A] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {viewMode === 'grid' ? (
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course, idx) => {
              const isHighlighted = highlightedNames.has(course.name);
              const isFocusedReturn = focusedCourseId === course.id;
              const isDimmed = selectedTrackGuide && !isHighlighted;
              return (
                <CinematicCourseCard
                  key={course.id}
                  course={course}
                  index={idx}
                  isHighlighted={isHighlighted}
                  isFocusedReturn={isFocusedReturn}
                  isDimmed={isDimmed}
                  onSelectCourse={onSelectCourse}
                  onOpenBooking={onOpenBooking}
                />
              );
            })}
          </div>
        ) : (
          <Course3DCoverflow
            courses={filteredCourses}
            onSelectCourse={onSelectCourse}
            onOpenBooking={onOpenBooking}
          />
        )}

        {filteredCourses.length === 0 && (
          <div className="mt-10 rounded-3xl border border-white/15 bg-white/8 p-10 text-center backdrop-blur-xl">
            <p className="font-display text-xl font-bold text-white">
              No courses matched &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All Courses');
              }}
              className="mt-4 cursor-pointer rounded-full bg-gradient-to-r from-[#333399] to-[#00AD4A] px-5 py-2 text-sm font-bold text-white"
            >
              Show All {COURSES.length} Courses
            </button>
          </div>
        )}

        <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-3xl border border-[#00AD4A]/40 bg-gradient-to-r from-[#333399]/80 via-[#1C2474]/85 to-[#00AD4A]/40 p-6 text-white backdrop-blur-xl sm:flex-row sm:px-8">
          <div>
            <h3 className="font-display text-xl font-extrabold">
              Want a Custom Combo (e.g., GEN AI + Vibe Coding or Java FullStack + AWS)?
            </h3>
            <p className="mt-1 text-sm text-indigo-100/85">
              Speak directly with our Lifeboat mentors for a personalized offline learning roadmap.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onOpenBooking({
                type: 'Career Counseling',
                title: 'Free 1-on-1 Course Guidance',
              })
            }
            className="shrink-0 cursor-pointer rounded-2xl bg-[#00AD4A] px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:scale-105 hover:bg-[#14D968]"
          >
            Talk to a Mentor
          </button>
        </div>
      </div>
    </section>
  );
}
