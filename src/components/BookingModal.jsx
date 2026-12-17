import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Sparkles } from 'lucide-react';
import { COURSES } from '../data/instituteData.jsx';

export default function BookingModal({ bookingContext, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState('GEN AI');
  const [batch, setBatch] = useState('Morning Batch');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (bookingContext) {
      setSubmitted(false);
      if (bookingContext.preferredBatch) {
        setBatch(bookingContext.preferredBatch);
      }
      if (bookingContext.title?.includes('Dec 19')) {
        setCourse('GEN AI Workshop — Dec 19');
      } else {
        const matched = COURSES.find((c) => bookingContext.title?.includes(c.name));
        if (matched) setCourse(matched.name);
      }
    }
  }, [bookingContext]);

  useEffect(() => {
    if (!bookingContext) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bookingContext, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setName((prev) => prev.trim());
    setPhone((prev) => prev.trim());
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {bookingContext && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D113D]/65 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-[28px] border border-indigo-100 bg-white p-6 text-[#131842] shadow-2xl sm:p-8"
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={onClose}
              className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-indigo-50 text-[#333399] transition hover:bg-indigo-100"
            >
              <X className="h-5 w-5" />
            </button>

            {!submitted ? (
              <>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00AD4A]/12 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#008236]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {bookingContext.type}
                </span>
                <h3 className="mt-3 font-display text-2xl font-black text-[#131842]">
                  {bookingContext.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  Reserve your offline classroom demo or workshop seat at Lifeboat Institute.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4" data-form="booking-modal">
                  <div>
                    <label htmlFor="modal-name" className="mb-1.5 block text-xs font-bold text-slate-700">
                      Student Name
                    </label>
                    <input
                      id="modal-name"
                      name="fullName"
                      required
                      minLength={2}
                      autoComplete="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-indigo-100 bg-[#F6F8FF] px-4 py-3 text-sm text-[#131842] placeholder-slate-400 focus:border-[#00AD4A] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="modal-phone" className="mb-1.5 block text-xs font-bold text-slate-700">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="modal-phone"
                      name="phone"
                      required
                      autoComplete="tel"
                      type="tel"
                      pattern="[0-9+\-\s()]{10,16}"
                      title="Please enter a valid 10-digit phone or WhatsApp number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-indigo-100 bg-[#F6F8FF] px-4 py-3 text-sm text-[#131842] placeholder-slate-400 focus:border-[#00AD4A] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="modal-course" className="mb-1.5 block text-xs font-bold text-slate-700">
                        Course Interest
                      </label>
                      <select
                        id="modal-course"
                        name="course"
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                        className="w-full rounded-xl border border-indigo-100 bg-[#F6F8FF] px-3.5 py-3 text-sm font-semibold text-[#333399] focus:border-[#00AD4A] focus:bg-white focus:outline-none"
                      >
                        <option value="GEN AI Workshop — Dec 19">GEN AI Workshop — Dec 19</option>
                        {COURSES.map((c) => (
                          <option key={c.id} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="modal-batch" className="mb-1.5 block text-xs font-bold text-slate-700">
                        Preferred Timing
                      </label>
                      <select
                        id="modal-batch"
                        name="batch"
                        value={batch}
                        onChange={(e) => setBatch(e.target.value)}
                        className="w-full rounded-xl border border-indigo-100 bg-[#F6F8FF] px-3.5 py-3 text-sm text-[#131842] focus:border-[#00AD4A] focus:bg-white focus:outline-none"
                      >
                        <option value="Morning Batch">Morning Batch</option>
                        <option value="Afternoon Lab">Afternoon Lab</option>
                        <option value="Evening Batch">Evening Batch</option>
                        <option value="Weekend Workshops">Weekend Workshops</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-2 w-full cursor-pointer rounded-2xl bg-gradient-to-r from-[#333399] via-[#2755AF] to-[#00AD4A] py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:scale-[1.02] animate-gradient-shift"
                  >
                    Confirm My Offline Demo Seat
                  </button>
                </form>
              </>
            ) : (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#00AD4A]/15 text-[#00AD4A]">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-black text-[#333399]">
                  Seat Request Reserved!
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Thank you, <strong className="text-[#131842]">{name}</strong>! Your offline seat
                  preference for <strong className="text-[#008236]">{course}</strong> ({batch}) is
                  noted. Our team will reach out on{' '}
                  <span className="font-mono font-bold text-[#131842]">{phone}</span>.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 cursor-pointer rounded-xl bg-gradient-to-r from-[#333399] to-[#00AD4A] px-6 py-3 text-sm font-bold text-white"
                >
                  Back to Lifeboat
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

