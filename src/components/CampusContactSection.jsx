import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Mail,
  PhoneCall,
  Send,
  CheckCircle2,
  Copy,
  Check,
  Smartphone,
  Building2,
  MessageSquare,
} from 'lucide-react';
import { APP_LINKS, COURSES } from '../data/instituteData.jsx';

export default function CampusContactSection({ onOpenWorkshops, onSelectCourse }) {
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [topic, setTopic] = useState('Course Admissions');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('admissions@lifeboatinstitute.in').catch(() => {});
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !contactInfo.trim() || !message.trim()) return;
    setName((prev) => prev.trim());
    setContactInfo((prev) => prev.trim());
    setMessage((prev) => prev.trim());
    setSent(true);
  };

  const handleReset = () => {
    setName('');
    setContactInfo('');
    setMessage('');
    setSent(false);
  };

  return (
    <>
      <section
        id="contact"
        className="relative z-10 bg-gradient-to-b from-[#F4F7FF] to-[#E9EEFF] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Left Column: Direct Admissions & Support Channels */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-[#333399]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#333399]">
                <MessageSquare className="h-3.5 w-3.5 text-[#00AD4A]" />
                Connect With Lifeboat
              </span>

              <h2 className="mt-3 font-display text-3xl font-black tracking-tight text-[#131842] sm:text-4xl">
                Admissions, Lab Visits &amp;{' '}
                <span className="bg-gradient-to-r from-[#333399] to-[#00AD4A] bg-clip-text text-transparent">
                  Student Support
                </span>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Have questions about course syllabi, Dec 19 GEN AI workshop registrations, or
                college/corporate group training? Reach our team directly.
              </p>

              {/* Direct Contact Cards */}
              <div className="mt-7 space-y-3.5">
                <div className="flex items-start gap-4 rounded-2xl border border-indigo-100 bg-white p-4 shadow-sm transition hover:border-[#00AD4A]/50">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#333399] to-[#00AD4A] text-white shadow">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-extrabold text-[#131842]">
                      Offline Training Campus
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-600">
                      Open Mon – Sat, 9:00 AM – 7:30 PM for student counseling and offline
                      classroom walkthroughs.
                    </p>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-4 rounded-2xl border border-indigo-100 bg-white p-4 shadow-sm transition hover:border-[#00AD4A]/50">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#00AD4A]/15 text-[#008236]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-extrabold text-[#131842]">
                        Admissions &amp; Workshop Desk
                      </h3>
                      <p className="mt-0.5 font-mono text-xs font-semibold text-[#333399]">
                        admissions@lifeboatinstitute.in
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-indigo-100 bg-[#F4F7FF] px-2.5 py-1.5 text-[11px] font-bold text-[#333399] hover:bg-indigo-100"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#00AD4A]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-indigo-100 bg-white p-4 shadow-sm transition hover:border-[#00AD4A]/50">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#333399]/12 text-[#333399]">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-extrabold text-[#131842]">
                      College Workshops &amp; Bootcamps
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-600">
                      Partner with Lifeboat trainers for hands-on GEN AI, FullStack, Python, and
                      Cloud campus bootcamps.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Interactive Direct Message Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7"
            >
              <div className="overflow-hidden rounded-[28px] border border-indigo-100 bg-white p-6 shadow-[0_22px_60px_rgba(51,51,153,0.12)] sm:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-indigo-50 pb-4">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#008236]">
                      Direct Message
                    </span>
                    <h3 className="font-display text-2xl font-black text-[#131842]">
                      Send an Enquiry to Our Team
                    </h3>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00AD4A]/12 text-[#00AD4A]">
                    <PhoneCall className="h-5 w-5" />
                  </div>
                </div>

                {!sent ? (
                  <form onSubmit={handleSubmit} className="space-y-4" data-form="contact-enquiry">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="mb-1.5 block text-xs font-bold text-slate-700">
                          Your Full Name
                        </label>
                        <input
                          id="contact-name"
                          name="fullName"
                          required
                          minLength={2}
                          autoComplete="name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g., Sai Kiran"
                          className="w-full rounded-xl border border-indigo-100 bg-[#F6F8FF] px-4 py-3 text-sm text-[#131842] placeholder-slate-400 focus:border-[#00AD4A] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-info" className="mb-1.5 block text-xs font-bold text-slate-700">
                          Phone / Email
                        </label>
                        <input
                          id="contact-info"
                          name="contactInfo"
                          required
                          minLength={5}
                          type="text"
                          value={contactInfo}
                          onChange={(e) => setContactInfo(e.target.value)}
                          placeholder="+91 98765 43210 or email"
                          className="w-full rounded-xl border border-indigo-100 bg-[#F6F8FF] px-4 py-3 text-sm text-[#131842] placeholder-slate-400 focus:border-[#00AD4A] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-topic" className="mb-1.5 block text-xs font-bold text-slate-700">
                        Enquiry Topic
                      </label>
                      <select
                        id="contact-topic"
                        name="topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full rounded-xl border border-indigo-100 bg-[#F6F8FF] px-4 py-3 text-sm font-semibold text-[#333399] focus:border-[#00AD4A] focus:bg-white focus:outline-none"
                      >
                        <option value="Course Admissions">Course Admissions &amp; Fees</option>
                        <option value="Dec 19 GEN AI Workshop">Dec 19 GEN AI Workshop Registration</option>
                        <option value="College / Group Workshop">College / Corporate Workshop</option>
                        <option value="Recorded Classes App Support">Recorded Classes App Help</option>
                        <option value="Other Question">Other Question</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="mb-1.5 block text-xs font-bold text-slate-700">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        minLength={5}
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us which course or workshop you're interested in and how we can help..."
                        className="w-full resize-none rounded-xl border border-indigo-100 bg-[#F6F8FF] px-4 py-3 text-sm text-[#131842] placeholder-slate-400 focus:border-[#00AD4A] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#333399] via-[#2656B0] to-[#00AD4A] py-4 text-sm font-extrabold text-white shadow-[0_12px_30px_rgba(51,51,153,0.28)] transition hover:scale-[1.01] animate-gradient-shift"
                    >
                      <Send className="h-4 w-4" />
                      Send Message to Lifeboat
                    </button>
                  </form>
                ) : (
                  <div className="py-8 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#00AD4A]/15 text-[#00AD4A]">
                      <CheckCircle2 className="h-9 w-9" />
                    </div>
                    <h4 className="mt-4 font-display text-2xl font-black text-[#333399]">
                      Message Sent Successfully!
                    </h4>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                      Thanks <strong className="text-[#131842]">{name}</strong>! We received your
                      enquiry regarding <strong className="text-[#008236]">{topic}</strong> and
                      will get back to you via{' '}
                      <span className="font-mono font-bold text-[#131842]">{contactInfo}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-6 cursor-pointer rounded-xl bg-gradient-to-r from-[#333399] to-[#00AD4A] px-6 py-3 text-sm font-bold text-white"
                    >
                      Send Another Message
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Brand Footer */}
      <footer className="relative z-10 bg-[#131842] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white p-1.5 shadow-lg">
                  <img src="/logo.png" alt="Lifeboat Logo" className="h-full w-full object-contain" />
                </div>
                <div>
                  <p className="font-display text-xl font-black text-white">
                    LIFE<span className="text-[#14D968]">BOAT</span>
                  </p>
                  <p className="text-xs text-indigo-200/80">Offline Tech Training Institute</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-indigo-100/80">
                Hands-on offline classroom training across GEN AI, Vibe Coding, MERN/MEAN/Python/Java
                FullStack, Web &amp; Databases, Mobile (iOS/Android/Kotlin/KMP/Flutter), AWS &amp;
                DevOps—plus our recorded classes app.
              </p>
            </div>

            <div className="md:col-span-5">
              <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#66FFA8]">
                Our {COURSES.length} Offline Courses
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 sm:grid-cols-3">
                {COURSES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onSelectCourse && onSelectCourse(c)}
                    className="cursor-pointer text-left text-xs font-medium text-indigo-100/85 transition hover:text-[#14D968]"
                  >
                    • {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="flex items-center gap-1.5 font-display text-sm font-extrabold uppercase tracking-wider text-[#66FFA8]">
                <Smartphone className="h-4 w-4" />
                Recorded Classes App
              </h3>
              <p className="mt-2 text-xs text-indigo-200/80">
                Install <strong>{APP_LINKS.appName}</strong> for online recorded lessons:
              </p>
              <div className="mt-3 flex flex-col gap-2.5">
                <a
                  href={APP_LINKS.appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-black/70 px-4 py-2.5 text-xs font-bold text-white transition hover:border-[#00AD4A]"
                >
                  Download on App Store
                </a>
                <a
                  href={APP_LINKS.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00AD4A] to-[#333399] px-4 py-2.5 text-xs font-bold text-white transition hover:brightness-110"
                >
                  Get it on Google Play
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/12 pt-6 text-xs text-indigo-200/70 sm:flex-row">
            <p>© {new Date().getFullYear()} Lifeboat Institute. Empowering Students Offline &amp; Beyond.</p>
            <div className="flex flex-wrap gap-5">
              <a href="#hero" className="hover:text-white">Home</a>
              <a href="#about" className="hover:text-white">About</a>
              <a href="#courses" className="hover:text-white">Courses</a>
              {onOpenWorkshops && (
                <button
                  type="button"
                  onClick={onOpenWorkshops}
                  className="cursor-pointer font-semibold text-[#66FFA8] hover:text-white"
                >
                  Workshops (Dec 19)
                </button>
              )}
              <a href="#support" className="hover:text-white">Support</a>
              <a href="#contact" className="hover:text-white">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
