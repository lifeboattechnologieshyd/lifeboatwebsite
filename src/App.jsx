import React, { useState, useEffect, useCallback, useRef } from 'react';
import Lenis from 'lenis';
import TopAnnouncementBar from './components/TopAnnouncementBar.jsx';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import CoursesSection from './components/CoursesSection.jsx';
import WorkshopsSection from './components/WorkshopsSection.jsx';
import RecordedAppSection from './components/RecordedAppSection.jsx';
import CampusContactSection from './components/CampusContactSection.jsx';
import WorkshopsPage from './components/WorkshopsPage.jsx';
import CourseDetailPage from './components/CourseDetailPage.jsx';
import BookingModal from './components/BookingModal.jsx';
import { COURSES } from './data/instituteData.jsx';

function detectRouteFromLocation() {
  if (typeof window === 'undefined') {
    return { page: 'home', courseId: null };
  }
  const path = window.location.pathname;
  const hash = window.location.hash;

  if (path === '/workshops' || hash === '#/workshops') {
    return { page: 'workshops', courseId: null };
  }

  const courseMatch =
    path.match(/^\/courses\/([^/]+)\/?$/) || hash.match(/^#\/courses\/([^/]+)\/?$/);
  if (courseMatch) {
    const found = COURSES.find((c) => c.id === courseMatch[1]);
    if (found) {
      return { page: 'course', courseId: found.id };
    }
  }

  return { page: 'home', courseId: null };
}

const SECTION_ORDER = ['#hero', '#about', '#courses', '#workshops', '#support', '#contact'];

function normalizeSectionHash(hash) {
  if (!hash) return '#hero';
  if (hash === '#recorded-app') return '#support';
  return SECTION_ORDER.includes(hash) ? hash : '#hero';
}

export default function App() {
  const [route, setRoute] = useState(detectRouteFromLocation);
  const [activeSection, setActiveSection] = useState(() =>
    typeof window !== 'undefined' ? normalizeSectionHash(window.location.hash) : '#hero'
  );
  const [focusedCourseId, setFocusedCourseId] = useState(null);
  const [bookingContext, setBookingContext] = useState(null);

  const scrollSpyLockUntilRef = useRef(0);
  const lastViewedCourseIdRef = useRef(route.courseId || null);
  const pendingHomeScrollRef = useRef(null);
  const prevPageRef = useRef(route.page);
  const routePageRef = useRef(route.page);
  routePageRef.current = route.page;

  const selectedCourse =
    route.page === 'course'
      ? COURSES.find((c) => c.id === route.courseId) || COURSES[0]
      : null;

  const scrollToTopImmediate = useCallback(() => {
    window.scrollTo(0, 0);
    if (window.__lifeboatLenis) {
      window.__lifeboatLenis.resize();
      window.__lifeboatLenis.scrollTo(0, { immediate: true, force: true });
    }
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      if (window.__lifeboatLenis) {
        window.__lifeboatLenis.scrollTo(0, { immediate: true, force: true });
      }
    });
  }, []);

  const alignToSelector = useCallback(
    (selector, { immediate = false, centerInViewport = false, fallbackSelector = '#courses' } = {}) => {
      const computeTargetY = (el) => {
        const rect = el.getBoundingClientRect();
        const offset = centerInViewport
          ? Math.max(96, (window.innerHeight - rect.height) / 2)
          : 84;
        return Math.max(0, rect.top + window.scrollY - offset);
      };

      const attemptScroll = (tries = 0) => {
        const target =
          document.querySelector(selector) ||
          (fallbackSelector ? document.querySelector(fallbackSelector) : null);

        if (target) {
          if (window.__lifeboatLenis) {
            window.__lifeboatLenis.resize();
          }
          const targetY = computeTargetY(target);

          if (immediate) {
            window.scrollTo(0, targetY);
            if (window.__lifeboatLenis) {
              window.__lifeboatLenis.scrollTo(targetY, { immediate: true, force: true });
            }
            // Second frame verification so layout / image heights never drift
            setTimeout(() => {
              const latestTarget =
                document.querySelector(selector) ||
                (fallbackSelector ? document.querySelector(fallbackSelector) : null);
              if (!latestTarget) return;
              if (window.__lifeboatLenis) window.__lifeboatLenis.resize();
              const refreshedY = computeTargetY(latestTarget);
              if (Math.abs(window.scrollY - refreshedY) > 24) {
                window.scrollTo(0, refreshedY);
                if (window.__lifeboatLenis) {
                  window.__lifeboatLenis.scrollTo(refreshedY, { immediate: true, force: true });
                }
              }
            }, 90);
          } else if (window.__lifeboatLenis) {
            window.__lifeboatLenis.scrollTo(targetY, { duration: 0.85 });
          } else {
            window.scrollTo({ top: targetY, behavior: 'smooth' });
          }
          return;
        }

        if (tries < 15) {
          requestAnimationFrame(() => attemptScroll(tries + 1));
        }
      };

      requestAnimationFrame(() => requestAnimationFrame(() => attemptScroll(0)));
    },
    []
  );

  const scrollToSection = useCallback(
    (hash, opts = {}) => {
      const normalized = normalizeSectionHash(hash);
      setActiveSection(normalized);
      scrollSpyLockUntilRef.current = Date.now() + 1000;
      alignToSelector(hash, opts);
    },
    [alignToSelector]
  );

  const openWorkshopsPage = useCallback(() => {
    pendingHomeScrollRef.current = null;
    setFocusedCourseId(null);
    setRoute({ page: 'workshops', courseId: null });
    if (window.location.pathname !== '/workshops') {
      window.history.pushState({ page: 'workshops' }, '', '/workshops');
    }
    scrollToTopImmediate();
  }, [scrollToTopImmediate]);

  const openCoursePage = useCallback(
    (course) => {
      if (!course) return;
      pendingHomeScrollRef.current = null;
      lastViewedCourseIdRef.current = course.id;
      setFocusedCourseId(course.id);
      setRoute({ page: 'course', courseId: course.id });
      const targetPath = `/courses/${course.id}`;
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ page: 'course', courseId: course.id }, '', targetPath);
      }
      scrollToTopImmediate();
    },
    [scrollToTopImmediate]
  );

  const navigateHomeSection = useCallback(
    (hash = '#hero', { returnToCourseId = null } = {}) => {
      const normalized = normalizeSectionHash(hash);
      const wasSubpage = routePageRef.current !== 'home';
      setActiveSection(normalized);
      scrollSpyLockUntilRef.current = Date.now() + 1100;

      if (returnToCourseId) {
        setFocusedCourseId(returnToCourseId);
      } else if (normalized !== '#courses') {
        setFocusedCourseId(null);
      }

      const nextUrl = `/${hash === '#hero' ? '' : hash}`;
      if (window.location.pathname !== '/' || window.location.hash !== (hash === '#hero' ? '' : hash)) {
        window.history.pushState({ page: 'home' }, '', nextUrl);
      }

      if (wasSubpage) {
        pendingHomeScrollRef.current = returnToCourseId
          ? {
              selector: `#course-card-${returnToCourseId}`,
              centerInViewport: true,
              fallbackSelector: '#courses',
            }
          : {
              selector: hash,
              centerInViewport: false,
              fallbackSelector: '#hero',
            };
        setRoute({ page: 'home', courseId: null });
      } else {
        scrollToSection(hash, { immediate: false });
      }
    },
    [scrollToSection]
  );

  const handleBackFromCourse = useCallback(() => {
    const courseId = selectedCourse?.id || lastViewedCourseIdRef.current;
    navigateHomeSection('#courses', { returnToCourseId: courseId });
  }, [navigateHomeSection, selectedCourse]);

  useEffect(() => {
    if (!focusedCourseId || route.page !== 'home') return undefined;
    const t = setTimeout(() => setFocusedCourseId(null), 2600);
    return () => clearTimeout(t);
  }, [focusedCourseId, route.page]);

  useEffect(() => {
    if (route.page === 'workshops') {
      document.title = 'GEN AI Live Offline Workshop (Dec 19) | Lifeboat Institute';
    } else if (route.page === 'course' && selectedCourse) {
      document.title = `${selectedCourse.name} (${selectedCourse.shortCode}) | Lifeboat Institute`;
    } else {
      document.title = 'Lifeboat Institute — Offline Tech Classes, Workshops & Recorded App';
    }
  }, [route.page, selectedCourse]);

  useEffect(() => {
    if (route.page !== 'home') {
      prevPageRef.current = route.page;
      return;
    }

    const pending = pendingHomeScrollRef.current;
    if (pending) {
      pendingHomeScrollRef.current = null;
      alignToSelector(pending.selector, {
        immediate: true,
        centerInViewport: pending.centerInViewport,
        fallbackSelector: pending.fallbackSelector,
      });
    } else if (prevPageRef.current === 'course' && lastViewedCourseIdRef.current) {
      const cid = lastViewedCourseIdRef.current;
      setActiveSection('#courses');
      setFocusedCourseId(cid);
      scrollSpyLockUntilRef.current = Date.now() + 1100;
      if (window.location.hash && window.location.hash !== '#courses') {
        window.history.replaceState({ page: 'home' }, '', '/#courses');
      }
      alignToSelector(`#course-card-${cid}`, {
        immediate: true,
        centerInViewport: true,
        fallbackSelector: '#courses',
      });
    } else if (window.location.hash) {
      scrollToSection(window.location.hash, {
        immediate: prevPageRef.current !== 'home',
      });
    }

    prevPageRef.current = 'home';
  }, [route.page, alignToSelector, scrollToSection]);

  useEffect(() => {
    if (route.page !== 'home') return undefined;

    const detectActiveSection = () => {
      if (Date.now() < scrollSpyLockUntilRef.current) return;

      const docHeight = document.documentElement.scrollHeight;
      if (window.innerHeight + window.scrollY >= docHeight - 60) {
        setActiveSection('#contact');
        return;
      }

      if (window.scrollY < 140) {
        setActiveSection('#hero');
        return;
      }

      for (let i = SECTION_ORDER.length - 1; i >= 0; i -= 1) {
        const selector = SECTION_ORDER[i];
        const el = document.querySelector(selector);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 185) {
          setActiveSection(selector);
          return;
        }
      }
      setActiveSection('#hero');
    };

    window.addEventListener('scroll', detectActiveSection, { passive: true });
    detectActiveSection();
    return () => window.removeEventListener('scroll', detectActiveSection);
  }, [route.page]);

  useEffect(() => {
    const onPopState = () => {
      const next = detectRouteFromLocation();
      if (next.courseId) {
        lastViewedCourseIdRef.current = next.courseId;
      }
      setRoute(next);
      if (next.page !== 'home') {
        scrollToTopImmediate();
      } else if (!window.location.hash && routePageRef.current !== 'course') {
        setActiveSection('#hero');
        scrollToTopImmediate();
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [scrollToTopImmediate]);

  const navigateHomeSectionRef = useRef(navigateHomeSection);
  navigateHomeSectionRef.current = navigateHomeSection;
  const scrollToSectionRef = useRef(scrollToSection);
  scrollToSectionRef.current = scrollToSection;

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });
    window.__lifeboatLenis = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const handleAnchorClick = (e) => {
      if (e.defaultPrevented) return;
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      e.preventDefault();
      if (routePageRef.current !== 'home') {
        navigateHomeSectionRef.current(hash);
      } else {
        scrollToSectionRef.current(hash);
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      cancelAnimationFrame(rafId);
      if (window.__lifeboatLenis === lenis) {
        delete window.__lifeboatLenis;
      }
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#F4F7FF] text-[#131842]">
      {/* Top Scrolling Workshops & Hackathons Banner Above Header */}
      <TopAnnouncementBar
        onOpenWorkshops={openWorkshopsPage}
        onNavigateSection={navigateHomeSection}
      />

      {/* Sticky Header */}
      <Navbar
        currentPage={route.page}
        activeSection={activeSection}
        onNavigateHomeSection={navigateHomeSection}
        onOpenWorkshops={openWorkshopsPage}
        onOpenBooking={setBookingContext}
      />

      {/* Active Page View */}
      {route.page === 'workshops' ? (
        <main className="relative z-10">
          <WorkshopsPage
            onBackHome={() => navigateHomeSection('#hero')}
            onOpenBooking={setBookingContext}
          />
        </main>
      ) : route.page === 'course' && selectedCourse ? (
        <main className="relative z-10">
          <CourseDetailPage
            course={selectedCourse}
            onBackCourses={handleBackFromCourse}
            onSelectCoursePage={openCoursePage}
            onOpenWorkshops={openWorkshopsPage}
          />
        </main>
      ) : (
        <main className="relative z-10">
          <HeroSection onOpenWorkshops={openWorkshopsPage} />
          <AboutSection />
          <CoursesSection
            focusedCourseId={focusedCourseId}
            onSelectCourse={openCoursePage}
            onOpenBooking={setBookingContext}
          />
          <WorkshopsSection
            onOpenBooking={setBookingContext}
            onOpenWorkshopsPage={openWorkshopsPage}
          />
          <RecordedAppSection onOpenBooking={setBookingContext} />
          <CampusContactSection
            onOpenBooking={setBookingContext}
            onOpenWorkshops={openWorkshopsPage}
            onSelectCourse={openCoursePage}
          />
        </main>
      )}

      {/* Booking Modal */}
      <BookingModal
        bookingContext={bookingContext}
        onClose={() => setBookingContext(null)}
      />
    </div>
  );
}
