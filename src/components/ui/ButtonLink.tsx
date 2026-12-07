import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

/** `outline-light` / `outline-dark` are legacy names that now render as `secondary`. */
type Variant = 'primary' | 'secondary' | 'dark' | 'ghost' | 'outline-light' | 'outline-dark';

interface ButtonLinkProps {
  to: string;
  children: ReactNode;
  variant?: Variant;
  size?: 'md' | 'sm';
  arrow?: boolean;
  className?: string;
}

export function ButtonLink({ to, children, variant = 'primary', size = 'md', arrow = true, className }: ButtonLinkProps) {
  const v = variant === 'outline-light' || variant === 'outline-dark' ? 'secondary' : variant;
  return (
    <Link to={to} className={cn('btn', `btn-${v}`, size === 'sm' && 'btn-sm', className)}>
      <span>{children}</span>
      {arrow && <ArrowRight aria-hidden="true" className="btn-arrow size-4" strokeWidth={2} />}
    </Link>
  );
}
