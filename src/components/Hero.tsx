import {useEffect, useState} from 'react';
import {useTypewriter} from '../hooks/useTypewriter';
import {ScrubVideo} from './ScrubVideo';

export const INITIAL_HERO_PROMPT =
  'Glad you stopped in. Good taste tends to find us. Now, what are we building?';

const PILL_ACTIONS = [
  {
    label: 'Pitch us an idea',
    response:
      'Bring the boldest brief on your desk. Our partners review every pitch within 48 hours—reach out below or hit Get in touch.',
  },
  {
    label: 'Come work here',
    response:
      'We hire restless designers, creative technologists, and producers who sweat the micro-details. Check Openings in the top bar.',
  },
  {
    label: 'Send a brief hello',
    response:
      'Always happy to trade notes on direction, motion, or whatever is keeping you up at night. Drop a line to hello@mainframe.co.',
  },
  {
    label: 'See how we operate',
    response:
      'Small senior squads, zero middle layers, direct craft from first sketch to shipping code. Explore Studio to learn more.',
  },
] as const;

export function Hero() {
  const [promptText, setPromptText] = useState(INITIAL_HERO_PROMPT);
  const [startDelay, setStartDelay] = useState(600);
  const [pillsVisible, setPillsVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  const {displayed, done} = useTypewriter(promptText, 38, startDelay);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPillsVisible(true);
    }, 400);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = window.setTimeout(() => {
      setCopied(false);
    }, 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleActionClick = (response: string) => {
    setStartDelay(60);
    setPromptText(response);
  };

  const handleCopyEmail = async () => {
    const email = 'hello@mainframe.co';
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
  };

  return (
    <main className="relative z-[1] h-screen flex flex-col justify-end pb-12 md:justify-center md:pb-0 px-5 sm:px-8 md:px-10 overflow-hidden">
      <ScrubVideo />

      <div className="max-w-xl relative z-10">
        <p
          className="pointer-events-none select-none mb-5 sm:mb-6"
          style={{
            fontSize: 'clamp(18px, 4vw, 26px)',
            lineHeight: 1.3,
            fontWeight: 400,
            color: '#000',
            filter: 'blur(4px)',
          }}
        >
          Hey there, meet A.R.I.A,
          <br />
          Mainframe&apos;s Adaptive Response Interface Agent
        </p>

        <p
          className="text-black mb-5 sm:mb-6"
          style={{
            fontSize: 'clamp(18px, 4vw, 26px)',
            lineHeight: 1.35,
            fontWeight: 400,
            minHeight: '54px',
          }}
        >
          {displayed}
          {!done && (
            <span
              aria-hidden="true"
              className="inline-block w-[2px] h-[1.1em] bg-black align-middle ml-[2px]"
              style={{animation: 'blink 1s step-end infinite'}}
            />
          )}
        </p>

        <div
          className="flex flex-wrap gap-y-1"
          style={{
            opacity: pillsVisible ? 1 : 0,
            transform: pillsVisible ? 'translateY(0)' : 'translateY(8px)',
            transition: 'opacity 0.4s ease, transform 0.4s ease',
          }}
        >
          {PILL_ACTIONS.map((action) => (
            <button
              key={action.label}
              type="button"
              onClick={() => handleActionClick(action.response)}
              className="inline-flex items-center justify-center bg-black text-white border border-black/15 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-white hover:text-black hover:border-black transition-colors duration-200 cursor-pointer"
            >
              {action.label}
            </button>
          ))}

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={
              copied
                ? 'Copied hello@mainframe.co to clipboard'
                : 'Copy hello@mainframe.co to clipboard'
            }
            className="inline-flex items-center justify-center text-black bg-white/75 border border-black rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap gap-2 sm:gap-3 hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
          >
            <span>
              Reach us:{' '}
              <span className="underline underline-offset-1">
                hello@mainframe.co
              </span>
            </span>
            {copied ? (
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="shrink-0"
              >
                <path
                  d="M2.2 6.3L4.8 8.9L9.8 3.3"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect
                  x="4"
                  y="4"
                  width="6.5"
                  height="6.5"
                  rx="1"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path
                  d="M8 4V2.5C8 1.94772 7.55228 1.5 7 1.5H2.5C1.94772 1.5 1.5 1.94772 1.5 2.5V7C1.5 7.55228 1.94772 8 2.5 8H4"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>
            )}
          </button>
        </div>
      </div>
    </main>
  );
}
