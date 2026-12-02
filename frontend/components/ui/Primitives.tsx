'use client';

import React from 'react';
import Link from 'next/link';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import {
  Loader2,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Info,
  Inbox,
  type LucideIcon,
} from 'lucide-react';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
}

const buttonVariantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] border border-[var(--accent-primary)] font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_10px_28px_rgba(212,168,67,0.28)] [@media(hover:hover)]:hover:bg-[var(--btn-primary-hover)] [@media(hover:hover)]:hover:border-[var(--accent-hover)]',
  secondary:
    'bg-[#1C1A12]/70 backdrop-blur-md text-[var(--text-primary)] border border-[#D4A843]/40 shadow-[inset_0_1px_0_rgba(240,236,216,0.22),0_8px_24px_rgba(0,0,0,0.45)] font-medium [@media(hover:hover)]:hover:border-[#F0C060] [@media(hover:hover)]:hover:bg-[#242219]/85 active:scale-[0.97]',
  ghost:
    'bg-transparent text-[var(--text-secondary)] border border-transparent font-medium [@media(hover:hover)]:hover:bg-[var(--surface-card)] [@media(hover:hover)]:hover:text-[var(--text-primary)]',
  danger:
    'bg-[color-mix(in_oklch,var(--status-danger)_14%,var(--surface-card))] text-[var(--status-danger)] border border-[color-mix(in_oklch,var(--status-danger)_42%,transparent)] font-medium [@media(hover:hover)]:hover:bg-[color-mix(in_oklch,var(--status-danger)_22%,var(--surface-card))] [@media(hover:hover)]:hover:border-[var(--status-danger)]',
};

const buttonSizeStyles: Record<ButtonSize, string> = {
  sm: 'min-h-[44px] px-3.5 text-xs gap-2',
  md: 'min-h-[44px] px-5 text-sm gap-2',
  lg: 'min-h-[48px] px-6 text-sm gap-2.5',
};

const buttonBaseStyles =
  'relative inline-flex items-center justify-center select-none whitespace-nowrap rounded-[var(--radius-control)] transition-[transform,background-color,border-color,opacity] duration-150 ease-[var(--ease-out-expo)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)] active:scale-[0.98] disabled:opacity-45 disabled:cursor-not-allowed disabled:pointer-events-none disabled:active:scale-100';

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      disabled = false,
      leftIcon,
      rightIcon,
      href,
      target,
      rel,
      download,
      type = 'button',
      className,
      children,
      onClick,
      ...rest
    },
    ref
  ) {
    const isBlocked = Boolean(disabled || isLoading);
    const isSpread =
      typeof className === 'string' && className.includes('justify-between');
    const mergedClassName = cn(
      buttonBaseStyles,
      buttonVariantStyles[variant],
      buttonSizeStyles[size],
      isLoading && 'cursor-wait',
      className
    );

    const innerContent = (
      <>
        <span
          className={cn(
            'inline-flex items-center gap-2 transition-opacity duration-150',
            isSpread ? 'w-full justify-between' : 'justify-center',
            isLoading ? 'opacity-0' : 'opacity-100'
          )}
        >
          {leftIcon && (
            <span className="inline-flex shrink-0 items-center" aria-hidden="true">
              {leftIcon}
            </span>
          )}
          <span>{children}</span>
          {rightIcon && (
            <span className="inline-flex shrink-0 items-center" aria-hidden="true">
              {rightIcon}
            </span>
          )}
        </span>
        {isLoading && (
          <span
            className="absolute inset-0 inline-flex items-center justify-center"
            aria-hidden="true"
          >
            <Loader2 size={16} strokeWidth={1.5} className="animate-spin" />
          </span>
        )}
        {isLoading && <span className="sr-only">Loading</span>}
      </>
    );

    if (href && !isBlocked) {
      const isExternal =
        href.startsWith('http://') ||
        href.startsWith('https://') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        Boolean(download);

      if (isExternal) {
        return (
          <a
            href={href}
            target={target}
            rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
            download={download}
            className={mergedClassName}
          >
            {innerContent}
          </a>
        );
      }

      return (
        <Link href={href} className={mergedClassName}>
          {innerContent}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        type={type}
        disabled={isBlocked}
        aria-busy={isLoading || undefined}
        aria-disabled={isBlocked || undefined}
        data-loading={isLoading ? 'true' : undefined}
        onClick={isBlocked ? undefined : onClick}
        className={mergedClassName}
        {...rest}
      >
        {innerContent}
      </button>
    );
  }
);

