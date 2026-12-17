import React, { useState, useMemo, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionValueEvent,
} from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  Flame,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Mouse,
} from 'lucide-react';
import { WORKSHOPS } from '../data/instituteData.jsx';

/**
 * Individual 3D Horizontal Cinema Card driven by continuous scroll progress.
 * Slides horizontally from right -> dead center -> left while rotating in 3D space.
 */
function WorkshopCinemaCard({
  ws,
  index,
  total,
  smoothProgress,
  isActive,
  onOpenBooking,
}) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const step = total > 1 ? 1 / (total - 1) : 1;
  const center = total > 1 ? index * step : 0;

  // Always pass 5 strictly monotonically increasing stops
  const stops =
    total > 1
      ? [
          center - step * 1.1,
          center - step * 0.58,
          center,
          center + step * 0.58,
          center + step * 1.1,
        ]
      : [-1, -0.5, 0, 0.5, 1];

  const x = useTransform(
    smoothProgress,
    stops,
    total > 1 ? ['100vw', '52vw', '0vw', '-52vw', '-100vw'] : ['0vw', '0vw', '0vw', '0vw', '0vw']
  );
  const scale = useTransform(
    smoothProgress,
    stops,
    total > 1 ? [0.66, 0.82, 1, 0.82, 0.66] : [1, 1, 1, 1, 1]
  );
  const rotateY = useTransform(
    smoothProgress,
    stops,
    total > 1 ? [-50, -34, 0, 34, 50] : [0, 0, 0, 0, 0]
  );
  const rotateZ = useTransform(
    smoothProgress,
    stops,
    total > 1 ? [4, 2, 0, -2, -4] : [0, 0, 0, 0, 0]
  );
  const opacity = useTransform(
    smoothProgress,
    stops,
    total > 1 ? [0, 0.35, 1, 0.35, 0] : [1, 1, 1, 1, 1]
  );

  // Rack-focus photo clarity & diagonal light flare on center arrival
  const imgScale = useTransform(
    smoothProgress,
    stops,
    total > 1 ? [1.22, 1.12, 1.0, 1.12, 1.22] : [1, 1, 1, 1, 1]
  );
  const imgBlur = useTransform(
    smoothProgress,
    stops,
    total > 1
      ? ['blur(6px)', 'blur(2px)', 'blur(0px)', 'blur(2px)', 'blur(6px)']
      : ['blur(0px)', 'blur(0px)', 'blur(0px)', 'blur(0px)', 'blur(0px)']
  );
  const sheenX = useTransform(
    smoothProgress,
    [center - step * 0.45, center + step * 0.45],
    ['-120%', '160%']
  );

  // Interactive cursor 3D tilt when active in center
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const springTilt = { stiffness: 200, damping: 20 };
  const tiltX = useSpring(useTransform(my, [0, 1], [6, -6]), springTilt);
  const tiltY = useSpring(useTransform(mx, [0, 1], [-6, 6]), springTilt);

  const handleMouseMove = (e) => {
    if (!cardRef.current || !isActive) return;
    const rect = cardRef.current.getBoundingClientRect();
    mx.set(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
    my.set(Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)));
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      style={{
        x,
        scale,
        rotateY,
        rotateZ,
        opacity,
        zIndex: isActive ? 30 : 10,
        transformStyle: 'preserve-3d',
        pointerEvents: isActive ? 'auto' : 'none',
      }}
      className={
        total <= 1
          ? 'relative w-full max-w-4xl will-change-transform'
          : 'absolute w-[90vw] max-w-4xl will-change-transform'
      }
    >
      {/* Floor 3D Reflection Shadow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-5 left-10 right-10 h-10 rounded-full blur-2xl transition-opacity duration-500 ${
          isActive ? 'bg-[#00AD4A]/45 opacity-100' : 'bg-[#333399]/30 opacity-30'
        }`}
      />

      <motion.article
        ref={cardRef}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: isActive ? tiltX : 0,
          rotateY: isActive ? tiltY : 0,
          transformStyle: 'preserve-3d',
        }}
        className={`relative grid overflow-hidden rounded-[30px] border bg-[#0E1447]/95 shadow-[0_32px_90px_rgba(0,0,0,0.65)] backdrop-blur-2xl md:grid-cols-12 ${
          isActive ? 'border-[#00AD4A]/70' : 'border-white/15'
        }`}
      >
        {/* Specular Light Flare Sweep */}
        <motion.div
          aria-hidden="true"
          style={{ x: sheenX }}
          className="pointer-events-none absolute inset-y-0 -left-1/2 z-30 w-1/3 skew-x-[-24deg] bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />

        {/* Left Cinema Photo Plane */}
        <div className="relative h-36 overflow-hidden sm:h-48 md:col-span-5 md:h-auto md:min-h-[340px]">
          <motion.img
            src={ws.image}
            alt={ws.title}
            style={{ scale: imgScale, filter: imgBlur }}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#333399]/60 via-transparent to-[#00AD4A]/35 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E1447] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#0E1447]" />

          <div
            style={{ transform: 'translateZ(30px)' }}
            className="absolute top-4 left-4 flex flex-wrap gap-2"
          >
            <span className="rounded-full bg-gradient-to-r from-[#00AD4A] to-[#333399] px-3.5 py-1 text-[11px] font-black uppercase tracking-wider text-white shadow-lg">
              {ws.badge}
            </span>
          </div>

          <span className="absolute bottom-4 left-4 rounded-full border border-white/25 bg-black/50 px-3 py-1 font-mono text-[11px] font-bold text-[#7CFFB2] backdrop-blur-md">
            0{index + 1} / 0{total} • {ws.category}
          </span>
        </div>

        {/* Right Content Details */}
        <div className="flex flex-col justify-between p-4 sm:p-6 lg:p-8 md:col-span-7">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#66FFA8]">
              <Calendar className="h-4 w-4" />
              {ws.schedule}
            </div>

            <h3 className="mt-2.5 font-display text-2xl font-black leading-tight text-white sm:text-3xl">
              {ws.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-indigo-100/85">
              {ws.description}
            </p>

            <div className="mt-5 grid gap-2 sm:grid-cols-1">
              {ws.takeaways.map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/6 px-3.5 py-2 text-xs font-semibold text-indigo-100"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#14D968]" />
                  {point}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-white/12 pt-5">
            <button
              type="button"
              onClick={() =>
                onOpenBooking({
                  type: 'Workshop / Hackathon Seat',
                  title: ws.title,
                })
              }
              className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#00AD4A] via-[#00C896] to-[#333399] py-3.5 text-sm font-extrabold text-white shadow-[0_12px_32px_rgba(0,173,74,0.35)] transition hover:scale-[1.02] animate-gradient-shift ${
                hovered ? 'brightness-110' : ''
              }`}
            >
              Reserve Your Seat
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export default function WorkshopsSection({ onOpenBooking, onOpenWorkshopsPage }) {
  const runwayRef = useRef(null);
  const [filter, setFilter] = useState('All Events');
  const [activeIdx, setActiveIdx] = useState(0);

  const workshopCategories = useMemo(
    () => ['All Events', ...new Set(WORKSHOPS.map((w) => w.category))],
    []
  );

  const visibleWorkshops = useMemo(() => {
    if (filter === 'All Events') return WORKSHOPS;
    return WORKSHOPS.filter((w) => w.category === filter);
  }, [filter]);

  const count = visibleWorkshops.length;
  const runwayHeightStyle = count <= 1 ? undefined : { height: `${Math.max(count, 1) * 90 + 25}vh` };

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (count <= 1) {
      if (activeIdx !== 0) setActiveIdx(0);
      return;
    }
    const clamped = Math.max(0, Math.min(1, latest));
    const nextIdx = Math.round(clamped * (count - 1));
    if (nextIdx !== activeIdx) setActiveIdx(nextIdx);
  });

  const scrollToCard = (targetIdx) => {
    if (!runwayRef.current) return;
    const clampedIdx = Math.max(0, Math.min(count - 1, targetIdx));
    const rectTop = runwayRef.current.getBoundingClientRect().top + window.scrollY;
    const scrollable = runwayRef.current.offsetHeight - window.innerHeight;
    const targetY =
      count <= 1
        ? rectTop
        : rectTop + (clampedIdx / (count - 1)) * Math.max(scrollable, 0);

    if (window.__lifeboatLenis) {
      window.__lifeboatLenis.scrollTo(targetY, { duration: 0.9 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const handleFilterChange = (cat) => {
    setFilter(cat);
    setActiveIdx(0);
    if (runwayRef.current) {
      const topY = runwayRef.current.getBoundingClientRect().top + window.scrollY;
      if (window.scrollY > topY) {
        if (window.__lifeboatLenis) {
          window.__lifeboatLenis.scrollTo(topY, { duration: 0.6 });
        } else {
          window.scrollTo({ top: topY, behavior: 'smooth' });
        }
      }
    }
  };

  const activeWorkshop = visibleWorkshops[Math.min(activeIdx, Math.max(count - 1, 0))];

  return (
    <section
      id="workshops"
      ref={runwayRef}
      style={runwayHeightStyle}
      className="relative z-10 overflow-x-clip bg-[#070B28]"
    >
      {/* Sticky Full-Viewport 3D Horizontal Cinema Stage */}
      <div
        className={`${
          count <= 1
            ? 'relative flex min-h-[620px] w-full flex-col justify-between gap-6 py-14 sm:py-16 lg:py-20'
            : 'sticky top-0 flex min-h-screen w-full flex-col justify-between gap-4 pt-20 pb-5 sm:pt-24 sm:pb-7 lg:h-screen lg:overflow-hidden'
        } bg-gradient-to-b from-[#070B28] via-[#0F154A] to-[#080D32] text-white`}
      >
        {/* Ambient Cross-Fading Blurred Lab Backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <AnimatePresence mode="wait">
            {activeWorkshop && (
              <motion.img
                key={activeWorkshop.id}
                src={activeWorkshop.image}
                alt=""
                initial={{ opacity: 0, scale: 1.14 }}
                animate={{ opacity: 0.22, scale: 1.06 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7 }}
                className="h-full w-full object-cover blur-2xl"
              />
            )}
          </AnimatePresence>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,173,74,0.16)_0%,rgba(7,11,40,0.92)_72%)]" />
        </div>

        {/* Sticky Top Header & Filters */}
        <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#14D968]/45 bg-[#00AD4A]/15 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#7CFFB2]">
                <Flame className="h-3.5 w-3.5" />
                Live Campus Workshop • Hands-On Offline Session
              </span>
              <h2 className="mt-2 font-display text-2xl font-black tracking-tight text-white sm:text-4xl">
                Hands-On Offline{' '}
                <span className="bg-gradient-to-r from-[#7CFFB2] via-[#00D2B8] to-[#8C92FF] bg-clip-text text-transparent">
                  GEN AI Workshop
                </span>
              </h2>
            </div>

            {/* Category Filters + Dedicated Page Link */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {workshopCategories.length > 2 &&
                workshopCategories.map((cat) => {
                  const active = filter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleFilterChange(cat)}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-all ${
                        active
                          ? 'bg-gradient-to-r from-[#00AD4A] to-[#333399] text-white shadow-lg'
                          : 'border border-white/15 bg-white/8 text-indigo-100 hover:border-white/35'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              {onOpenWorkshopsPage && (
                <button
                  type="button"
                  onClick={onOpenWorkshopsPage}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#14D968]/60 bg-[#00AD4A]/20 px-4 py-1.5 text-xs font-extrabold text-[#7CFFB2] transition hover:bg-[#00AD4A] hover:text-white"
                >
                  Explore Dec 19 Modules &amp; Register
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Center 3D Horizontal Card Arena */}
        <div
          className="relative z-20 flex flex-1 items-center justify-center px-4"
          style={{ perspective: 1500 }}
        >
          {visibleWorkshops.map((ws, idx) => (
            <WorkshopCinemaCard
              key={`${filter}-${ws.id}`}
              ws={ws}
              index={idx}
              total={count}
              smoothProgress={smoothProgress}
              isActive={idx === activeIdx}
              onOpenBooking={onOpenBooking}
            />
          ))}
        </div>

        {/* Bottom Progress & Navigation Bar */}
        <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            {count > 1 && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1.5 text-xs font-bold text-[#7CFFB2]">
                <Mouse className="h-3.5 w-3.5 animate-bounce" />
                Scroll to explore workshops
              </span>
            )}
            <span className="font-mono text-xs font-bold text-indigo-200">
              0{Math.min(activeIdx + 1, count)} / 0{count}
            </span>
          </div>

          {count > 1 && (
            <>
              {/* Clickable Dots */}
              <div className="flex items-center gap-2">
                {visibleWorkshops.map((ws, idx) => (
                  <button
                    key={ws.id}
                    type="button"
                    aria-label={`Jump to ${ws.title}`}
                    onClick={() => scrollToCard(idx)}
                    className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                      idx === activeIdx
                        ? 'w-9 bg-gradient-to-r from-[#00AD4A] to-[#00D2B8]'
                        : 'w-2.5 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>

              {/* Prev / Next Arrows */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous workshop card"
                  disabled={activeIdx <= 0}
                  onClick={() => scrollToCard(activeIdx - 1)}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-[#00AD4A] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next workshop card"
                  disabled={activeIdx >= count - 1}
                  onClick={() => scrollToCard(activeIdx + 1)}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-[#00AD4A] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
