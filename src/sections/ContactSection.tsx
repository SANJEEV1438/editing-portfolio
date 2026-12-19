import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { CONTACT_PROJECT_TYPES, SITE_CONFIG } from '../data/portfolio';

interface FormState {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
}

export function ContactSection() {
  const prefersReduced = useReducedMotion();
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    projectType: CONTACT_PROJECT_TYPES[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 5000);
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.projectType.trim()) {
      nextErrors.projectType = 'Please select a project type.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share your project description (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus('submitting');

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${SITE_CONFIG.contact.email}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            projectType: form.projectType,
            message: form.message.trim(),
            _subject: `${form.projectType} Inquiry from ${form.name.trim()}`,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setStatus('success');
      setForm({
        name: '',
        email: '',
        projectType: CONTACT_PROJECT_TYPES[0],
        message: '',
      });
      showToast('Message sent successfully! Sanjeev will get back to you soon.');
    } catch {
      setStatus('error');
      showToast(
        'Could not send via form service right now. You can reach out directly via WhatsApp or Email.'
      );
    }
  };

  return (
    <section id="contact" className="sec px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center md:text-left">
          <p className="eyebrow">Get In Touch</p>
          <h2 className="h2-ref mt-2">Let&apos;s Create Something Cinematic.</h2>
          <div className="bar-ref mx-auto mt-5 md:mx-0" />
          <p className="mt-4 text-sm text-zinc-400 sm:text-base">
            Have a project, creative idea or collaboration in mind? Let&apos;s bring it to life.
          </p>
        </div>

        {/* Contact Info Grid */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <a
            href={`mailto:${SITE_CONFIG.contact.email}`}
            className="glass hov group flex items-center gap-4 rounded-2xl p-5"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-red-500/30 bg-red-600/15 text-[#ff4d61] transition-colors group-hover:bg-red-600/25">
              <Mail size={20} />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400">
                Email {SITE_CONFIG.fullName}
              </p>
              <p className="mt-0.5 break-all text-[13px] font-bold text-white sm:text-base">
                {SITE_CONFIG.contact.email}
              </p>
            </div>
          </a>

          <a
            href={SITE_CONFIG.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass hov group flex items-center gap-4 rounded-2xl p-5 hover:border-[#25d366]/50"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#25d366]/35 bg-[#25d366]/15 text-[#25d366] transition-colors group-hover:bg-[#25d366]/25">
              <MessageCircle size={20} />
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400">
                WhatsApp
              </p>
              <p className="mt-0.5 text-sm font-bold text-white sm:text-base">
                {SITE_CONFIG.contact.phone}
              </p>
            </div>
          </a>

          <a
            href={SITE_CONFIG.contact.phoneHref}
            className="glass hov group flex items-center gap-4 rounded-2xl p-5 hover:border-[#25d366]/50"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#25d366]/35 bg-[#25d366]/15 text-[#25d366] transition-colors group-hover:bg-[#25d366]/25">
              <Phone size={20} />
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400">
                Call {SITE_CONFIG.displayName}
              </p>
              <p className="mt-0.5 text-sm font-bold text-white sm:text-base">
                {SITE_CONFIG.contact.phone}
              </p>
            </div>
          </a>

          <div className="glass flex items-center gap-4 rounded-2xl p-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/5 text-zinc-300">
              <MapPin size={20} />
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400">
                Location
              </p>
              <p className="mt-0.5 text-sm font-bold text-white sm:text-base">
                {SITE_CONFIG.location}
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form Card */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="red-halo"
        >
          <form
            onSubmit={handleSubmit}
            noValidate
            className="glass hov rounded-[1.75rem] p-6 sm:p-10"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="fName"
                  className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-zinc-400"
                >
                  Name
                </label>
                <input
                  id="fName"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Your Name"
                  className="glass-input w-full rounded-xl px-4 py-3.5 text-sm"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-[#ff4d61]">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="fEmail"
                  className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-zinc-400"
                >
                  Email
                </label>
                <input
                  id="fEmail"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="your.email@example.com"
                  className="glass-input w-full rounded-xl px-4 py-3.5 text-sm"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-[#ff4d61]">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="fProjectType"
                className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-zinc-400"
              >
                Project Type
              </label>
              <select
                id="fProjectType"
                name="projectType"
                value={form.projectType}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, projectType: e.target.value }));
                  if (errors.projectType)
                    setErrors((prev) => ({ ...prev, projectType: undefined }));
                }}
                className="glass-input w-full rounded-xl bg-[#0e0c12] px-4 py-3.5 text-sm text-white"
              >
                {CONTACT_PROJECT_TYPES.map((type) => (
                  <option key={type} value={type} className="bg-[#0e0c12] text-white">
                    {type}
                  </option>
                ))}
              </select>
              {errors.projectType && (
                <p className="mt-1.5 text-xs text-[#ff4d61]">{errors.projectType}</p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="fMsg"
                className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-zinc-400"
              >
                Project Description
              </label>
              <textarea
                id="fMsg"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, message: e.target.value }));
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Tell me about your footage, story vision, timeline, or editing goals..."
                className="glass-input w-full resize-y rounded-xl px-4 py-3.5 text-sm"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-[#ff4d61]">{errors.message}</p>
              )}
            </div>

            <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-xs text-zinc-400">
                Direct delivery to{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="text-zinc-200 underline decoration-red-500/50 underline-offset-4 hover:text-white"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </p>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="glass-red inline-flex h-[54px] min-w-[210px] items-center justify-center gap-2.5 rounded-full px-8 text-xs font-bold uppercase tracking-[0.14em] text-white disabled:opacity-60"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={15} />
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>

      {/* Fixed Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            role="status"
            className="glass fixed right-5 bottom-5 z-[130] flex max-w-sm items-center gap-3 rounded-2xl px-5 py-4 text-sm text-white shadow-2xl"
            style={{ background: 'rgba(16, 12, 18, 0.94)' }}
          >
            {status === 'success' ? (
              <CheckCircle2 size={18} className="shrink-0 text-[#25d366]" />
            ) : (
              <AlertCircle size={18} className="shrink-0 text-[#ff4d61]" />
            )}
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
