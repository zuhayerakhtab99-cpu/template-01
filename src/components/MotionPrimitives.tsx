import {
  useRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
} from 'react';

interface RevealWordsProps {
  text: string;
  accent?: string;
  className?: string;
}

const WORD_DELAYS = [
  'delay-[0ms]',
  'delay-[42ms]',
  'delay-[84ms]',
  'delay-[126ms]',
  'delay-[168ms]',
  'delay-[210ms]',
  'delay-[252ms]',
  'delay-[294ms]',
  'delay-[336ms]',
  'delay-[378ms]',
];

/**
 * Word-by-word heading reveal animated solely via transform + opacity.
 * Marked with `.rv-words` so the single shared IntersectionObserver reveals and unobserves once.
 */
export function RevealWords({ text, accent, className = '' }: RevealWordsProps) {
  const words = text.split(' ');
  const accentSet = new Set(accent ? accent.split(' ') : []);

  return (
    <span className={`rv-words ${className}`.trim()}>
      {words.map((word, index) => {
        const cleanWord = word.replace(/[.,!?]/g, '');
        const isAccent =
          accent &&
          (accentSet.has(word) || accentSet.has(cleanWord) || accent.includes(word));
        const delayClass = WORD_DELAYS[Math.min(index, WORD_DELAYS.length - 1)];

        return (
          <span key={`${word}-${index}`} className="word-clip">
            <span
              className={`word-inner ${delayClass} ${isAccent ? 'text-gradient-accent' : ''}`.trim()}
            >
              {word}
              {index < words.length - 1 ? '\u00A0' : ''}
            </span>
          </span>
        );
      })}
    </span>
  );
}

interface SectionHeadingProps {
  number: string;
  eyebrow: string;
  title: string;
  accent?: string;
  lead?: string;
  id?: string;
  dark?: boolean;
}

export function SectionHeading({
  number,
  eyebrow,
  title,
  accent,
  lead,
  id,
}: SectionHeadingProps) {
  return (
    <div className="section-head-wrap">
      <span className="eyebrow rv">
        <span className="tabular-nums opacity-70">{number}</span>
        <span aria-hidden="true">&middot;</span>
        <span>{eyebrow}</span>
      </span>
      <h2 id={id}>
        <RevealWords text={title} accent={accent} />
      </h2>
      {lead && <p className="lead rv">{lead}</p>}
    </div>
  );
}

function useMagnetic<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  const handleMouseEnter = () => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      el.style.willChange = 'transform';
    }
  };

  const handleMouseMove = (e: React.MouseEvent<T>) => {
    const el = ref.current;
    if (!el) return;
    if (
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const pullX = Math.max(-6, Math.min(6, relX * 6));
    const pullY = Math.max(-6, Math.min(6, relY * 6));
    el.style.transform = `translate3d(${pullX.toFixed(2)}px, ${pullY.toFixed(2)}px, 0)`;
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = '';
    el.style.willChange = 'auto';
  };

  return {
    ref,
    onMouseEnter: handleMouseEnter,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
  };
}

interface MagneticAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
}

export function MagneticAnchor({
  children,
  className = '',
  ...props
}: MagneticAnchorProps) {
  const magnetic = useMagnetic<HTMLAnchorElement>();

  return (
    <a
      ref={magnetic.ref}
      className={`magnetic-cta ${className}`.trim()}
      onMouseEnter={magnetic.onMouseEnter}
      onMouseMove={magnetic.onMouseMove}
      onMouseLeave={magnetic.onMouseLeave}
      {...props}
    >
      {children}
    </a>
  );
}

interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export function MagneticButton({
  children,
  className = '',
  ...props
}: MagneticButtonProps) {
  const magnetic = useMagnetic<HTMLButtonElement>();

  return (
    <button
      ref={magnetic.ref}
      className={`magnetic-cta ${className}`.trim()}
      onMouseEnter={magnetic.onMouseEnter}
      onMouseMove={magnetic.onMouseMove}
      onMouseLeave={magnetic.onMouseLeave}
      {...props}
    >
      {children}
    </button>
  );
}
