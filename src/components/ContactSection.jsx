import React, { useState } from 'react';
import { Check, Copy, Mail, Phone, Send, User } from 'lucide-react';
import { PROFILE } from '../data/portfolioData.js';
import { SocialIcon } from './TechIcons.jsx';
import { useReveal } from '../hooks/useReveal.js';

export default function ContactSection({ t, onNotify }) {
  const [ref, visible] = useReveal(0.1);
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState('');

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(''), 1800);
      if (onNotify) onNotify(`${label} ${t.contact.copied}`);
    } catch {
      if (onNotify) onNotify(`${label}: ${value}`);
    }
  };

  const handleSocialClick = () => {
    if (onNotify) onNotify(t.contact.socialPlaceholder);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = t.contact.errName;
    if (!form.email.trim()) {
      next.email = t.contact.errEmailReq;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = t.contact.errEmailInvalid;
    }
    if (!form.subject.trim()) next.subject = t.contact.errSubject;
    if (!form.message.trim() || form.message.trim().length < 8) {
      next.message = t.contact.errMessage;
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setSubmitted(true);
    if (onNotify) onNotify(t.contact.sentNotice);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="cv-section relative overflow-hidden border-t border-slate-200 bg-[#f4f7fb] py-24 dark:border-white/5 dark:bg-[#060913] lg:py-32 transition-colors duration-200"
    >
      <div
        aria-hidden="true"
        className="glow-purple pointer-events-none absolute right-6 bottom-6 h-[380px] w-[380px] rounded-full opacity-50"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div
          className={`grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 reveal-base ${
            visible ? 'reveal-visible' : ''
          }`}
        >
          {/* Direct Contact Details */}
          <div className="lg:col-span-5">
            <p className="font-code text-xs font-semibold tracking-[0.14em] text-blue-700 dark:text-blue-400">
              {t.contact.kicker}
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              {t.contact.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {t.contact.subtitle}
            </p>

            <div className="mt-10 space-y-4">
              <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-[#0b1120]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-600/15 dark:text-blue-400">
                  <User className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t.contact.nameLabel}
                  </p>
                  <p
                    dir="ltr"
                    className="font-brand brand-gradient-text inline-block pr-1 text-xl font-extrabold italic tracking-[0.04em]"
                  >
                    NABIL ATIF
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-blue-400/50 dark:border-white/10 dark:bg-[#0b1120]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-600/15 dark:text-blue-400">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t.contact.phoneLabel}
                  </p>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    dir="ltr"
                    className="inline-block font-code text-base font-medium tabular-nums text-slate-900 transition-colors hover:text-blue-700 dark:text-white dark:hover:text-blue-300"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(t.contact.phoneLabel, PROFILE.phone)}
                  aria-label="Copy phone number"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  {copiedField === t.contact.phoneLabel ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-violet-400/50 dark:border-white/10 dark:bg-[#0b1120]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-700 dark:bg-violet-600/15 dark:text-violet-300">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t.contact.emailLabel}
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    dir="ltr"
                    className="block truncate text-sm font-medium text-slate-900 transition-colors hover:text-violet-700 dark:text-white dark:hover:text-violet-300 sm:text-base"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(t.contact.emailLabel, PROFILE.email)}
                  aria-label="Copy email address"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  {copiedField === t.contact.emailLabel ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="mt-8">
              <p className="mb-3 text-xs font-semibold tracking-[0.08em] text-slate-500 dark:text-slate-400">
                {t.contact.socialLabel}
              </p>
              <div className="flex items-center gap-3">
                {PROFILE.socials.map((social) =>
                  social.href ? (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-all duration-200 ease-out hover:scale-105 active:scale-95 hover:border-blue-500 hover:text-blue-700 dark:border-white/10 dark:bg-[#0b1120] dark:text-slate-300 dark:hover:border-blue-400/50 dark:hover:text-white"
                    >
                      <SocialIcon id={social.id} className="h-5 w-5" />
                    </a>
                  ) : (
                    <button
                      key={social.id}
                      type="button"
                      onClick={handleSocialClick}
                      aria-label={social.label}
                      className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-all duration-200 ease-out hover:scale-105 active:scale-95 hover:border-blue-500 hover:text-blue-700 dark:border-white/10 dark:bg-[#0b1120] dark:text-slate-300 dark:hover:border-blue-400/50 dark:hover:text-white"
                    >
                      <SocialIcon id={social.id} className="h-5 w-5" />
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#0b1120]/90 sm:p-9">
              {submitted ? (
                <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-700 dark:bg-blue-600/20 dark:text-blue-400">
                    <Check className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {t.contact.readyTitle}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {t.contact.readyDesc(form.name, PROFILE.email)}
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-blue-400/45 bg-[#0f2b66] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 ease-out hover:scale-105 active:scale-95 hover:bg-white hover:text-[#0f2b66] hover:border-slate-300 dark:hover:border-white"
                    >
                      <Mail className="h-4 w-4" />
                      <span>{t.contact.openEmailApp}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ name: '', email: '', subject: '', message: '' });
                      }}
                      className="inline-flex min-h-[46px] items-center rounded-xl border border-slate-300 bg-slate-100 px-6 py-3 text-sm font-semibold text-slate-900 transition-all duration-200 ease-out hover:scale-105 active:scale-95 hover:bg-slate-200 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                    >
                      {t.contact.sendAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        {t.contact.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder={t.contact.namePlaceholder}
                        className="h-12 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-blue-600 focus:outline-none dark:border-white/10 dark:bg-[#060a14] dark:text-white dark:placeholder-slate-500 dark:focus:border-blue-500"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        {t.contact.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder={t.contact.emailPlaceholder}
                        className="h-12 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-blue-600 focus:outline-none dark:border-white/10 dark:bg-[#060a14] dark:text-white dark:placeholder-slate-500 dark:focus:border-blue-500"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {t.contact.subjectLabel}
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder={t.contact.subjectPlaceholder}
                      className="h-12 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-blue-600 focus:outline-none dark:border-white/10 dark:bg-[#060a14] dark:text-white dark:placeholder-slate-500 dark:focus:border-blue-500"
                    />
                    {errors.subject && (
                      <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {t.contact.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder={t.contact.messagePlaceholder}
                      className="w-full resize-none rounded-xl border border-slate-300 bg-slate-50 p-4 text-sm leading-relaxed text-slate-900 placeholder-slate-400 transition-colors focus:border-blue-600 focus:outline-none dark:border-white/10 dark:bg-[#060a14] dark:text-white dark:placeholder-slate-500 dark:focus:border-blue-500"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl border border-blue-400/45 bg-[#0f2b66] px-8 py-3.5 text-sm font-semibold tracking-[0.04em] text-white transition-all duration-200 ease-out hover:scale-105 active:scale-95 hover:bg-white hover:text-[#0f2b66] hover:border-slate-300 dark:hover:border-white sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                  >
                    <Send className="h-4 w-4" />
                    <span>{t.contact.sendBtn}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
