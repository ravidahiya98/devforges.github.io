import React, { useState } from 'react';
import { Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import { BrushButton, InkHeading } from './ink/Brush';

const contactInfo = [
  { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: Phone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s+/g, '')}` },
  { icon: Linkedin, label: 'LinkedIn', value: personalInfo.linkedin, href: `https://linkedin.com/in/${personalInfo.linkedin}` },
  { icon: Github, label: 'GitHub', value: personalInfo.github, href: `https://github.com/${personalInfo.github}` },
  { icon: MapPin, label: 'Location', value: personalInfo.location },
];

const fieldClass =
  'w-full border-0 border-b-2 border-ink/25 bg-transparent px-0 py-2 text-ink placeholder:text-ink-faint/80 transition-colors focus:border-vermilion focus:outline-none focus:ring-0';

const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // No backend on GitHub Pages: hand the letter to the visitor's mail app.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = form.subject || `Hello from ${form.name}`;
    const body = `${form.message}\n\n— ${form.name} (${form.email})`;
    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="panel flex flex-col scroll:justify-center">
      <div className="grid gap-12 md:grid-cols-2 scroll:items-center scroll:gap-20">
        <div>
          <InkHeading kicker="संपर्क" title="Let's talk" />
          <p className="mb-8 max-w-md text-[0.9375rem] text-ink-soft" data-reveal="up">
            Open to new opportunities and interesting problems. I usually reply within a day.
          </p>
          <ul className="space-y-4">
            {contactInfo.map(({ icon: Icon, label, value, href }, i) => {
              const content = (
                <>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-ink/70 text-ink transition-colors group-hover:border-vermilion group-hover:text-vermilion">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[0.6875rem] uppercase tracking-[0.2em] text-gold-dark">{label}</span>
                    <span className="block text-ink transition-colors group-hover:text-vermilion">{value}</span>
                  </span>
                </>
              );
              return (
                <li key={label} data-reveal="up" data-delay={0.06 * i}>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="group flex items-center gap-4"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="group flex items-center gap-4">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* A letter on a fresh sheet */}
        <form
          onSubmit={handleSubmit}
          className="slip relative space-y-5 px-7 py-7 [rotate:0.8deg]"
          data-reveal="up"
          data-delay={0.1}
        >
          <span className="absolute -top-2 right-10 h-4 w-20 rotate-[5deg] bg-gold/40" aria-hidden="true" />
          <p className="font-display text-xl text-ink">Write me a letter</p>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="sr-only">Your name</span>
              <input name="name" required value={form.name} onChange={update} placeholder="Your name" className={fieldClass} />
            </label>
            <label className="block">
              <span className="sr-only">Your email</span>
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={update}
                placeholder="Your email"
                className={fieldClass}
              />
            </label>
          </div>
          <label className="block">
            <span className="sr-only">Subject</span>
            <input name="subject" value={form.subject} onChange={update} placeholder="Subject" className={fieldClass} />
          </label>
          <label className="block">
            <span className="sr-only">Message</span>
            <textarea
              name="message"
              required
              rows={4}
              value={form.message}
              onChange={update}
              placeholder="Tell me about your project or opportunity…"
              className={`${fieldClass} resize-none`}
            />
          </label>
          <BrushButton type="submit">
            Send <Send className="h-4 w-4" />
          </BrushButton>
        </form>
      </div>
    </section>
  );
};

export default Contact;
