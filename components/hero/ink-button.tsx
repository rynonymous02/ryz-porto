import { ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

type InkButtonProps = {
  label: string;
  icon?: 'right' | 'up-right';
  href?: string;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
};

export function InkButton({
  label,
  icon = 'right',
  href,
  disabled = false,
  onClick,
  className,
}: InkButtonProps) {
  const Arrow = icon === 'up-right' ? ArrowUpRightIcon : ArrowRightIcon;
  const classes = cn('ea-cta', icon === 'up-right' && 'ea-cta-diagonal', className);

  const content = (
    <>
      <span className='ea-cta-label'>{label}</span>
      <span aria-hidden className='ea-cta-mark'>
        <Arrow className='ea-cta-arrow ea-cta-arrow-out' strokeWidth={2} />
        <Arrow className='ea-cta-arrow ea-cta-arrow-in' strokeWidth={2} />
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type='button' className={classes} disabled={disabled} onClick={onClick}>
      {content}
    </button>
  );
}
