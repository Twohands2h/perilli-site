'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { useRouter } from 'next/navigation';
import { Mail, Phone, MapPin, Calendar, MessageCircle, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';

export default function ContattiPage() {
  const t = useTranslations('contact');
  const locale = useLocale();
  const router = useRouter();
  const isIt = locale === 'it';

  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', projectType: '', message: '' });
  const [hp, setHp] = useState('');

  const projectTypes = isIt
    ? ['Spot / Pubblicità', 'Film / Cortometraggio', 'Contenuti social / Digital', 'Animazione 3D / Prodotto', 'AI Video', 'Altro']
    : ['Commercial / Advertising', 'Film / Short film', 'Social / Digital content', '3D Animation / Product', 'AI Video', 'Other'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, _hp: hp }),
      });

      if (res.ok) {
        // Redirect to thank-you page for GA4 conversion tracking
        router.push(isIt ? '/grazie' : '/en/thank-you');
        return;
      } else {
        // Fallback: open mailto then redirect
        const subject = encodeURIComponent(isIt
          ? `Nuovo contatto da ${formData.name}`
          : `New enquiry from ${formData.name}`);
        const body = encodeURIComponent(isIt
          ? `Nome: ${formData.name}\nEmail: ${formData.email}\nProgetto: ${formData.projectType || 'Non specificato'}\n\n${formData.message}`
          : `Name: ${formData.name}\nEmail: ${formData.email}\nProject: ${formData.projectType || 'Not specified'}\n\n${formData.message}`);
        window.open(`mailto:info@pieroperilli.com?subject=${subject}&body=${body}`, '_self');
        router.push(isIt ? '/grazie' : '/en/thank-you');
        return;
      }
    } catch {
      // Fallback: open mailto then redirect
      const subject = encodeURIComponent(isIt
        ? `Nuovo contatto da ${formData.name}`
        : `New enquiry from ${formData.name}`);
      const body = encodeURIComponent(isIt
        ? `Nome: ${formData.name}\nEmail: ${formData.email}\nProgetto: ${formData.projectType || 'Non specificato'}\n\n${formData.message}`
        : `Name: ${formData.name}\nEmail: ${formData.email}\nProject: ${formData.projectType || 'Not specified'}\n\n${formData.message}`);
      window.open(`mailto:info@pieroperilli.com?subject=${subject}&body=${body}`, '_self');
      router.push(isIt ? '/grazie' : '/en/thank-you');
      return;
    }
  };

  return (
    <section className="pt-8 pb-10 md:pt-12 md:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Left — Form */}
          <div>
            <p className="section-title">{t('title')}</p>
            <h1
              className="font-bold text-text-primary mb-2"
              style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', lineHeight: '1.1' }}
            >
              {isIt ? 'Contatti — VFX e Post Produzione a Roma' : 'Contact — VFX & Post Production in Rome'}
            </h1>
            <p className="text-text-secondary text-sm md:text-base mb-3">
              {t('subtitle')}
            </p>

            {status === 'sent' ? (
              <div className="mt-8 p-6 bg-surface rounded border border-accent/30 text-center">
                <CheckCircle size={32} className="text-accent mx-auto mb-3" />
                <p className="text-text-primary font-medium mb-1">
                  {isIt ? 'Messaggio inviato!' : 'Message sent!'}
                </p>
                <p className="text-text-secondary text-sm">
                  {isIt ? 'Rispondo personalmente entro 24 ore.' : 'I\'ll reply personally within 24 hours.'}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 md:mt-8 space-y-4 md:space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
                    {t('nameLabel')}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-surface border border-border rounded px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
                    {t('emailLabel')}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    autoComplete="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-surface border border-border rounded px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="contact-project-type" className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
                    {isIt ? 'Tipo di progetto' : 'Project type'}
                  </label>
                  <select
                    id="contact-project-type"
                    name="projectType"
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full bg-surface border border-border rounded px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-accent transition-colors appearance-none"
                    style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M3 5l3 3 3-3' stroke='%23999' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 16px center' }}
                  >
                    <option value="" className="bg-surface">{isIt ? 'Seleziona...' : 'Select...'}</option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type} className="bg-surface">{type}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
                    {t('messageLabel')}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={t('messagePlaceholder')}
                    className="w-full bg-surface border border-border rounded px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors resize-none"
                  />
                </div>

                {/* Honeypot — hidden from humans, bots fill it */}
                <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, overflow: 'hidden' }}>
                  <label htmlFor="website">Website</label>
                  <input
                    type="text"
                    id="website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={hp}
                    onChange={(e) => setHp(e.target.value)}
                  />
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 text-sm text-error">
                    <AlertCircle size={14} />
                    {isIt ? 'Errore nell\'invio. Riprova o scrivi a info@pieroperilli.com' : 'Something went wrong. Try again or email info@pieroperilli.com'}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'sending'
                    ? (isIt ? 'Invio in corso...' : 'Sending...')
                    : t('send')
                  }
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>

          {/* Right — Contact options */}
          <div className="space-y-6 md:space-y-8 lg:pt-16">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-text-secondary mb-4">
                {t('orCall')}
              </h2>
              <div className="space-y-3 md:space-y-4">
                <a
                  href="https://calendly.com/pieroperilli-info/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 bg-surface rounded border border-border transition-all duration-300 hover:border-accent/30"
                >
                  <Calendar size={18} className="text-accent shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-text-primary">
                      {isIt ? 'Prenota una call' : 'Book a call'}
                    </p>
                    <p className="text-xs text-text-muted">
                      {isIt ? '30 minuti, gratuita' : '30-minute call, free'}
                    </p>
                  </div>
                </a>
                <a
                  href="https://wa.me/393920187759"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 bg-surface rounded border border-border transition-all duration-300 hover:border-accent/30"
                >
                  <MessageCircle size={18} className="text-accent shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-text-primary">WhatsApp</p>
                    <p className="text-xs text-text-muted">
                      {isIt ? 'Risposta rapida' : 'Quick reply'}
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="divider" />

            <div className="space-y-3">
              <a
                href="mailto:info@pieroperilli.com"
                className="flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-colors"
              >
                <Mail size={14} className="shrink-0" /> info@pieroperilli.com
              </a>
              <a
                href="tel:+393920187759"
                className="flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-colors"
              >
                <Phone size={14} className="shrink-0" /> +39 392 018 7759
              </a>
              <span className="flex items-center gap-2 text-sm text-text-muted">
                <MapPin size={14} className="shrink-0" />{' '}
                {isIt ? 'Via di Boccea 315a · 00167 Roma, Italia' : 'Via di Boccea 315a · 00167 Rome, Italy'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}