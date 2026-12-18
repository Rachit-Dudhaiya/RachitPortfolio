import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Github, Linkedin, Mail, Phone, RotateCcw, Send } from 'lucide-react';
import { contactDetails } from '../data/projectsData';

const EASE = [0.22, 1, 0.36, 1] as const;

const SPARK_OFFSETS = [
  { x: -58, y: -36, size: 6, delay: 0.12, color: '#B55436' },
  { x: 62, y: -30, size: 5, delay: 0.18, color: '#181715' },
  { x: -48, y: 40, size: 5, delay: 0.24, color: '#2B4C8C' },
  { x: 54, y: 36, size: 6, delay: 0.2, color: '#B55436' },
  { x: 0, y: -62, size: 4, delay: 0.15, color: '#181715' },
];

export const ContactPage: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [submittedName, setSubmittedName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [showMailFallback, setShowMailFallback] = useState(false);

  const buildMailtoHref = () => {
    const senderName = formData.name.trim() || 'Visitor';
    const subject = encodeURIComponent(`Project Inquiry from ${senderName}`);
    const body = encodeURIComponent(
      `Name: ${senderName}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
    );
    return `mailto:${contactDetails.email}?subject=${subject}&body=${body}`;
  };

  const fireCelebrateBurst = () => {
    if (prefersReducedMotion) return;

    const rect = cardRef.current?.getBoundingClientRect();
    const origin = rect
      ? {
          x: (rect.left + rect.width * 0.32) / window.innerWidth,
          y: (rect.top + rect.height * 0.48) / window.innerHeight,
        }
      : { x: 0.5, y: 0.5 };

    confetti({
      particleCount: 44,
      spread: 68,
      startVelocity: 32,
      ticks: 180,
      origin,
      colors: ['#181715', '#B55436', '#2B4C8C', '#e7e0d5'],
      disableForReducedMotion: true,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const senderName = formData.name.trim();
    const senderEmail = formData.email.trim();
    const senderMessage = formData.message.trim();

    if (!senderName || !senderEmail || !senderMessage) {
      setError('Please complete all fields.');
      setShowMailFallback(false);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
      setError('Please enter a valid email.');
      setShowMailFallback(false);
      return;
    }

    setError('');
    setShowMailFallback(false);
    setIsLoading(true);
    const startedAt = Date.now();

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: senderName,
          email: senderEmail,
          message: senderMessage,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        configured?: boolean;
      };

      const remaining = Math.max(0, 620 - (Date.now() - startedAt));
      if (remaining > 0) {
        await new Promise((resolve) => setTimeout(resolve, remaining));
      }

      if (!res.ok) {
        setError(data.error || 'Could not send message right now.');
        setShowMailFallback(data.configured === false || res.status >= 500);
        return;
      }

      setSubmittedName(senderName);
      setSubmitted(true);
      fireCelebrateBurst();
    } catch {
      setError('Network error while sending message.');
      setShowMailFallback(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setError('');
    setShowMailFallback(false);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="pt-8 sm:pt-14 max-w-site mx-auto pb-16 space-y-8">
      {/* Theme-Matched Minimal Header */}
      <div className="space-y-2">
        <span className="mono-label text-vermillion font-bold uppercase tracking-wider block">
          // GET IN TOUCH
        </span>
        <h1 className="text-[40px] sm:text-[56px] font-semibold tracking-tight leading-tight text-ink">
          Contact Us
        </h1>
      </div>

      {/* Warm Linen Framed Container matching site theme */}
      <div
        ref={cardRef}
        className="bg-paper-deep border border-rule rounded-[20px] shadow-page px-6 py-8 sm:px-12 sm:py-12"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-start">
          {/* Left Side: Minimal Underline Form + Submit Animation */}
          <div className="md:col-span-7">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -8 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="py-6 text-center space-y-5 relative"
                >
                  {/* Animated Ripple Seal + Drawn Checkmark */}
                  <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                    {!prefersReducedMotion && (
                      <>
                        <motion.span
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full border border-vermillion/45"
                          initial={{ scale: 0.65, opacity: 0.85 }}
                          animate={{ scale: 1.9, opacity: 0 }}
                          transition={{ duration: 1.25, ease: 'easeOut' }}
                        />
                        <motion.span
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full border border-ink/30"
                          initial={{ scale: 0.7, opacity: 0.7 }}
                          animate={{ scale: 1.65, opacity: 0 }}
                          transition={{ duration: 1.1, delay: 0.14, ease: 'easeOut' }}
                        />
                        {SPARK_OFFSETS.map((spark, idx) => (
                          <motion.span
                            key={idx}
                            aria-hidden="true"
                            className="absolute rounded-full"
                            style={{
                              width: spark.size,
                              height: spark.size,
                              backgroundColor: spark.color,
                            }}
                            initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                            animate={{
                              x: spark.x,
                              y: spark.y,
                              scale: [0, 1.2, 0],
                              opacity: [0, 1, 0],
                            }}
                            transition={{ duration: 0.85, delay: spark.delay, ease: 'easeOut' }}
                          />
                        ))}
                      </>
                    )}

                    <motion.div
                      initial={prefersReducedMotion ? false : { scale: 0, rotate: -25 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 20, delay: 0.05 }}
                      className="w-16 h-16 rounded-full bg-ink text-paper flex items-center justify-center shadow-lg"
                    >
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <motion.path
                          d="M5 13l4 4L19 7"
                          initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.42, delay: 0.2, ease: EASE }}
                        />
                      </svg>
                    </motion.div>
                  </div>

                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.25, rotate: -8 }}
                    animate={{ opacity: 1, scale: 1, rotate: -2 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 22, delay: 0.25 }}
                  >
                    <span className="ink-stamp">SAVED TO SHEET</span>
                  </motion.div>

                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.32, ease: EASE }}
                    className="space-y-1.5"
                  >
                    <h2 className="text-2xl sm:text-3xl font-bold text-ink">
                      Thanks, {submittedName}.
                    </h2>
                    <p className="text-sm text-pencil max-w-xs mx-auto leading-relaxed">
                      Your message has been received. I&apos;ll reply soon at{' '}
                      <span className="text-ink font-medium">{formData.email.trim()}</span>.
                    </p>
                  </motion.div>

                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.42, ease: EASE }}
                    className="pt-2"
                  >
                    <button
                      type="button"
                      onClick={handleReset}
                      className="btn-solid text-xs py-2.5 px-6"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Send another</span>
                    </button>
                  </motion.div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: EASE }}
                  className="space-y-7"
                >
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 bg-[#FFF1F0] border border-[#FFA39E] rounded-[10px] text-xs font-mono text-[#CF1322] space-y-1.5"
                    >
                      <p>{error}</p>
                      {showMailFallback && (
                        <a
                          href={buildMailtoHref()}
                          className="inline-block underline font-semibold text-ink hover:text-vermillion"
                        >
                          Send via email app instead →
                        </a>
                      )}
                    </motion.div>
                  )}

                  {/* Full Name */}
                  <div>
                    <label htmlFor="name" className="mono-label block text-ink font-bold mb-1">
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full bg-transparent border-0 border-b-[1.5px] border-ink/25 focus:border-vermillion py-2.5 text-[15px] text-ink placeholder:text-pencil/60 focus:outline-none transition-colors rounded-none"
                    />
                  </div>

                  {/* E-mail */}
                  <div>
                    <label htmlFor="email" className="mono-label block text-ink font-bold mb-1">
                      E-mail
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full bg-transparent border-0 border-b-[1.5px] border-ink/25 focus:border-vermillion py-2.5 text-[15px] text-ink placeholder:text-pencil/60 focus:outline-none transition-colors rounded-none"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="mono-label block text-ink font-bold mb-1">
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me briefly about your project or role..."
                      className="w-full bg-transparent border-0 border-b-[1.5px] border-ink/25 focus:border-vermillion py-2.5 text-[15px] text-ink placeholder:text-pencil/60 focus:outline-none transition-colors resize-none rounded-none"
                    />
                  </div>

                  {/* Pill Submit Button */}
                  <div className="pt-2">
                    <motion.button
                      type="submit"
                      disabled={isLoading}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                      className="btn-solid relative overflow-hidden min-w-[190px] h-12 px-8 text-[15px] font-semibold disabled:opacity-90 cursor-pointer group"
                    >
                      {isLoading && !prefersReducedMotion && (
                        <motion.span
                          aria-hidden="true"
                          className="absolute inset-0 bg-vermillion/90"
                          initial={{ x: '-100%' }}
                          animate={{ x: '0%' }}
                          transition={{ duration: 0.62, ease: EASE }}
                        />
                      )}

                      <span className="relative z-10 inline-flex items-center gap-2.5">
                        <span>{isLoading ? 'Sending...' : 'Contact Us'}</span>
                        <motion.span
                          animate={
                            isLoading && !prefersReducedMotion
                              ? { x: [0, 14, -4, 0], y: [0, -10, 2, 0], opacity: [1, 0, 0, 1] }
                              : { x: 0, y: 0, opacity: 1 }
                          }
                          transition={{ duration: 0.65, ease: 'easeInOut' }}
                          className="inline-flex"
                        >
                          <Send className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </motion.span>
                      </span>
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Right Side: Theme-Matched Headings & Links */}
          <div className="md:col-span-5 md:border-l md:border-rule md:pl-12 flex flex-col justify-between h-full space-y-10">
            <div className="space-y-8">
              {/* Contact Heading & Links */}
              <div className="space-y-2">
                <span className="mono-label text-vermillion font-bold block">// DIRECT</span>
                <h2 className="text-[22px] font-semibold text-ink">Contact</h2>
                <a
                  href={`mailto:${contactDetails.email}`}
                  className="block font-mono text-sm text-ink hover:text-vermillion transition-colors break-all"
                >
                  {contactDetails.email}
                </a>
                <a
                  href={`tel:${contactDetails.phone}`}
                  className="block font-mono text-sm text-pencil hover:text-vermillion transition-colors"
                >
                  {contactDetails.phone}
                </a>
              </div>

              {/* Based in Heading */}
              <div className="space-y-2">
                <h2 className="text-[22px] font-semibold text-ink">Based in</h2>
                <p className="text-sm text-pencil leading-relaxed">
                  Rajkot, Gujarat,
                  <br />
                  India
                </p>
              </div>
            </div>

            {/* Minimal Social & Direct Pill Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={contactDetails.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="w-10 h-10 rounded-full bg-paper border border-rule flex items-center justify-center text-ink hover:border-ink hover:text-vermillion transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={contactDetails.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="w-10 h-10 rounded-full bg-paper border border-rule flex items-center justify-center text-ink hover:border-ink hover:text-vermillion transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${contactDetails.email}`}
                aria-label="Email"
                title="Email"
                className="w-10 h-10 rounded-full bg-paper border border-rule flex items-center justify-center text-ink hover:border-ink hover:text-vermillion transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>

              <a
                href={`tel:${contactDetails.phone}`}
                aria-label="Phone"
                title="Phone"
                className="w-10 h-10 rounded-full bg-paper border border-rule flex items-center justify-center text-ink hover:border-ink hover:text-vermillion transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
