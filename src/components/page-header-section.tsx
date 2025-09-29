import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

type PageHeaderSectionProps = {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  className?: string;
};

export function PageHeaderSection({ title, subtitle, children, className }: PageHeaderSectionProps) {
  return (
    <section className={cn("py-16 md:py-24", className)}>
      <div className="container text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary/80 to-primary">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
