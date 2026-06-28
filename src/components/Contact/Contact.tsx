'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './Contact.module.css';

interface ContactProps {
  contact: {
    email: string;
    whatsapp: string;
    whatsappUrl: string;
    linkedin: string;
    linkedinHandle: string;
    github: string;
    location: string;
  };
}

const INFO_CARDS = [
  {
    icon: '📧',
    title: 'Email',
    getValue: (c: ContactProps['contact']) => c.email,
    getHref: (c: ContactProps['contact']) => `mailto:${c.email}`,
    action: 'Write Me',
  },
  {
    icon: '💬',
    title: 'WhatsApp',
    getValue: (c: ContactProps['contact']) => c.whatsapp,
    getHref: (c: ContactProps['contact']) => c.whatsappUrl,
    action: 'Message Me',
  },
  {
    icon: '💼',
    title: 'LinkedIn',
    getValue: (c: ContactProps['contact']) => c.linkedinHandle,
    getHref: (c: ContactProps['contact']) => c.linkedin,
    action: 'Connect',
  },
  {
    icon: '📍',
    title: 'Location',
    getValue: (c: ContactProps['contact']) => c.location,
    getHref: () => 'https://maps.google.com/?q=Pune+Maharashtra+India',
    action: 'View Map',
  },
];

type FormState = { name: string; email: string; subject: string; message: string };
type Status = 'idle' | 'loading' | 'success' | 'error';

// ─── EmailJS Config ──────────────────────────────────────────
// 1. Go to https://dashboard.emailjs.com/admin
// 2. Email Services → Gmail → click "Reconnect Account" → grant ALL permissions
// 3. Create an Email Template → copy "Template ID"
// 4. Account → API Keys → copy "Public Key"
// 5. Add to .env.local (see .env.local.example in project root)
const EMAILJS_SERVICE_ID  = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID  || '';
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '';
const EMAILJS_PUBLIC_KEY  = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY  || '';

const isEmailJSConfigured =
  EMAILJS_SERVICE_ID !== '' &&
  EMAILJS_TEMPLATE_ID !== '' &&
  EMAILJS_PUBLIC_KEY !== '';

export default function Contact({ contact }: ContactProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [errorDetail, setErrorDetail] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorDetail('');

    // ── Fallback: if EmailJS keys not set, open mail client ──
    if (!isEmailJSConfigured) {
      const subject = encodeURIComponent(form.subject || 'Portfolio Contact');
      const body = encodeURIComponent(
        `Hi Abhilash,\n\nName: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
      );
      window.open(`mailto:${contact.email}?subject=${subject}&body=${body}`, '_blank');
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
      return;
    }

    // ── EmailJS send ──────────────────────────────────────────
    try {
      const emailjs = await import('@emailjs/browser');

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:  form.name,
          from_email: form.email,
          subject:    form.subject,
          message:    form.message,
          to_name:    'Abhilash',
          reply_to:   form.email,
        },
        EMAILJS_PUBLIC_KEY
      );

      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);

    } catch (err: unknown) {
      console.error('EmailJS error:', err);

      // Surface a human-readable message for common errors
      let msg = 'Something went wrong. Please try emailing directly.';
      if (err && typeof err === 'object' && 'text' in err) {
        const text = (err as { text: string }).text || '';
        if (text.includes('insufficient authentication scopes')) {
          msg =
            '⚠ Gmail auth error (412). Open EmailJS → Email Services → Reconnect your Gmail account and grant all permissions.';
        } else if (text.includes('invalid') || text.includes('Invalid')) {
          msg = 'Invalid credentials. Check EMAILJS_SERVICE_ID, TEMPLATE_ID, and PUBLIC_KEY in .env.local.';
        } else {
          msg = text;
        }
      }

      setErrorDetail(msg);
      setStatus('error');
      setTimeout(() => { setStatus('idle'); setErrorDetail(''); }, 7000);
    }
  };

  return (
    <section className={`${styles.contact} section`} id="contact" ref={ref}>
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section__badge">✉ Get in Touch</span>
          <h2 className="section__title">
            Contact <span>Me</span>
          </h2>
          <div className="divider" />
          <p className="section__description">
            Have a project in mind or want to collaborate? I&apos;d love to hear from you!
          </p>
        </motion.div>

        <div className={styles.grid}>
          {/* Info Cards */}
          <motion.div
            className={styles.infoCol}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h3 className={styles.colTitle}>Talk to me</h3>
            <div className={styles.infoCards}>
              {INFO_CARDS.map((card, i) => (
                <motion.div
                  key={card.title}
                  className={styles.infoCard}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                >
                  <span className={styles.infoIcon}>{card.icon}</span>
                  <div className={styles.infoBody}>
                    <span className={styles.infoTitle}>{card.title}</span>
                    <span className={styles.infoValue}>{card.getValue(contact)}</span>
                  </div>
                  <a
                    href={card.getHref(contact)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.infoAction}
                  >
                    {card.action} →
                  </a>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            className={styles.formCol}
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h3 className={styles.colTitle}>Send me a message</h3>
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className={styles.input}
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={styles.input}
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className={styles.input}
                  placeholder="Project inquiry, job opportunity..."
                  value={form.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className={styles.textarea}
                  placeholder="Tell me about your project or what you have in mind..."
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className={`btn btn-primary ${styles.submitBtn}`}
                disabled={status === 'loading'}
              >
                {status === 'loading' ? (
                  <><span className={styles.spinner} /> Sending...</>
                ) : status === 'success' ? (
                  '✓ Message Sent!'
                ) : (
                  <>Send Message →</>
                )}
              </button>

              {status === 'success' && (
                <p className={styles.successMsg}>
                  ✅ Your message has been sent! I&apos;ll get back to you soon.
                </p>
              )}

              {status === 'error' && (
                <p className={styles.errorMsg}>
                  {errorDetail || '⚠ Something went wrong. Please email me directly.'}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
