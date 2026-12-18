import React, { useState } from 'react';
import { contactDetails } from '../data/projectsData';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactDetails.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please fill in your name, email, and project description.');
      return;
    }

    if (!formData.email.includes('@') || !formData.email.includes('.')) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setSubmitted(true);

      const subject = encodeURIComponent(
        `Project Inquiry from ${formData.name}`
      );
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nProject Scope:\n${formData.message}\n\n---\nSent via Rachit's Portfolio Contact Form`
      );

      // Open mail client with pre-filled content
      window.location.href = `mailto:${contactDetails.email}?subject=${subject}&body=${body}`;
    }, 700);
  };

  return (
    <div className="pt-8 sm:pt-14 space-y-16 max-w-site mx-auto pb-16">
      {/* Header Section */}
      <div className="max-w-2xl space-y-3">
        <span className="mono-label text-vermillion font-bold uppercase tracking-wider block">
          // INQUIRIES & COLLABORATION
        </span>
        <h1 className="text-[36px] sm:text-[50px] font-semibold leading-tight text-ink">
          Have an idea? Let's build something meaningful.
        </h1>
        <p className="text-[18px] text-pencil leading-relaxed">
          Whether you need a custom web platform, a cross-platform mobile application, or a full-time software developer, my inbox is always open.
        </p>
      </div>

      {/* =========================================================================
          MAIN CONTACT SPLIT LAYOUT (Left: Coordinates, Right: Interactive Form)
      ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-rule pt-12">
        {/* LEFT COLUMN (5 cols): Coordinates, Email Copy & Status */}
        <div className="lg:col-span-5 space-y-8">
          {/* Availability Status Card */}
          <div className="p-6 bg-paper-deep border border-rule rounded-[16px] space-y-3 shadow-xs">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-vermillion animate-pulse" />
              <span className="font-mono text-xs uppercase font-bold text-ink">
                CURRENT AVAILABILITY
              </span>
            </div>
            <p className="text-sm text-ink leading-relaxed font-medium">
              Actively available for Software Developer roles, client contracts, and engineering projects.
            </p>
            <p className="font-mono text-[11px] text-pencil">
              Typical response time: <strong className="text-ink font-semibold">Under 24 hours</strong>
            </p>
          </div>

          {/* Primary Email with One-Click Copy */}
          <div className="space-y-2">
            <span className="mono-label text-pencil text-xs uppercase block">
              Direct Email (Primary)
            </span>
            <div className="flex items-center justify-between p-3.5 bg-paper-deep border border-rule rounded-[12px] group hover:border-ink transition-colors">
              <a
                href={`mailto:${contactDetails.email}`}
                className="text-base sm:text-lg font-mono font-medium text-ink hover:text-vermillion transition-colors truncate"
              >
                {contactDetails.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="ml-3 px-3 py-1 rounded-full text-xs font-mono font-bold border border-rule bg-paper hover:border-ink text-ink transition-colors cursor-pointer shrink-0"
                title="Copy email to clipboard"
              >
                {copiedEmail ? 'Copied ✓' : 'Copy'}
              </button>
            </div>
          </div>

          {/* Secondary Contact Coordinates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-paper-deep border border-rule rounded-[12px] space-y-1">
              <span className="mono-label text-pencil text-[11px] uppercase block">
                Direct Phone / WhatsApp
              </span>
              <a
                href={`tel:${contactDetails.phone}`}
                className="font-mono text-sm font-semibold text-ink hover:text-vermillion transition-colors block"
              >
                {contactDetails.phone}
              </a>
            </div>

            <div className="p-4 bg-paper-deep border border-rule rounded-[12px] space-y-1">
              <span className="mono-label text-pencil text-[11px] uppercase block">
                Base Location
              </span>
              <p className="font-mono text-sm font-semibold text-ink">
                Rajkot, Gujarat · India
              </p>
            </div>
          </div>

          {/* Social Profiles */}
          <div className="space-y-2">
            <span className="mono-label text-pencil text-xs uppercase block">
              Profiles & Code
            </span>
            <div className="flex flex-col gap-2 font-mono text-xs">
              <a
                href={contactDetails.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 bg-paper-deep border border-rule rounded-[12px] hover:border-ink hover:bg-linen-soft transition-all text-ink font-semibold"
              >
                <span>GitHub · Rachit-Dudhaiya</span>
                <span className="arrow-diag">↗</span>
              </a>

              <a
                href={contactDetails.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 bg-paper-deep border border-rule rounded-[12px] hover:border-ink hover:bg-linen-soft transition-all text-ink font-semibold"
              >
                <span>LinkedIn · Rachit Dudhaiya</span>
                <span className="arrow-diag">↗</span>
              </a>

              <a
                href="/assets/Rachit_Dudhaiya_Resume.pdf"
                download="Rachit_Dudhaiya_Resume.pdf"
                className="flex items-center justify-between p-3.5 bg-paper-deep border border-rule rounded-[12px] hover:border-ink hover:bg-linen-soft transition-all text-ink font-semibold"
              >
                <span>Download Resume (PDF)</span>
                <span>↓</span>
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (7 cols): Professional Project Inquiry Form */}
        <div className="lg:col-span-7">
          <div className="p-6 sm:p-10 bg-paper-deep border border-rule rounded-[20px] shadow-page space-y-6">
            <div>
              <span className="mono-label text-vermillion font-bold block mb-1">
                // PROJECT INQUIRY FORM
              </span>
              <h2 className="text-2xl font-semibold text-ink">
                Send a Direct Message
              </h2>
              <p className="text-pencil text-xs font-mono mt-1">
                Fill out the project scope below. It will dispatch directly to Rachit's verified inbox.
              </p>
            </div>

            {submitted ? (
              /* Success confirmation state */
              <div className="p-8 bg-paper-deep border-2 border-vermillion text-center space-y-4 animate-fadeIn">
                <span className="ink-stamp">MESSAGE READY TO DISPATCH</span>
                <h3 className="text-2xl font-bold text-ink">
                  Thank You, {formData.name}!
                </h3>
                <p className="text-sm text-pencil max-w-md mx-auto leading-relaxed">
                  Your message has been prepared. Your email client will open with all details populated for <strong>{contactDetails.email}</strong>.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-solid text-xs py-2 px-4"
                  >
                    Send Another Note ←
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="p-3 bg-[#FFF1F0] border border-[#FFA39E] text-xs font-mono text-[#CF1322]">
                    {error}
                  </div>
                )}

                {/* Field 1: Full Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="mono-label block text-ink font-bold">
                    Your Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="form-input"
                  />
                </div>

                {/* Field 2: Email Address */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="mono-label block text-ink font-bold">
                    Your Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter your email"
                    className="form-input"
                  />
                </div>

                {/* Field 3: Project Description */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="mono-label block text-ink font-bold">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your project, goals, key requirements, or the role you are looking to fill..."
                    className="form-input resize-y"
                  />
                </div>

                {/* Submit Button with Loading State */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="btn-solid w-full text-sm font-semibold tracking-wide disabled:opacity-50 cursor-pointer"
                  >
                    {isLoading ? 'Preparing Dispatch...' : 'Dispatch Message →'}
                  </button>
                  <p className="font-mono text-[11px] text-pencil text-center mt-2">
                    No spam. Messages land directly in Rachit's verified inbox.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
