import {useEffect, useState} from 'react';
import type {NavSection} from './Navbar';

interface AgencySheetProps {
  section: NavSection | null;
  onClose: () => void;
}

const SECTION_CONTENT: Record<
  Exclude<NavSection, 'Contact'>,
  {
    title: string;
    lead: string;
    items: Array<{heading: string; detail: string; meta: string}>;
  }
> = {
  Labs: {
    title: 'Mainframe Labs',
    lead: 'Experimental interfaces, spatial video tools, and bespoke kinetic systems built between client commissions.',
    items: [
      {
        heading: '01. Scrub Engine',
        detail: 'Frame-accurate pointer-driven media choreography for web surfaces.',
        meta: 'WebGL / Media',
      },
      {
        heading: '02. Type Kinetic',
        detail: 'Variable-axis optical weight interpolation keyed to viewport velocity.',
        meta: 'Typography',
      },
      {
        heading: '03. A.R.I.A. Interface',
        detail: 'Conversational agency front-door calibrated for zero-friction triage.',
        meta: 'Interaction',
      },
    ],
  },
  Studio: {
    title: 'Mainframe Studio',
    lead: 'An independent creative practice partnering with founders and cultural teams on brand systems, product launches, and digital flagships.',
    items: [
      {
        heading: '01. Direction & Identity',
        detail: 'Editorial art direction, motion languages, and distinctive typographic systems.',
        meta: 'New York · London',
      },
      {
        heading: '02. Interactive Engineering',
        detail: 'Production React, custom shaders, and tactile micro-interactions shipped with zero handoff loss.',
        meta: 'Full-Stack Craft',
      },
    ],
  },
  Openings: {
    title: 'Open Roles',
    lead: 'We work in compact senior teams. Send work you are proud of rather than a polished cover letter.',
    items: [
      {
        heading: 'Senior Design Engineer',
        detail: 'Bridge art direction and production TypeScript with obsessive motion timing.',
        meta: 'Remote / NYC',
      },
      {
        heading: 'Motion & 3D Director',
        detail: 'Shape real-time camera work, lighting studies, and launch films.',
        meta: 'Hybrid / London',
      },
    ],
  },
  Shop: {
    title: 'Mainframe Editions',
    lead: 'Limited-run studio artifacts, specimen broadsheets, and tactile tools released quarterly.',
    items: [
      {
        heading: 'Issue 04 Broadsheet',
        detail: 'Risograph type and motion notes printed on 120gsm uncoated stock.',
        meta: '$38 · In Print',
      },
      {
        heading: 'Heavyweight Studio Tee',
        detail: '310gsm organic cotton, puff-ink wordmark on chest.',
        meta: '$65 · Limited',
      },
    ],
  },
};

export function AgencySheet({section, onClose}: AgencySheetProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && section) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [section, onClose]);

  useEffect(() => {
    setError('');
    setSubmitted(false);
  }, [section]);

  if (!section) {
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!note.trim()) {
      setError('Tell us a bit about what you are building.');
      return;
    }
    setError('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setNote('');
  };

  const info = section !== 'Contact' ? SECTION_CONTENT[section] : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={section === 'Contact' ? 'Get in touch' : info?.title}
      className="fixed inset-0 z-20 flex justify-end bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-[#0a0a0a] border-l border-white/15 text-white p-6 sm:p-8 flex flex-col justify-between overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between mb-8">
            <span className="text-xl tracking-tight">
              {section === 'Contact' ? 'Get in touch' : info?.title}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close panel"
              className="text-sm text-white/70 hover:text-white underline underline-offset-4 cursor-pointer py-1 px-2"
            >
              Close
            </button>
          </div>

          {section === 'Contact' ? (
            submitted ? (
              <div className="border border-white/15 p-5 rounded-xl">
                <p className="text-lg mb-2">Note received.</p>
                <p className="text-sm text-white/70 leading-relaxed mb-4">
                  Thank you for reaching out. Our studio team responds to all
                  new inquiries within two business days.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-sm underline underline-offset-4 text-white hover:opacity-70 cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <p className="text-sm text-white/70 leading-relaxed mb-4">
                  Share your project scope, timeline, or question. Prefer email?
                  Write directly to{' '}
                  <a
                    href="mailto:hello@mainframe.co"
                    className="text-white underline underline-offset-2"
                  >
                    hello@mainframe.co
                  </a>
                  .
                </p>

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs text-white/70 mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Mercer"
                    className="w-full bg-white/5 border border-white/20 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs text-white/70 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full bg-white/5 border border-white/20 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-note"
                    className="block text-xs text-white/70 mb-1.5"
                  >
                    Project brief
                  </label>
                  <textarea
                    id="contact-note"
                    rows={4}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="What are we building together?"
                    className="w-full bg-white/5 border border-white/20 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-white resize-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs text-red-400">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full bg-white text-black rounded-full py-2.5 px-5 text-sm hover:bg-white/90 transition-colors cursor-pointer"
                >
                  Send inquiry
                </button>
              </form>
            )
          ) : (
            <div className="space-y-6">
              <p className="text-base text-white/80 leading-relaxed">
                {info?.lead}
              </p>
              <div className="divide-y divide-white/15 border-t border-b border-white/15">
                {info?.items.map((item) => (
                  <div key={item.heading} className="py-4 space-y-1.5">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-base text-white">{item.heading}</h3>
                      <span className="text-xs text-white/50 whitespace-nowrap">
                        {item.meta}
                      </span>
                    </div>
                    <p className="text-sm text-white/70 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="pt-8 text-xs text-white/50 flex items-center justify-between">
          <span>Mainframe® Studio</span>
          <span>hello@mainframe.co</span>
        </div>
      </div>
    </div>
  );
}
