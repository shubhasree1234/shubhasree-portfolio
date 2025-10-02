'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import * as React from 'react';

import { NAV_LINKS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Logo } from '@/components/logo';

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <Logo />
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex md:items-center md:gap-6 text-sm">
            {isClient && NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'transition-colors hover:text-primary',
                  pathname === link.href ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://drive.google.com/file/d/1mmVPWqlDcpKV84SFTg4xGeGkTbIJXCCU/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-primary text-muted-foreground"
            >
              Resume
            </a>
          </nav>
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex">
              <Button asChild className="whitespace-nowrap">
                  <Link href="/contact">Get In Touch</Link>
              </Button>
            </div>
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="pr-0">
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between px-6">
                      <Logo />
                      <SheetTrigger asChild>
                          <Button variant="ghost" size="icon">
                              <X className="h-5 w-5" />
                              <span className="sr-only">Close Menu</span>
                          </Button>
                      </SheetTrigger>
                  </div>
                  <div className="flex-grow mt-8 px-6">
                    <nav className="flex flex-col gap-4">
                      {isClient && NAV_LINKS.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={cn(
                            'text-lg font-medium transition-colors hover:text-primary',
                            pathname === link.href ? 'text-primary' : 'text-muted-foreground'
                          )}
                        >
                          {link.label}
                        </Link>
                      ))}
                      <a
                          href="https://drive.google.com/file/d/1mmVPWqlDcpKV84SFTg4xGeGkTbIJXCCU/view?usp=drive_link"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                      >
                          Resume
                      </a>
                    </nav>
                  </div>
                  <div className="p-6 mt-auto">
                      <Button asChild className="w-full">
                          <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>Get In Touch</Link>
                      </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
