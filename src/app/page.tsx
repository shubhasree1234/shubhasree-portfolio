import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { HOME_STATS, PORTFOLIO_NAV } from '@/lib/constants';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Download } from 'lucide-react';
import { CtaSection } from '@/components/cta-section';

export default function Home() {
  const profileImage = PlaceHolderImages.find(p => p.id === 'profile-image');

  return (
    <>
      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter">
              Hi, I'm <span className="text-primary">Shubhasree</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              A Decision Scientist & Product Enthusiast
            </p>
            <p className="mt-6 max-w-xl text-foreground/80">
              I bridge the gap between data and decisions, transforming complex information into actionable product strategies. With a passion for Generative AI and user-centric design, I build experiences that drive growth and deliver value.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Get In Touch <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="https://drive.google.com/file/d/1mmVPWqlDcpKV84SFTg4xGeGkTbIJXCCU/view?usp=drive_link" target="_blank" rel="noopener noreferrer">
                  Download Resume <Download className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
          <div className="flex justify-center">
            {profileImage && (
              <Image
                src={profileImage.imageUrl}
                alt={profileImage.description}
                data-ai-hint={profileImage.imageHint}
                width={400}
                height={400}
                className="rounded-full border-8 border-primary/20 shadow-lg object-cover"
                priority
              />
            )}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-card/50">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {HOME_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-primary">{stat.value}</p>
                <p className="mt-2 text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Navigation */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-12 text-center">Explore My World</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PORTFOLIO_NAV.map((item) => (
              <Link key={item.href} href={item.href} className="group">
                <Card className="h-full transition-all duration-300 hover:border-primary hover:shadow-lg hover:-translate-y-2">
                  <CardHeader>
                    <div className="mb-4 bg-primary/10 border border-primary/20 rounded-lg w-12 h-12 flex items-center justify-center">
                      {item.icon && <item.icon className="w-6 h-6 text-primary" />}
                    </div>
                    <CardTitle className="text-xl">{item.label}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground flex items-center">
                      View More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CtaSection />
    </>
  );
}
