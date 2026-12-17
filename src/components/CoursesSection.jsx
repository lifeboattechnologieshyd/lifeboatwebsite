import React, { useState, useMemo, useRef, useEffect, Suspense } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from 'framer-motion';
import {
  Terminal,
  Cloud,
  Smartphone,
  Tablet,
  Layers,
  Globe,
  GitBranch,
  Network,
  Cpu,
  Server,
  Router,
  Brain,
  Code2,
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

const CoursesBackground3D = React.lazy(() => import('./CoursesBackground3D.jsx'));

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

function CinematicCourseCard({
  course,
  index,
  isHighlighted,
  isDimmed,
  onSelectCourse,
  onOpenBooking,
}) {
  const outerRef = useRef(null);
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [flipped, setFlipped] = useState(false);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start 96%', 'start 42%'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 22,
    restDelta: 0.001,
  });

  const col = index % 3;
  const startRotateY = col === 0 ? -36 : col === 2 ? 36 : 0;
  const startRotateX = col === 1 ? 30 : 18;

  const entryY = useTransform(smoothScroll, [0, 1], [90, 0]);
  const entryScale = useTransform(smoothScroll, [0, 1], [0.74, 1]);
  const entryRotateX = useTransform(smoothScroll, [0, 1], [startRotateX, 0]);
  const entryRotateY = useTransform(smoothScroll, [0, 1], [startRotateY, 0]);
  const entryOpacity = useTransform(smoothScroll, [0, 0.35, 1], [0.15, 0.78, 1]);

  const imgScale = useTransform(smoothScroll, [0, 1], [1.28, 1.03]);
  const imgBlur = useTransform(smoothScroll, [0, 0.75, 1], ['blur(7px)', 'blur(2px)', 'blur(0px)']);
  const sheenX = useTransform(smoothScroll, [0.15, 0.95], ['-130%', '165%']);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const tiltSpring = { stiffness: 210, damping: 20 };
  const tiltX = useSpring(useTransform(mouseY, [0, 1], [9, -9]), tiltSpring);
  const tiltY = useSpring(useTransform(mouseX, [0, 1], [-9, 9]), tiltSpring);
  const glareX = useSpring(useTransform(mouseX, [0, 1], ['0%', '100%']), tiltSpring);
  const glareY = useSpring(useTransform(mouseY, [0, 1], ['0%', '100%']), tiltSpring);
  const glareBg = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(circle 260px at ${gx} ${gy}, rgba(20, 217, 104, 0.32), rgba(79, 79, 224, 0.16) 50%, transparent 80%)`
  );

  const Icon = COURSE_ICONS[course.id] || Terminal;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    mouseX.set(Math.max(0, Math.min(1, nx)));
    mouseY.set(Math.max(0, Math.min(1, ny)));
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      layout
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.25 }}
      className="relative min-h-[470px]"
    >
      <div
        ref={outerRef}
        className="relative h-full min-h-[470px]"
        style={{ perspective: 1400 }}
      >
        <motion.div
          style={{
            y: entryY,
            scale: entryScale,
            rotateX: entryRotateX,
            rotateY: entryRotateY,
            opacity: entryOpacity,
            transformStyle: 'preserve-3d',
          }}
          className="h-full"
        >
          <motion.div
            ref={cardRef}
            onMouseEnter={() => setHovered(true)}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX: tiltX,
              rotateY: tiltY,
              transformStyle: 'preserve-3d',
            }}
            animate={{
              opacity: isDimmed ? 0.42 : 1,
              scale: isHighlighted ? 1.03 : 1,
            }}
            transition={{ duration: 0.28 }}
            className="relative h-full w-full"
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -bottom-4 left-6 right-6 h-8 rounded-full blur-2xl transition-opacity duration-500 ${
                hovered || isHighlighted ? 'bg-[#00AD4A]/55 opacity-100' : 'bg-[#333399]/40 opacity-65'
              }`}
            />

            <motion.div
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ type: 'spring', stiffness: 160, damping: 20 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative h-full min-h-[470px] w-full"
            >
              {/* FRONT FACE */}
              <div
                onClick={() => onSelectCourse(course)}
                style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                className={`group relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[28px] border transition-colors duration-300 ${
                  isHighlighted
                    ? 'border-[#14D968] bg-[#10164B] shadow-[0_0_55px_rgba(0,173,74,0.4)]'
                    : hovered
                      ? 'border-[#00AD4A]/80 bg-[#0F1545] shadow-[0_28px_70px_rgba(0,0,0,0.65)]'
                      : 'border-white/16 bg-[#0B1038]/95 shadow-[0_18px_50px_rgba(0,0,0,0.5)]'
                }`}
              >
                <motion.div
                  aria-hidden="true"
                  style={{ x: sheenX }}
                  className="pointer-events-none absolute inset-y-0 -left-1/2 z-30 w-1/2 skew-x-[-24deg] bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />

                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
                  style={{
                    opacity: hovered ? 0.55 : 0,
                    background: glareBg,
                  }}
                />

                <div>
                  <div className="relative h-48 overflow-hidden">
                    <motion.img
                      src={course.image}
                      alt={course.name}
                      style={{ scale: imgScale, filter: imgBlur }}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-tr ${course.gradient} opacity-55 mix-blend-multiply`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1038] via-[#0B1038]/35 to-transparent" />

                    <div
                      style={{ transform: 'translateZ(42px)' }}
                      className="absolute top-4 right-4 left-4 flex items-start justify-between"
                    >
                      <motion.div
                        animate={hovered ? { y: [-3, 3, -3] } : { y: 0 }}
                        transition={{ duration: 2.2, repeat: hovered ? Infinity : 0, ease: 'easeInOut' }}
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-white/30 bg-gradient-to-br ${course.gradient} text-white shadow-[0_12px_30px_rgba(0,0,0,0.45)]`}
                      >
                        <Icon className="h-6 w-6" />
                      </motion.div>

                      <div className="flex flex-col items-end gap-1.5">
                        <div className="flex items-center gap-1.5">
                          {course.isNew && (
                            <span className="rounded-full bg-[#00AD4A] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white shadow-lg">
                              NEW
                            </span>
                          )}
                          <span className="rounded-full border border-white/25 bg-[#090C2B]/70 px-2.5 py-0.5 text-[11px] font-bold text-white backdrop-blur-md">
                            {course.category}
                          </span>
                        </div>
                        <span className="rounded-md bg-black/45 px-2 py-0.5 font-mono text-[10px] font-bold text-[#7CFFB2] backdrop-blur-sm">
                          {course.shortCode}
                        </span>
                      </div>
                    </div>

                    <div
                      style={{ transform: 'translateZ(34px)' }}
                      className="absolute right-5 bottom-3 left-5"
                    >
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#66FFA8]">
                        {course.mode}
                      </p>
                      <h3 className="font-display text-2xl font-black tracking-tight text-white">
                        {course.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 pt-4 pb-3">
                    <p className="text-sm leading-relaxed text-indigo-100/85">
                      {course.tagline}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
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

                <div
                  style={{ transform: 'translateZ(48px)' }}
                  className="flex items-center justify-between gap-2 border-t border-white/10 px-6 py-4"
                >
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
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-md transition hover:border-[#00AD4A] hover:bg-[#00AD4A]"
                    >
                      <RotateCw className="h-3 w-3" />
                      Modules
                    </button>
                    <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#333399] to-[#00AD4A] px-3 py-1.5 text-[11px] font-extrabold text-white shadow">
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
                className="absolute inset-0 flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] border border-[#00AD4A]/65 bg-gradient-to-br from-[#121852] via-[#0B1038] to-[#062F24] p-6 text-white shadow-[0_28px_70px_rgba(0,173,74,0.28)]"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/12 pb-3">
                    <div>
                      <span className="font-mono text-[11px] font-bold text-[#66FFA8]">
                        {course.shortCode} • PRACTICAL MODULES
                      </span>
                      <h3 className="font-display text-xl font-black text-white">{course.name}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFlipped(false)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20"
                    >
                      <RotateCw className="h-3.5 w-3.5" />
                      Overview
                    </button>
                  </div>

                  <div className="mt-3 rounded-xl border border-[#00AD4A]/35 bg-[#00AD4A]/12 p-3">
                    <p className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#7CFFB2]">
                      <Wrench className="h-3 w-3" />
                      Real Lab Setup
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-indigo-100">{course.labFocus}</p>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {course.modules.slice(0, 4).map((m, idx) => (
                      <li
                        key={m}
                        className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/6 px-3 py-2 text-xs text-indigo-100"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#333399] to-[#00AD4A] text-[10px] font-bold text-white">
                          {idx + 1}
                        </span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-white/12 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course)}
                    className="cursor-pointer rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20"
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
                    className="cursor-pointer rounded-xl bg-gradient-to-r from-[#00AD4A] to-[#333399] px-5 py-2.5 text-xs font-extrabold text-white shadow-lg hover:scale-105"
                  >
                    Join {course.name} Demo
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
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
        className="relative flex h-[470px] w-full items-center justify-center overflow-hidden rounded-[32px] border border-white/12 bg-[#070B28]/80 px-4 backdrop-blur-xl"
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
              className={`absolute flex h-[390px] w-[290px] cursor-pointer flex-col justify-between overflow-hidden rounded-[26px] border sm:w-[340px] ${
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

                <h3 className="absolute right-4 bottom-3 left-4 font-display text-2xl font-black text-white">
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
            Focused Course {safeCenter + 1} / {count}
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

export default function CoursesSection({ onSelectCourse, onOpenBooking }) {
  const [activeCategory, setActiveCategory] = useState('All Courses');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTrackGuide, setSelectedTrackGuide] = useState(null);
  const [viewMode, setViewMode] = useState('grid');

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
      className="relative z-10 overflow-hidden bg-gradient-to-b from-[#060920] via-[#0C1240] to-[#070B28] py-20 text-white sm:py-28"
    >
      <Suspense fallback={null}>
        <CoursesBackground3D />
      </Suspense>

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
            13 Job-Ready Offline Programs
          </span>
          <h2 className="mt-4 font-display text-3xl font-black tracking-tight text-white sm:text-5xl">
            Industry-Focused Courses Built for{' '}
            <span className="bg-gradient-to-r from-[#7CFFB2] via-[#00D2B8] to-[#8C92FF] bg-clip-text text-transparent">
              Real Tech Careers
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-indigo-100/80 sm:text-base">
            Train face-to-face with experienced mentors across{' '}
            <strong className="text-[#66FFA8]">GEN AI</strong>,{' '}
            <strong className="text-white">FullStack Development</strong>, Cloud DevOps, Mobile
            Apps, and Cisco Networking. Preview lab modules or open the full practical syllabus.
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

        <div className="mt-8 flex flex-col items-stretch justify-between gap-4 xl:flex-row xl:items-center">
          <div className="flex flex-wrap gap-2">
            {COURSE_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-extrabold transition-all sm:text-sm ${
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

          <div className="flex flex-wrap items-center gap-3">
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

            <div className="relative flex-1 sm:w-64 sm:flex-initial">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-indigo-300" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search GEN AI, FullStack, CCNA..."
                className="w-full rounded-full border border-white/15 bg-white/10 py-2.5 pr-4 pl-10 text-sm text-white placeholder-indigo-200/60 backdrop-blur-md focus:border-[#00AD4A] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {viewMode === 'grid' ? (
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredCourses.map((course, idx) => {
                const isHighlighted = highlightedNames.has(course.name);
                const isDimmed = selectedTrackGuide && !isHighlighted;
                return (
                  <CinematicCourseCard
                    key={course.id}
                    course={course}
                    index={idx}
                    isHighlighted={isHighlighted}
                    isDimmed={isDimmed}
                    onSelectCourse={onSelectCourse}
                    onOpenBooking={onOpenBooking}
                  />
                );
              })}
            </AnimatePresence>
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
              Show All 13 Courses
            </button>
          </div>
        )}

        <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-3xl border border-[#00AD4A]/40 bg-gradient-to-r from-[#333399]/80 via-[#1C2474]/85 to-[#00AD4A]/40 p-6 text-white backdrop-blur-xl sm:flex-row sm:px-8">
          <div>
            <h3 className="font-display text-xl font-extrabold">
              Want a Custom Combo (e.g., GEN AI + FullStack or Networking + CCNA)?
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
