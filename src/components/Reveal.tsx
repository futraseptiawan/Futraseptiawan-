import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from 'react';
import {
  clampStaggerDelay,
  computeScrollProgress,
} from '../utils/scrollMotion';

export type RevealVariant = 'up' | 'fade' | 'line';

interface RevealProps {
  children?: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  index?: number;
  stepMs?: number;
  className?: string;
  as?: ElementType;
  immediate?: boolean;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function Reveal({
  children,
  variant = 'up',
  delay,
  index,
  stepMs = 55,
  className = '',
  as: Component = 'div',
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(
    () => immediate || prefersReducedMotion()
  );

  useEffect(() => {
    if (immediate) {
      setVisible(true);
      return;
    }
    if (visible) return;

    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top < window.innerHeight
          ) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.02,
        rootMargin: '0px 0px 24px 0px',
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [immediate, visible]);

  const resolvedDelay =
    delay !== undefined
      ? Math.max(0, delay)
      : index !== undefined
        ? clampStaggerDelay(index, stepMs, 280)
        : 0;

  const style: CSSProperties | undefined =
    resolvedDelay > 0 ? { transitionDelay: `${resolvedDelay}ms` } : undefined;

  return (
    <Component
      ref={ref}
      data-reveal={variant}
      data-reveal-visible={visible ? 'true' : 'false'}
      style={style}
      className={className}
    >
      {children}
    </Component>
  );
}

export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const doc = document.documentElement;
      setProgress(
        computeScrollProgress(
          window.scrollY,
          doc.scrollHeight,
          window.innerHeight
        )
      );
    };

    const schedule = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return progress;
}
