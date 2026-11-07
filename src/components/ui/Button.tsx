import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, ArrowDown } from 'lucide-react';

export type ButtonVariant = 'primary' | 'secondary' | 'editorial';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ArrowDirection = 'up-right' | 'right' | 'down' | 'none';

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: ArrowDirection;
  children: React.ReactNode;
  className?: string;
}

interface ButtonAsButtonProps
  extends ButtonBaseProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  to?: never;
  href?: never;
}

interface ButtonAsLinkProps extends ButtonBaseProps {
  to: string;
  href?: never;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  target?: string;
  rel?: string;
  'aria-label'?: string;
}

interface ButtonAsAnchorProps extends ButtonBaseProps {
  href: string;
  to?: never;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  target?: string;
  rel?: string;
  'aria-label'?: string;
}

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps | ButtonAsAnchorProps;

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  arrow = 'up-right',
  children,
  className = '',
  ...rest
}) => {
  // Size classes
  const sizeClasses = {
    sm: 'text-[11px] px-3.5 py-2 tracking-wider min-h-[36px]',
    md: 'text-xs px-5 sm:px-6 py-3 tracking-wider min-h-[44px]',
    lg: 'text-xs sm:text-sm px-6 sm:px-8 py-3.5 sm:py-4 tracking-widest min-h-[48px]',
  }[size];

  // Base font & layout classes
  const baseClasses =
    'group relative inline-flex items-center justify-center gap-2.5 font-mono font-medium uppercase rounded-[2px] transition-all duration-200 select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7F36B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0E0C] active:scale-[0.99] active:translate-y-0';

  // Variant styling
  let variantClasses = '';
  let arrowClasses = '';

  if (variant === 'primary') {
    variantClasses =
      'bg-[#C7F36B] hover:bg-[#d6f888] text-[#0D0E0C] hover:-translate-y-[1.5px] shadow-[0_2px_14px_rgba(199,243,107,0.18)] hover:shadow-[0_4px_22px_rgba(199,243,107,0.28)] font-semibold';
    arrowClasses = 'text-[#0D0E0C] transition-transform duration-200';
  } else if (variant === 'secondary') {
    variantClasses =
      'bg-[#171916]/90 hover:bg-[#1e221d] text-[#F5F5EF] hover:text-[#C7F36B] border border-[#30332D] hover:border-[#C7F36B]/60 hover:-translate-y-[1.5px] shadow-[0_2px_12px_rgba(0,0,0,0.4)]';
    arrowClasses = 'text-[#9B9E95] group-hover:text-[#C7F36B] transition-all duration-200';
  } else if (variant === 'editorial') {
    variantClasses =
      'bg-transparent text-[#9B9E95] hover:text-[#F5F5EF] px-0 py-1 min-h-0 rounded-none border-b border-transparent relative after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[1px] after:bg-[#C7F36B] after:transition-all after:duration-250';
    arrowClasses = 'text-[#9B9E95] group-hover:text-[#C7F36B] transition-transform duration-200';
  }

  // Arrow icon component and movement animation
  const renderArrow = () => {
    if (arrow === 'none') return null;

    if (arrow === 'down') {
      return (
        <ArrowDown
          className={`w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5 ${arrowClasses}`}
          aria-hidden="true"
        />
      );
    }

    if (arrow === 'right') {
      return (
        <ArrowRight
          className={`w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1 ${arrowClasses}`}
          aria-hidden="true"
        />
      );
    }

    // Default 'up-right'
    return (
      <ArrowUpRight
        className={`w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${arrowClasses}`}
        aria-hidden="true"
      />
    );
  };

  const combinedClasses = `${baseClasses} ${variant === 'editorial' ? '' : sizeClasses} ${variantClasses} ${className}`;

  if ('to' in rest && rest.to) {
    const { to, onClick, target, rel, 'aria-label': ariaLabel } = rest as ButtonAsLinkProps;
    return (
      <Link
        to={to}
        onClick={onClick}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        className={combinedClasses}
      >
        <span>{children}</span>
        {renderArrow()}
      </Link>
    );
  }

  if ('href' in rest && rest.href) {
    const { href, onClick, target, rel, 'aria-label': ariaLabel } = rest as ButtonAsAnchorProps;
    return (
      <a
        href={href}
        onClick={onClick}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        className={combinedClasses}
      >
        <span>{children}</span>
        {renderArrow()}
      </a>
    );
  }

  const { type = 'button', onClick, disabled, 'aria-label': ariaLabel } = rest as ButtonAsButtonProps;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`${combinedClasses} ${disabled ? 'opacity-50 cursor-not-allowed hover:translate-y-0' : ''}`}
    >
      <span>{children}</span>
      {renderArrow()}
    </button>
  );
};
