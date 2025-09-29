import Link from 'next/link';
import { CONTACT_INFO, NAV_LINKS, SOCIAL_LINKS } from '@/lib/constants';
import { Logo } from '@/components/logo';
import { Button } from '../ui/button';

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background/95">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Logo and Tagline */}
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="text-muted-foreground text-sm">
              Data-driven product leader crafting innovative solutions.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {NAV_LINKS.filter(link => link.label !== 'AI Augment').map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>{CONTACT_INFO.email}</li>
              <li>{CONTACT_INFO.phone}</li>
              <li>{CONTACT_INFO.location}</li>
            </ul>
          </div>

          {/* Column 4: Stay Connected */}
          <div>
            <h3 className="font-semibold mb-4">Stay Connected</h3>
            <div className="flex space-x-4">
              {SOCIAL_LINKS.map((social) => (
                <Button key={social.name} variant="outline" size="icon" asChild>
                  <a href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                    <social.icon className="h-4 w-4" />
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border/40 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Shubhasree Sarkar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
