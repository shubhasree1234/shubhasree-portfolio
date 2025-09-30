import { CtaSection } from "@/components/cta-section";
import { PageHeaderSection } from "@/components/page-header-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Award, Backpack, Briefcase, Heart, TrendingUp, Users } from "lucide-react";
import Link from "next/link";

const industries = [
    { name: "Consumer Goods" },
    { name: "Financial Services" },
    { name: "Technology" },
    { name: "Analytics" },
];

const approaches = [
    { title: "Design Thinking", description: "User-centric approach to problem-solving and product development" },
    { title: "First Principles", description: "Breaking down complex problems to fundamental truths" },
    { title: "Data-Driven Decisions", description: "Leveraging analytics and insights to guide strategy" },
    { title: "Scalable Processes", description: "Building systems that grow with business needs" },
];

const interests = [
    { title: "Brand Analysis", description: "Success/failure analysis of brands and market dynamics", icon: TrendingUp },
    { title: "Market Movements", description: "Macroeconomics and market trend analysis", icon: Users },
    { title: "Sports & Music", description: "Cricket, badminton, and guitar playing", icon: Heart },
    { title: "Adventure", description: "Travel and adventure sports enthusiast", icon: Backpack },
]

export default function AboutPage() {
  return (
    <>
      <PageHeaderSection
        title="About Me"
        subtitle="A passionate product generalist with 6+ years of experience transforming data into actionable strategies that drive growth and efficiency."
      />

      {/* Main Content Section */}
      <section className="pb-16 md:pb-24">
        <div className="container grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: Professional Background */}
          <div className="lg:col-span-2 space-y-12">
            <Card className="p-6">
                <CardHeader className="flex-row items-center gap-4 p-0 pb-6">
                    <Briefcase className="w-8 h-8 text-primary"/>
                    <h2 className="text-2xl font-bold">Professional Background</h2>
                </CardHeader>
                <CardContent className="p-0 space-y-8">
                     <div>
                        <h3 className="text-xl font-semibold mb-2">What I Do</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            I drive growth and efficiency by streamlining and building scalable processes and user-centric products using design thinking and first principles. My expertise spans across Data Science, Analytics, and Consulting with a strong focus on product strategy and user experience.
                        </p>
                    </div>
                     <div>
                        <h3 className="text-xl font-semibold mb-2">Industries & Experience</h3>
                        <p className="text-muted-foreground leading-relaxed mb-4">
                           Over 6+ years of experience across diverse industries, focusing on data-driven product development and strategic consulting.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {industries.map(industry => <Badge key={industry.name} variant="secondary">{industry.name}</Badge>)}
                        </div>
                    </div>
                     <div>
                        <h3 className="text-xl font-semibold mb-2">My Approach</h3>
                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {approaches.map(approach => (
                                <Card key={approach.title} className="bg-background">
                                    <CardHeader>
                                        <CardTitle className="text-lg">{approach.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm text-muted-foreground">{approach.description}</p>
                                    </CardContent>
                                </Card>
                            ))}
                         </div>
                    </div>
                </CardContent>
            </Card>
          </div>

          {/* Right Column: Quick Stats & Current Focus */}
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-col items-center text-center">
                    <p className="text-5xl font-bold text-primary">$30M+</p>
                    <p className="text-sm text-muted-foreground mt-1">Media Investments Managed</p>
                </div>
                 <div className="flex flex-col items-center text-center">
                    <p className="text-5xl font-bold text-primary">6+</p>
                    <p className="text-sm text-muted-foreground mt-1">Years Experience</p>
                </div>
                 <div className="flex flex-col items-center text-center">
                    <Award className="w-10 h-10 text-primary mb-2"/>
                    <p className="font-semibold">GenAI Hackathon Winner</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Current Focus</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <p className="text-sm text-muted-foreground">
                    Transitioning to Product Management, combining analytical expertise with user-centric design principles.
                </p>
                <Button asChild>
                    <Link href="/experience">View Experience <ArrowRight className="ml-2 h-4 w-4"/></Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Outside Work Section */}
      <section className="pt-8 pb-16 md:pb-24 bg-background">
        <div className="container">
          <div className="flex justify-center items-center gap-3 mb-12">
            <Heart className="w-8 h-8 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-center">Outside Work</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {interests.map((interest) => (
              <Card key={interest.title} className="text-center">
                <CardContent className="pt-6">
                  <div className="mb-4 bg-primary/10 border border-primary/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto">
                    <interest.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold">{interest.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2">{interest.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