export interface NeuralDividerProps {
  index?: string;
  label?: string;
  className?: string;
}

export function NeuralDivider({ index, label, className }: NeuralDividerProps) {
  return (
    <div
      className={cn('w-full flex items-center gap-3', className)}
      aria-hidden={!index && !label ? true : undefined}
    >
      <span
        aria-hidden="true"
        className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] shrink-0"
      />
      {(index || label) && (
        <div className="inline-flex items-center gap-2 shrink-0 font-mono text-[11px] uppercase tracking-[0.10em]">
          {index && (
            <span className="tabular-nums-strict text-[var(--accent-primary)] font-semibold">
              {index}
            </span>
          )}
          {index && label && (
            <span aria-hidden="true" className="text-[var(--text-secondary)] opacity-50">
              /
            </span>
          )}
          {label && (
            <span className="text-[var(--text-secondary)]">{label}</span>
          )}
        </div>
      )}
      <span
        aria-hidden="true"
        className="h-px flex-1 bg-[var(--border-subtle)]"
      />
      <span
        aria-hidden="true"
        className="w-1 h-1 rounded-full bg-[var(--border-accent)] shrink-0"
      />
    </div>
  );
}

export interface SectionHeaderProps {
  index: string;
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: 'left' | 'center';
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  align = 'left',
  action,
  className,
}: SectionHeaderProps) {
  const isCentered = align === 'center';

  return (
    <div
      className={cn(
        'w-full space-y-5',
        isCentered ? 'text-center mx-auto max-w-3xl' : 'text-left',
        className
      )}
    >
      <NeuralDivider index={index} label={eyebrow} />
      <div
        className={cn(
          'flex flex-col gap-4',
          !isCentered && action && 'md:flex-row md:items-end md:justify-between'
        )}
      >
        <div className={cn('space-y-3', isCentered && 'mx-auto')}>
          <h2 className="font-serif font-normal text-[clamp(1.875rem,3.6vw,3rem)] leading-[1.12] tracking-[-0.025em] text-[var(--text-primary)] [text-wrap:balance]">
            {title}
          </h2>
          {subtitle && (
            <p
              className={cn(
                'font-sans text-sm sm:text-base leading-[1.6] text-[var(--text-secondary)] max-w-[66ch] [text-wrap:pretty]',
                isCentered && 'mx-auto'
              )}
            >
              {subtitle}
            </p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </div>
  );
}

export interface SkeletonCardProps {
  variant?: 'project' | 'article' | 'metric' | 'compact';
  className?: string;
}

function SkeletonBlock({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-[var(--radius-inner)] bg-[var(--surface-elevated)]',
        className
      )}
    >
      <div className="absolute inset-0 skeleton-shimmer" />
    </div>
  );
}

export function SkeletonCard({
  variant = 'project',
  className,
}: SkeletonCardProps) {
  if (variant === 'metric') {
    return (
      <div
        role="status"
        aria-busy="true"
        aria-label="Loading metric"
        className={cn(
          'rounded-[var(--radius-card)] bg-[var(--surface-card)] border border-[var(--border-subtle)] p-6 space-y-3',
          className
        )}
      >
        <SkeletonBlock className="h-3 w-20" />
        <SkeletonBlock className="h-8 w-28" />
        <SkeletonBlock className="h-3 w-40" />
        <span className="sr-only">Loading</span>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div
        role="status"
        aria-busy="true"
        aria-label="Loading item"
        className={cn(
          'rounded-[var(--radius-card)] bg-[var(--surface-card)] border border-[var(--border-subtle)] p-5 space-y-3',
          className
        )}
      >
        <div className="flex items-center justify-between gap-4">
          <SkeletonBlock className="h-4 w-32" />
          <SkeletonBlock className="h-4 w-12" />
        </div>
        <SkeletonBlock className="h-3 w-full" />
        <SkeletonBlock className="h-3 w-4/5" />
        <span className="sr-only">Loading</span>
      </div>
    );
  }

  if (variant === 'article') {
    return (
      <div
        role="status"
        aria-busy="true"
        aria-label="Loading article"
        className={cn(
          'rounded-[var(--radius-card)] bg-[var(--surface-card)] border border-[var(--border-subtle)] p-6 space-y-4',
          className
        )}
      >
        <div className="flex items-center gap-2">
          <SkeletonBlock className="h-5 w-20" />
          <SkeletonBlock className="h-5 w-16" />
        </div>
        <SkeletonBlock className="h-7 w-11/12" />
        <SkeletonBlock className="h-7 w-3/4" />
        <div className="space-y-2 pt-1">
          <SkeletonBlock className="h-3.5 w-full" />
          <SkeletonBlock className="h-3.5 w-5/6" />
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-[var(--border-subtle)]">
          <SkeletonBlock className="h-3.5 w-28" />
          <SkeletonBlock className="h-4 w-16" />
        </div>
        <span className="sr-only">Loading</span>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading project"
      className={cn(
        'rounded-[var(--radius-card)] bg-[var(--surface-card)] border border-[var(--border-subtle)] p-6 space-y-5',
        className
      )}
    >
      <SkeletonBlock className="w-full aspect-[16/10]" />
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <SkeletonBlock className="h-3 w-16" />
          <SkeletonBlock className="h-3 w-20" />
        </div>
        <SkeletonBlock className="h-6 w-3/4" />
        <SkeletonBlock className="h-3.5 w-full" />
        <SkeletonBlock className="h-3.5 w-5/6" />
      </div>
      <div className="flex flex-wrap gap-2 pt-2">
        <SkeletonBlock className="h-6 w-16" />
        <SkeletonBlock className="h-6 w-20" />
        <SkeletonBlock className="h-6 w-14" />
      </div>
      <span className="sr-only">Loading</span>
    </div>
  );
}

export interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  actionHref?: string;
  className?: string;
}

