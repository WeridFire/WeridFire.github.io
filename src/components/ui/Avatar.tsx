import { cn } from '@/lib/cn';

interface AvatarProps {
  src?: string;
  alt?: string;
  initials?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeMap = { sm: 'size-10 text-sm', md: 'size-14 text-base', lg: 'size-20 text-xl' };

// Anello sottile disegnato con ring invece che con border, così non altera il box.
const ring = 'ring-1 ring-line ring-offset-2 ring-offset-surface';

export default function Avatar({ src, alt = '', initials = 'F', size = 'md', className }: AvatarProps) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={cn('shrink-0 rounded-full object-cover', sizeMap[size], ring, className)}
      />
    );
  }
  return (
    <div
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full bg-surface-2 font-semibold text-ink',
        sizeMap[size],
        ring,
        className,
      )}
    >
      {initials}
    </div>
  );
}
