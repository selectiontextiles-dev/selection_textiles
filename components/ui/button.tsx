import React from 'react';
import Link from 'next/link';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap text-sm font-sans font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer',
  {
    variants: {
      variant: {
        primary:
          'bg-accent text-accent-foreground hover:bg-accent/90 active:scale-[0.98] shadow-sm',
        secondary:
          'bg-surface-muted text-foreground border border-border hover:bg-surface-muted/80 active:scale-[0.98]',
        outline:
          'border border-border bg-surface text-foreground hover:bg-surface-muted active:scale-[0.98]',
        heroOutline:
          'border border-forest/65 bg-transparent text-forest hover:bg-forest/10 focus-visible:bg-forest/10 focus-visible:ring-forest',
        ghost:
          'text-foreground hover:bg-surface-muted hover:text-foreground',
        editorial:
          'relative text-foreground hover:text-accent tracking-widest uppercase text-xs p-0 h-auto bg-transparent after:content-[""] after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[1px] after:bg-accent hover:after:w-full after:transition-all after:duration-300',
      },
      size: {
        default: 'h-11 px-5 py-2.5 rounded-full',
        sm: 'h-11 px-4 text-sm rounded-full',
        md: 'h-11 px-5 text-sm rounded-full',
        lg: 'h-12 px-7 text-xs uppercase tracking-widest-editorial rounded-full',
        icon: 'h-11 w-11 p-0 rounded-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, children, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export interface ButtonLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof buttonVariants> {
  href: string;
}

/**
 * A link that looks like a button. Use this instead of nesting a Button inside
 * a link, which is invalid HTML and gives keyboard users two stops for one action.
 */
export function ButtonLink({ href, className, variant, size, ...props }: ButtonLinkProps) {
  const classes = cn(buttonVariants({ variant, size }), className);
  return href.startsWith('/') ? (
    <Link href={href} className={classes} {...props} />
  ) : (
    <a href={href} className={classes} {...props} />
  );
}