export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  actionLabel,
  onAction,
  actionHref,
  className,
}: EmptyStateProps) {
  return (
    <div
      role="status"
      className={cn(
        'rounded-[var(--radius-card)] bg-[var(--surface-card)] border border-[var(--border-subtle)] p-8 sm:p-10 flex flex-col items-center text-center gap-4',
        className
      )}
    >
      <div className="w-12 h-12 rounded-[var(--radius-inner)] bg-[var(--bg-recessed)] border border-[var(--border-accent)] flex items-center justify-center text-[var(--accent-primary)]">
        <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
      </div>
      <div className="space-y-2 max-w-[44ch]">
        <h3 className="font-serif text-xl sm:text-2xl font-normal text-[var(--text-primary)] tracking-[-0.025em] leading-[1.12]">
          {title}
        </h3>
        <p className="font-sans text-sm text-[var(--text-secondary)] leading-[1.6] mx-auto">
          {description}
        </p>
      </div>
      {actionLabel && (onAction || actionHref) && (
        <div className="pt-2">
          <Button
            variant="secondary"
            size="md"
            onClick={onAction}
            href={actionHref}
          >
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}

export type StatusBadgeVariant = 'success' | 'warning' | 'danger' | 'info';

export interface StatusBadgeProps {
  variant: StatusBadgeVariant;
  label: string;
  className?: string;
}

const statusBadgeConfig: Record<
  StatusBadgeVariant,
  { icon: LucideIcon; classes: string }
> = {
  success: {
    icon: CheckCircle2,
    classes:
      'text-[var(--status-success)] bg-[color-mix(in_oklch,var(--status-success)_12%,var(--bg-recessed))] border-[color-mix(in_oklch,var(--status-success)_35%,transparent)]',
  },
  warning: {
    icon: AlertTriangle,
    classes:
      'text-[var(--status-warning)] bg-[color-mix(in_oklch,var(--status-warning)_12%,var(--bg-recessed))] border-[color-mix(in_oklch,var(--status-warning)_35%,transparent)]',
  },
  danger: {
    icon: AlertCircle,
    classes:
      'text-[var(--status-danger)] bg-[color-mix(in_oklch,var(--status-danger)_12%,var(--bg-recessed))] border-[color-mix(in_oklch,var(--status-danger)_35%,transparent)]',
  },
  info: {
    icon: Info,
    classes:
      'text-[var(--status-info)] bg-[color-mix(in_oklch,var(--status-info)_12%,var(--bg-recessed))] border-[color-mix(in_oklch,var(--status-info)_35%,transparent)]',
  },
};

export function StatusBadge({ variant, label, className }: StatusBadgeProps) {
  const { icon: Icon, classes } = statusBadgeConfig[variant];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[var(--radius-inner)] border font-mono text-[11px] uppercase tracking-[0.10em] leading-none whitespace-nowrap',
        classes,
        className
      )}
    >
      <Icon size={13} strokeWidth={1.5} aria-hidden="true" className="shrink-0" />
      <span>{label}</span>
    </span>
  );
}
