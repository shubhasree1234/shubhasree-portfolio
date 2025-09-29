import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        'text-xl sm:text-2xl font-bold tracking-tight text-primary transition-colors hover:text-primary/90',
        className
      )}
    >
      SS
      <span className="ml-1 text-foreground transition-colors group-hover:text-primary/90">
        Shubhasree
      </span>
    </Link>
  );
}
