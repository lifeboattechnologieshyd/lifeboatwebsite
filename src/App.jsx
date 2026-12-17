import React, { useState, useEffect, useCallback } from 'react';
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

export default function App() {
  const [route, setRoute] = useState(detectRouteFromLocation);
  const [bookingContext, setBookingContext] = useState(null);

  const selectedCourse =
    route.page === 'course'
      ? COURSES.find((c) => c.id === route.courseId) || COURSES[0]
      : null;

  const scrollToTopImmediate = () => {
    requestAnimationFrame(() => {
      if (window.__lifeboatLenis) {
        window.__lifeboatLenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    });
  };

  const scrollToSection = useCallback((hash) => {
    const attemptScroll = (tries = 0) => {
      const target = document.querySelector(hash);
      if (target) {
        if (window.__lifeboatLenis) {
          window.__lifeboatLenis.scrollTo(target, { offset: -84 });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }
      if (tries < 12) {
        requestAnimationFrame(() => attemptScroll(tries + 1));
      }
    };
    requestAnimationFrame(() => attemptScroll(0));
  }, []);

  const openWorkshopsPage = useCallback(() => {
    setRoute({ page: 'workshops', courseId: null });
    if (window.location.pathname !== '/workshops') {
      window.history.pushState({ page: 'workshops' }, '', '/workshops');
    }
    scrollToTopImmediate();
  }, []);

  const openCoursePage = useCallback((course) => {
    if (!course) return;
    setRoute({ page: 'course', courseId: course.id });
    const targetPath = `/courses/${course.id}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page: 'course', courseId: course.id }, '', targetPath);
    }
    scrollToTopImmediate();
  }, []);

  const navigateHomeSection = useCallback(
    (hash = '#hero') => {
      const wasSubpage = route.page !== 'home';
      setRoute({ page: 'home', courseId: null });
      const nextUrl = `/${hash === '#hero' ? '' : hash}`;
      if (window.location.pathname !== '/' || window.location.hash !== (hash === '#hero' ? '' : hash)) {
        window.history.pushState({ page: 'home' }, '', nextUrl);
      }
      if (wasSubpage) {
        scrollToSection(hash);
      } else {
        scrollToSection(hash);
      }
    },
    [route.page, scrollToSection]
  );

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
    const onPopState = () => {
      const next = detectRouteFromLocation();
      setRoute(next);
      if (next.page !== 'home') {
        scrollToTopImmediate();
      } else if (window.location.hash) {
        scrollToSection(window.location.hash);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [scrollToSection]);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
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
      if (route.page !== 'home') {
        navigateHomeSection(hash);
      } else {
        scrollToSection(hash);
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
  }, [route.page, navigateHomeSection, scrollToSection]);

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
            onBackCourses={() => navigateHomeSection('#courses')}
            onSelectCoursePage={openCoursePage}
            onOpenWorkshops={openWorkshopsPage}
          />
        </main>
      ) : (
        <main className="relative z-10">
          <HeroSection onOpenWorkshops={openWorkshopsPage} />
          <AboutSection />
          <CoursesSection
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
