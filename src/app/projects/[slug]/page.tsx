import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PROJECTS_DATA } from '@/lib/constants';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowLeft, ArrowUpRight, BarChart, CheckCircle, Lightbulb, Search, Target, Users } from 'lucide-react';
import { CtaSection } from '@/components/cta-section';

type ProjectPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return PROJECTS_DATA.map(project => ({
    slug: project.slug,
  }));
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = params;
  const project = PROJECTS_DATA.find(p => p.slug === slug);

  if (!project || !project.details) {
    notFound();
  }

  const { title, category, duration, details } = project;
  const { subtitle, challenge, briefDescription, summary, skillsDemonstrated, toolsUsed, accordion, discoveries, recommendations, metrics, tradeoffs, ctaUrl } = details;

  return (
    <>
      {/* Breadcrumb and Header */}
      <section className="pt-16 md:pt-24">
        <div className="container">
          <div className="mb-8 flex justify-between items-center">
            <div className="text-sm text-muted-foreground">
                <Link href="/" className="hover:text-primary">Home</Link>
                {' / '}
                <Link href="/projects" className="hover:text-primary">Projects</Link>
                {' / '}
                <span className="text-foreground">{title}</span>
            </div>
            <Button variant="ghost" asChild>
              <a href={ctaUrl} target="_blank" rel="noopener noreferrer">
                <ArrowUpRight className="mr-2 h-4 w-4" />
                View Live Project
              </a>
            </Button>
          </div>
          <div className="text-center">
            <Badge>{category}</Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mt-4">{title}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{duration}</p>
          </div>
        </div>
      </section>

      {/* Project Logo */}
      <section className="py-8">
        <div className="container flex justify-center">
          <Card className="max-w-sm text-center p-8">
              <div className="mx-auto bg-primary/10 rounded-lg w-16 h-16 flex items-center justify-center mb-4">
                  <Search className="w-8 h-8 text-primary"/>
              </div>
              <h2 className="text-2xl font-bold">Perplexity.ai</h2>
              <p className="text-muted-foreground">{subtitle}</p>
          </Card>
        </div>
      </section>

      {/* Project Details & Challenge */}
      <section className="py-12">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
                <CardHeader className='flex-row items-center gap-4'>
                    <Search className="w-6 h-6 text-primary"/>
                    <CardTitle>Project Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <h3 className="font-semibold mb-2">Category</h3>
                        <Badge>{category}</Badge>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-2">Summary</h3>
                        <p className="text-sm text-muted-foreground">{summary}</p>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-2">Duration</h3>
                        <p className="text-sm text-muted-foreground">{duration}</p>
                    </div>
                     <div>
                        <h3 className="font-semibold mb-2">Skills Demonstrated</h3>
                        <div className="flex flex-wrap gap-2">
                            {skillsDemonstrated.map(skill => <Badge key={skill} variant="outline">{skill}</Badge>)}
                        </div>
                    </div>
                     <div>
                        <h3 className="font-semibold mb-2">Tools Used</h3>
                        <div className="flex flex-wrap gap-2">
                            {toolsUsed.map(tool => <Badge key={tool} variant="outline">{tool}</Badge>)}
                        </div>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className='flex-row items-center gap-4'>
                    <Lightbulb className="w-6 h-6 text-primary"/>
                    <CardTitle>Project Challenge</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                     <div>
                        <h3 className="font-semibold text-primary mb-2">Main Question</h3>
                        <p className="text-sm text-foreground">{challenge}</p>
                    </div>
                    <div>
                        <h3 className="font-semibold text-primary mb-2">Brief Description</h3>
                        <p className="text-sm text-muted-foreground">{briefDescription}</p>
                    </div>
                </CardContent>
            </Card>
        </div>
      </section>

      {/* Accordion Details */}
      <section className="py-12">
        <div className="container max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tighter mb-8 text-center">Project Breakdown</h2>
          <Accordion type="single" collapsible className="w-full" defaultValue={accordion[0].title}>
            {accordion.map(item => (
              <AccordionItem value={item.title} key={item.title}>
                <AccordionTrigger className="text-lg">{item.title}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {item.content}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Discoveries */}
      <section className="py-16 md:py-24 bg-card/50">
        <div className="container">
          <h2 className="text-3xl font-bold tracking-tighter mb-12 text-center">Key Discoveries</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {discoveries.map(discovery => (
              <Card key={discovery.title}>
                <CardHeader className='flex-row items-center gap-4'>
                    {discovery.title === "User Insights" && <Users className="w-8 h-8 text-primary"/>}
                    {discovery.title === "Product Strengths" && <CheckCircle className="w-8 h-8 text-primary"/>}
                    {discovery.title === "Growth Opportunities" && <Lightbulb className="w-8 h-8 text-primary"/>}
                    <CardTitle>{discovery.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                    {discovery.items.map(item => <li key={item}>{item}</li>)}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recommendations */}
       <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-3xl font-bold tracking-tighter mb-12 text-center">Strategic Recommendations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recommendations.map(rec => (
              <Card key={rec.title}>
                <CardHeader>
                  <CardTitle>{rec.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{rec.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>


      {/* Metrics */}
      <section className="py-16 md:py-24 bg-card/50">
        <div className="container">
            <h2 className="text-3xl font-bold tracking-tighter mb-12 text-center">Measuring Impact</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                    <CardHeader className="flex-row items-center gap-4">
                        <Target className="w-8 h-8 text-primary" />
                        <CardTitle>Primary Metrics</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                            {metrics.primary.map(metric => <li key={metric}>{metric}</li>)}
                        </ul>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex-row items-center gap-4">
                        <BarChart className="w-8 h-8 text-primary" />
                        <CardTitle>Secondary Metrics</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                            {metrics.secondary.map(metric => <li key={metric}>{metric}</li>)}
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
      </section>
      
      {/* Full Case Study CTA */}
      <section className="py-20 text-center">
        <div className="container">
          <div className="mb-8">
            <Button variant="ghost" asChild>
              <Link href="/projects">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Projects
              </Link>
            </Button>
          </div>
          <h2 className="text-3xl font-bold tracking-tighter mb-4">Explore the Full Case Study</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">For a complete walkthrough of the process, research, and high-fidelity designs, view the full presentation.</p>
          <Button size="lg" asChild>
            <a href={ctaUrl} target="_blank" rel="noopener noreferrer">
              View on Pitch.com <ArrowUpRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </section>

      <CtaSection 
        title="Have a similar challenge?"
        description="I'm passionate about tackling complex problems. If you have a project in mind, let's discuss how we can create something impactful together."
      />
    </>
  );
}
