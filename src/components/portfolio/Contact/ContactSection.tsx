import React, { useState } from 'react';
import Icon from '../../material/Icon';
import Dialog from '../../material/Dialog';
import BottomSheet from '../../material/BottomSheet';
import TextField from '../../material/TextField';
import Snackbar from '../../material/Snackbar';
import contactContent from '../../../data/content/contact.json';

export const ContactSection: React.FC = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [formErrors, setFormErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactContent.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const validate = () => {
    const errors: typeof formErrors = {};
    if (!formData.name.trim()) {
      errors.name = 'Please provide your name';
    }
    if (!formData.email.trim()) {
      errors.email = 'Please provide your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) {
      errors.message = 'Please enter a message';
    } else if (formData.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsFormOpen(false);
      setFormData({ name: '', email: '', message: '' });
      setFormErrors({});
      setSnackbarOpen(true);
    }, 700);
  };

  const formContent = (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 pt-2">
      <TextField
        label="Your Name"
        name="name"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        error={formErrors.name}
        leadingIcon="person"
        required
      />
      <TextField
        label="Email Address"
        name="email"
        type="email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        error={formErrors.email}
        leadingIcon="mail"
        required
      />
      <TextField
        label="Your Message"
        name="message"
        multiline
        rows={4}
        value={formData.message}
        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        error={formErrors.message}
        helperText={contactContent.modalSubtitle || 'Inquiries regarding engineering roles, research collaboration, or architectures.'}
        required
      />

      <div className="flex items-center justify-end gap-3 pt-3">
        <button
          type="button"
          onClick={() => setIsFormOpen(false)}
          disabled={isSubmitting}
          className="px-5 py-2.5 rounded-full text-xs font-semibold text-[#55525e] hover:bg-[#ece7f2] transition-colors cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-6 py-2.5 rounded-full bg-[#14151b] hover:bg-[#252733] text-white text-xs font-bold transition-all shadow-xs disabled:opacity-50 cursor-pointer flex items-center gap-2"
        >
          {isSubmitting ? 'Sending...' : (contactContent.submitButtonText || 'Send Message')}
          <Icon name="send" size={14} />
        </button>
      </div>
    </form>
  );

  return (
    <section
      id="contact"
      className="relative w-full py-20 sm:py-24 md:py-28 px-4 sm:px-6 lg:px-12 bg-white text-[#121319] overflow-hidden font-google-sans select-none"
      aria-label="Contact and Collaboration Section"
    >
      {/* Background Ambient Glow Blobs (Same signature style as Home Page) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#c6fa14]/10 blur-3xl" />
        <div className="absolute top-1/2 -right-32 w-[480px] h-[480px] rounded-full bg-[#38bdf8]/10 blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 rounded-full bg-[#a855f7]/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div>
            <h2 className="text-4xl sm:text-5xl md:text-[56px] font-extrabold text-[#0e0f14] tracking-tight leading-[1.05]">
              {contactContent.heading}
            </h2>
            <p className="text-base sm:text-lg text-[#55525e] mt-3 leading-relaxed max-w-2xl font-normal">
              {contactContent.subheading}
            </p>
          </div>

          {/* Quick Direct Message Trigger Button */}
          <button
            type="button"
            onClick={() => setIsFormOpen(true)}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#14151b] hover:bg-[#252733] text-white text-sm font-bold tracking-wide transition-all shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 cursor-pointer shrink-0 self-start md:self-auto"
          >
            <Icon name="chat" size={18} />
            <span>{contactContent.directMessageButtonText || 'Send Direct Message'}</span>
          </button>
        </div>

        {/* 2 Bento Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {/* Card 1: Direct Email & Base */}
          <div className="flex flex-col justify-between bg-[#ece7f0] hover:bg-[#e2dce8] rounded-[28px] sm:rounded-[32px] p-6 sm:p-7 border-0 shadow-none hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#edf2fe] text-[#2554fc] flex items-center justify-center mb-5 shadow-xs">
                <Icon name="mail" size={24} />
              </div>
              <span className="text-xs font-bold text-[#716e7a] uppercase tracking-wider block mb-1">
                {contactContent.card1Eyebrow || 'DIRECT INBOX'}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#141416] mb-2">
                {contactContent.email}
              </h3>
              <p className="text-xs sm:text-sm text-[#55525e] leading-relaxed mb-6">
                {contactContent.emailDescription}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-[#ded8e7]">
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${contactContent.email}`}
                  className="flex-1 py-3 px-4 rounded-full bg-[#14151b] hover:bg-[#252733] text-white text-xs font-bold text-center no-underline transition-colors shadow-xs"
                >
                  {contactContent.composeEmailButtonText || 'Compose Email'}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="py-3 px-5 rounded-full bg-[#dfd8e7] hover:bg-[#d3c9de] text-[#3c3944] text-xs font-semibold transition-colors cursor-pointer"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? 'Copied! ✓' : (contactContent.copyEmailButtonText || 'Copy')}
                </button>
              </div>

              {contactContent.location && (
                <div className="flex items-center gap-2 text-xs text-[#55525e] font-medium pt-1">
                  <Icon name="place" size={16} className="text-[#059669] shrink-0" />
                  <span>{contactContent.locationDescription || contactContent.location}</span>
                </div>
              )}
            </div>
          </div>

          {/* Card 2: Professional Profiles & Research Links */}
          <div className="flex flex-col justify-between bg-[#ece7f0] hover:bg-[#e2dce8] rounded-[28px] sm:rounded-[32px] p-6 sm:p-7 border-0 shadow-none hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#f4e8fb] text-[#9333ea] flex items-center justify-center mb-5 shadow-xs">
                <Icon name="terminal" size={24} />
              </div>
              <span className="text-xs font-bold text-[#716e7a] uppercase tracking-wider block mb-1">
                {contactContent.card2Eyebrow || 'ONLINE PROFILES'}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#141416] mb-2">
                {contactContent.card2Title || 'Code & Research'}
              </h3>
              <p className="text-xs sm:text-sm text-[#55525e] leading-relaxed mb-6">
                {contactContent.card2Description || 'Explore repositories, Kaggle benchmarks, Hugging Face models, and ORCID publications.'}
              </p>
            </div>

            <div className="flex flex-col gap-2.5 pt-4 border-t border-[#ded8e7]">
              {/* GitHub */}
              <a
                href={contactContent.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-2xl bg-[#dfd8e7] hover:bg-[#d3c9de] text-[#1c1b22] text-xs font-bold no-underline transition-colors group"
              >
                <div className="flex items-center gap-2.5">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
                    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                  </svg>
                  <span>{contactContent.githubHandle}</span>
                </div>
                <Icon name="open_in_new" size={14} className="opacity-60 group-hover:opacity-100 transition-opacity" />
              </a>

              {/* LinkedIn */}
              <a
                href={contactContent.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-2xl bg-[#dfd8e7] hover:bg-[#d3c9de] text-[#1c1b22] text-xs font-bold no-underline transition-colors group"
              >
                <div className="flex items-center gap-2.5">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#0077b5] shrink-0" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.78v8.37H6.46v-8.37M7.85 6.25a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z" />
                  </svg>
                  <span>{contactContent.linkedinHandle}</span>
                </div>
                <Icon name="open_in_new" size={14} className="opacity-60 group-hover:opacity-100 transition-opacity" />
              </a>

              {/* ORCID with authentic official green iD logo */}
              {contactContent.orcidUrl && (
                <a
                  href={contactContent.orcidUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-2xl bg-[#dfd8e7] hover:bg-[#d3c9de] text-[#1c1b22] text-xs font-bold no-underline transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    {/* Official ORCID iD Logo */}
                    <svg viewBox="0 0 256 256" className="w-4 h-4 shrink-0" xmlns="http://www.w3.org/2000/svg" aria-label="ORCID iD">
                      <path fill="#A6CE39" d="M256 128c0 70.7-57.3 128-128 128S0 198.7 0 128 57.3 0 128 0s128 57.3 128 128z"/>
                      <path fill="#FFF" d="M86.3 186.2H70.9V79.1h15.4v107.1zM78.6 62.7c-5.4 0-9.7-4.4-9.7-9.7s4.4-9.7 9.7-9.7 9.7 4.4 9.7 9.7-4.4 9.7-9.7 9.7zM108.9 79.1h41.6c39.6 0 57 28.3 57 53.6 0 27.5-21.5 53.6-56.8 53.6h-41.8V79.1zm15.4 93.3h24.5c34.9 0 42.9-26.5 42.9-39.7 0-21.5-13.7-39.7-43.7-39.7h-23.7v79.4z"/>
                    </svg>
                    <span>{contactContent.orcidHandle || 'ORCID: 0009-0006-4163-5653'}</span>
                  </div>
                  <Icon name="open_in_new" size={14} className="opacity-60 group-hover:opacity-100 transition-opacity" />
                </a>
              )}

              {/* Kaggle Profile */}
              {contactContent.kaggleUrl && (
                <a
                  href={contactContent.kaggleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-2xl bg-[#dfd8e7] hover:bg-[#d3c9de] text-[#1c1b22] text-xs font-bold no-underline transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    {/* Official Kaggle 'k' logo in cyan */}
                    <svg viewBox="0 0 32 32" className="w-4 h-4 shrink-0 fill-[#20BEFF]" xmlns="http://www.w3.org/2000/svg" aria-label="Kaggle">
                      <path d="M18.8 16.5L25.3 7H20.6L15.4 14.6V7H11.5v18h3.9v-7.1l5.5 7.1h4.9L18.8 16.5z" />
                    </svg>
                    <span>{contactContent.kaggleHandle || 'Kaggle Dataset'}</span>
                  </div>
                  <Icon name="open_in_new" size={14} className="opacity-60 group-hover:opacity-100 transition-opacity" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Message Modal Dialog (Desktop) */}
      <div className="hidden sm:block">
        <Dialog
          isOpen={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          title={contactContent.modalTitle || 'Send a Message to Divyesh'}
          icon="mail"
        >
          {formContent}
        </Dialog>
      </div>

      {/* Message Modal Bottom Sheet (Mobile) */}
      <div className="sm:hidden">
        <BottomSheet
          isOpen={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          title={contactContent.modalTitle || 'Send a Message'}
        >
          {formContent}
        </BottomSheet>
      </div>

      {/* Submission Success Toast */}
      <Snackbar
        isOpen={snackbarOpen}
        onClose={() => setSnackbarOpen(false)}
        message={contactContent.successToastMessage || 'Thank you! Your message has been sent successfully.'}
      />
    </section>
  );
};

export default ContactSection;
