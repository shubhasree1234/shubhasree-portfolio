import Link from 'next/link';
import { Button } from './ui/button';
import { ArrowRight, Mail } from 'lucide-react';
import { CONTACT_INFO } from '@/lib/constants';

type CtaSectionProps = {
  title?: string;
  description?: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
};

export function CtaSection({
  title = "Ready to Build Something Amazing?",
  description = "I'm currently open to new opportunities and collaborations. Let's connect and discuss how my skills can bring value to your team.",
  primaryButtonText = "Get In Touch",
  primaryButtonLink = "/contact",
  secondaryButtonText = "View My Projects",
  secondaryButtonLink = "/projects",
}: CtaSectionProps) {
  return (
    <section className="py-16 md:py-24 bg-card border-y">
      <div className="container text-center">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-4">
          {title}
        </h2>
        <p className="max-w-2xl mx-auto text-muted-foreground mb-8">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button size="lg" asChild>
            <Link href={primaryButtonLink}>
              {primaryButtonText} <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href={secondaryButtonLink}>
              {secondaryButtonText}
            </Link>
          </Button>
        </div>
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Mail className="h-4 w-4" />
          <span>{CONTACT_INFO.email}</span>
        </div>
      </div>
    </section>
  );
}
