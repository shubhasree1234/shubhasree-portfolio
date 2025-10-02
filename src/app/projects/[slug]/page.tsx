import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PROJECTS_DATA } from '@/lib/constants';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowLeft, ArrowUpRight, BarChart, CheckCircle, Lightbulb, Search, Target, Users, AlertTriangle, Rocket, DraftingCompass, BarChart3, TrendingUp, Info, MapIcon, Trophy, BrainCircuit, Bot, Clock, BookOpen, FileText } from 'lucide-react';
import { CtaSection } from '@/components/cta-section';
import type { AccordionItemData } from '@/lib/types';
import { cn } from '@/lib/utils';
import Image from 'next/image';

type ProjectPageProps = {
  params: {
    slug: string;
  };
};

const iconMap: Record<AccordionItemData['icon'], React.ElementType> = {
  Search,
  Users,
  AlertTriangle,
  Rocket,
  DraftingCompass,
  BarChart3,
  Map: MapIcon,
  Lightbulb,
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

  if (project.slug !== 'perplexity-ai-case-study') {
    // Fallback for other project pages that might still use the old structure
    // This can be removed once all project pages are updated.
    return <OldProjectPage project={project} />;
  }


  const { title, category, duration, details } = project;
  const { subtitle, challenge, briefDescription, summary, skillsDemonstrated, toolsUsed, accordion, discoveries, recommendations, metrics, tradeoffs, ctaUrl } = details;

  const isReachify = slug === 'reachifyme-gtm-strategy';

  return (
    <>
      {/* Breadcrumb and Header */}
      <section className="pt-8">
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
              <Link href="/projects">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Projects
              </Link>
            </Button>
          </div>
          <div className="text-center">
            {isReachify && (
              <Badge className='bg-amber-500 text-black mb-4'>
                <Trophy className='w-4 h-4 mr-2'/> 🏆 WINNER
              </Badge>
            )}
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mt-4">{title}</h1>
          </div>
        </div>
      </section>

      {/* Project Logo/Image */}
      <section className="py-4">
        <div className="container flex justify-center">
            {isReachify ? (
                 <Image src="/reachifyme_hero.png" alt="ReachifyMe Screenshot" width={800} height={450} className="rounded-lg shadow-lg border-2 border-border" />
            ) : (
                <Card className="max-w-sm text-center p-8">
                    <div className="mx-auto bg-primary/10 rounded-lg w-16 h-16 flex items-center justify-center mb-4">
                        <Search className="w-8 h-8 text-primary"/>
                    </div>
                    <h2 className="text-2xl font-bold">Perplexity.ai</h2>
                    <p className="text-muted-foreground">{subtitle}</p>
                </Card>
            )}
        </div>
      </section>

      {/* Project Overview */}
      <section className="py-16">
        <div className="container">
          <div className='flex items-center gap-3 mb-8'>
              <Target className="w-8 h-8 text-primary"/>
              <h2 className="text-3xl font-bold tracking-tighter">Project Overview</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-primary" />
                    Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{summary}</p>
                </CardContent>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BrainCircuit className="w-6 h-6 text-primary" />
                    Skills Demonstrated
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skillsDemonstrated.map(skill => <Badge key={skill} variant="outline">{skill}</Badge>)}
                  </div>
                </CardContent>
              </Card>

            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-6 h-6 text-primary" />
                    Category
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge variant={category === 'Hackathon' ? 'default' : 'secondary'} className={cn(isReachify && 'bg-amber-500 text-black')}>
                      {isReachify && <Trophy className='w-3 h-3 mr-1'/>} {category}
                  </Badge>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-6 h-6 text-primary" />
                    Duration
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{duration}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bot className="w-6 h-6 text-primary" />
                    Tools Used
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {toolsUsed.map(tool => <Badge key={tool} variant="outline">{tool}</Badge>)}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Project Challenge */}
       <section className="pb-16">
        <div className="container">
            <div className='flex items-center gap-3 mb-8'>
                <Lightbulb className="w-8 h-8 text-primary"/>
                <h2 className="text-3xl font-bold tracking-tighter">Project Challenge</h2>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-3">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Lightbulb className="w-6 h-6 text-primary"/>
                        Main Question
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-lg text-foreground italic">{challenge}</p>
                    </CardContent>
                </Card>
                 <Card className="lg:col-span-3">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <FileText className="w-6 h-6 text-primary"/>
                        Brief Description
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">{briefDescription}</p>
                    </CardContent>
                </Card>
             </div>
        </div>
      </section>

      {/* My Approach Section */}
      <section className="py-4">
        <div className="container mx-auto">
          <div className='flex items-center gap-3 mb-8'>
            <Rocket className="w-6 h-6 text-primary"/>
            <h2 className="text-3xl font-bold tracking-tighter">My Approach</h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {accordion.map((item, index) => {
              const Icon = iconMap[item.icon];
              return (
                <AccordionItem value={`item-${index}`} key={item.title} className="bg-card border rounded-lg mb-4">
                  <AccordionTrigger className="p-6 text-left hover:no-underline">
                    <div className="flex items-center gap-4">
                      <Icon className="w-6 h-6 text-primary" />
                      <div>
                        <h4 className="font-semibold text-lg text-card-foreground">{item.title}</h4>
                        <p className="text-sm text-muted-foreground font-normal">{item.subtitle}</p>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 pt-0">
                    <div className="border-l-2 border-primary pl-6 ml-3">
                      <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                        {item.content}
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              )
            })}
          </Accordion>
        </div>
      </section>

      {/* Discoveries */}
      <section className="py-4 bg-background">
        <div className="container">
          <div className="flex items-center gap-3 mb-12">
            <TrendingUp className="w-8 h-8 text-primary"/>
            <h2 className="text-3xl font-bold tracking-tighter">What I Discovered</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {discoveries.map(discovery => (
              <Card key={discovery.title} className="bg-card/50">
                <CardHeader>
                    <CardTitle>{discovery.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {discovery.points.map(point => (
                    <div key={point.title}>
                      <h4 className="font-semibold text-foreground mb-1">{point.title}</h4>
                      <p className="text-sm text-muted-foreground whitespace-pre-line">{point.description}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recommendations */}
       <section className="py-4">
        <div className="container">
          <div className='flex items-center gap-3 mb-12'>
            <Rocket className="w-8 h-8 text-primary"/>
            <h2 className="text-3xl font-bold tracking-tighter">Strategic Recommendations</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recommendations.map(rec => (
              <Card key={rec.title} className="flex flex-col">
                <CardHeader>
                  <p className="text-sm text-muted-foreground">{rec.type}</p>
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-xl pt-2">{rec.title}</CardTitle>
                  </div>
                   <div className="flex gap-2 pt-2">
                    {rec.tags.map(tag => (
                      <Badge key={tag} variant={tag.includes('High') ? 'default' : tag.includes('Medium') ? 'secondary' : 'outline' } 
                         className={cn({
                            'bg-green-500/20 text-green-300 border-green-500/50': tag.includes('High Impact'),
                            'bg-yellow-500/20 text-yellow-300 border-yellow-500/50': tag.includes('Medium') || tag.includes('High Effort'),
                         })}>
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                <CardContent className="flex-grow space-y-4">
                    <div>
                        <h4 className='font-semibold text-primary'>Problem Addressed</h4>
                        <p className='text-sm text-muted-foreground'>{rec.problem}</p>
                    </div>
                    <div>
                        <h4 className='font-semibold text-primary'>Proposed Solution</h4>
                        <p className='text-sm text-muted-foreground'>{rec.solution}</p>
                    </div>
                    <div>
                        <h4 className='font-semibold text-primary'>Expected Impact</h4>
                        <p className='text-sm text-muted-foreground'>{rec.impact}</p>
                    </div>
                    <div>
                        <h4 className='font-semibold text-primary'>{rec.extra.type}</h4>
                        <p className='text-sm text-muted-foreground'>{rec.extra.value}</p>
                    </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-4 bg-card/50">
        <div className="container">
            <div className='flex items-center gap-3 mb-12'>
              <BarChart3 className="w-8 h-8 text-primary"/>
              <h2 className="text-3xl font-bold tracking-tighter">Measuring Impact</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Primary Metrics</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {metrics.primary.map(metric => (
                        <div key={metric.title} className='space-y-2'>
                          <div className='flex justify-between items-center'>
                            <h4 className='font-semibold'>{metric.title}</h4>
                            <Badge variant="secondary">{metric.value}</Badge>
                          </div>
                          <p className='text-sm text-muted-foreground'>{metric.details}</p>
                           {metric.subValue && <p className='text-xs text-muted-foreground/80'>{metric.subValue}</p>}
                        </div>
                      ))}
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Secondary Metrics</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {metrics.secondary.map(metric => (
                        <div key={metric.title} className='space-y-2'>
                          <div className='flex justify-between items-center'>
                            <h4 className='font-semibold'>{metric.title}</h4>
                            <Badge variant="outline">{metric.value}</Badge>
                          </div>
                          <p className='text-sm text-muted-foreground'>{metric.details}</p>
                          {metric.subValue && <p className='text-xs text-muted-foreground/80'>{metric.subValue}</p>}
                        </div>
                      ))}
                    </CardContent>
                </Card>
            </div>
        </div>
      </section>

      {/* Considerations & Trade-offs */}
      <section className="py-4">
        <div className="container">
          <div className="flex items-center gap-3 mb-12">
            <Info className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-bold tracking-tighter">Considerations &amp; Trade-offs</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {tradeoffs.map(tradeoff => (
              <Card key={tradeoff.title}>
                <CardHeader className="flex-row items-center gap-3">
                  <AlertTriangle className="w-6 h-6 text-primary" />
                  <CardTitle className="text-xl">{tradeoff.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Potential Pitfall</h4>
                    <p className="text-sm text-muted-foreground">{tradeoff.pitfall}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Mitigation Strategy</h4>
                    <p className="text-sm text-muted-foreground">{tradeoff.mitigation}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Full Case Study CTA */}
      <section className="py-20 text-center">
        <div className="container">
          <div className="mb-8">
          </div>
          <h2 className="text-3xl font-bold tracking-tighter mb-4">Explore the Full Case Study</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">For a complete walkthrough of the process, research, and high-fidelity designs, view the full presentation.</p>
          <Button size="lg" asChild>
            <a href={ctaUrl} target="_blank" rel="noopener noreferrer">
              View on {isReachify ? 'Canva.com' : 'Pitch.com'} <ArrowUpRight className="ml-2 h-4 w-4" />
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

// This is a temporary component to render other project pages until they are updated.
function OldProjectPage({ project }: { project: any }) {
    const { slug } = project;
    const { title, category, duration, details } = project;
    const { subtitle, challenge, briefDescription, summary, skillsDemonstrated, toolsUsed, accordion, discoveries, recommendations, metrics, tradeoffs, ctaUrl } = details;
    const isReachify = slug === 'reachifyme-gtm-strategy';

    return (
        <>
      {/* Breadcrumb and Header */}
      <section className="pt-8">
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
              <Link href="/projects">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Projects
              </Link>
            </Button>
          </div>
          <div className="text-center">
            {isReachify && (
              <Badge className='bg-amber-500 text-black mb-4'>
                <Trophy className='w-4 h-4 mr-2'/> 🏆 WINNER
              </Badge>
            )}
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mt-4">{title}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{duration}</p>
          </div>
        </div>
      </section>

      {/* Project Logo/Image */}
      <section className="py-4">
        <div className="container flex justify-center">
            {isReachify ? (
                 <Image src="/reachifyme_hero.png" alt="ReachifyMe Screenshot" width={800} height={450} className="rounded-lg shadow-lg border-2 border-border" />
            ) : (
                <Card className="max-w-sm text-center p-8">
                    <div className="mx-auto bg-primary/10 rounded-lg w-16 h-16 flex items-center justify-center mb-4">
                        <Search className="w-8 h-8 text-primary"/>
                    </div>
                    <h2 className="text-2xl font-bold">Perplexity.ai</h2>
                    <p className="text-muted-foreground">{subtitle}</p>
                </Card>
            )}
        </div>
      </section>

      {/* Project Overview */}
      <section className="py-16">
        <div className="container">
          <div className='flex items-center gap-3 mb-8'>
              <Target className="w-8 h-8 text-primary"/>
              <h2 className="text-3xl font-bold tracking-tighter">Project Overview</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-2 space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-primary" />
                    Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{summary}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BrainCircuit className="w-6 h-6 text-primary" />
                    Skills Demonstrated
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skillsDemonstrated.map((skill:string) => <Badge key={skill} variant="outline">{skill}</Badge>)}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-6 h-6 text-primary" />
                    Category
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge variant={category === 'Hackathon' ? 'default' : 'secondary'} className={cn(isReachify && 'bg-amber-500 text-black')}>
                      {isReachify && <Trophy className='w-3 h-3 mr-1'/>} {category}
                  </Badge>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-6 h-6 text-primary" />
                    Duration
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{duration}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bot className="w-6 h-6 text-primary" />
                    Tools Used
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {toolsUsed.map((tool:string) => <Badge key={tool} variant="outline">{tool}</Badge>)}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Project Challenge */}
       <section className="pb-16">
        <div className="container">
            <div className='flex items-center gap-3 mb-8'>
                <Lightbulb className="w-8 h-8 text-primary"/>
                <h2 className="text-3xl font-bold tracking-tighter">Project Challenge</h2>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-3">
                    <CardHeader><CardTitle>Main Question</CardTitle></CardHeader>
                    <CardContent>
                        <p className="text-lg text-foreground font-semibold">{challenge}</p>
                    </CardContent>
                </Card>
                 <Card className="lg:col-span-3">
                    <CardHeader><CardTitle>Brief Description</CardTitle></CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">{briefDescription}</p>
                    </CardContent>
                </Card>
             </div>
        </div>
      </section>

      {/* Accordion Details */}
      <section className="py-4">
        <div className="container mx-auto">
          <div className='flex items-center gap-3 mb-8'>
            <Rocket className="w-6 h-6 text-primary"/>
            <h2 className="text-3xl font-bold tracking-tighter">My Approach</h2>
          </div>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {accordion.map((item: AccordionItemData) => {
                const Icon = iconMap[item.icon];
                return (
                    <AccordionItem value={item.title} key={item.title} className="bg-card border-none rounded-lg">
                        <AccordionTrigger className="p-6 text-left hover:no-underline">
                          <div className="flex items-center gap-4">
                            <Icon className="w-6 h-6 text-primary" />
                            <div>
                                <h4 className="font-semibold text-lg text-card-foreground">{item.title}</h4>
                                <p className="text-sm text-muted-foreground font-normal">{item.subtitle}</p>
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6 pt-0">
                          <div className="border-l-2 border-primary pl-6 ml-3">
                            <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                                {item.content}
                            </p>
                          </div>
                        </AccordionContent>
                    </AccordionItem>
                )
            })}
          </Accordion>
        </div>
      </section>

      {/* Discoveries */}
      <section className="py-4 bg-background">
        <div className="container">
          <div className="flex items-center gap-3 mb-12">
            <TrendingUp className="w-8 h-8 text-primary"/>
            <h2 className="text-3xl font-bold tracking-tighter">What I Discovered</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {discoveries.map((discovery: any) => (
              <Card key={discovery.title} className="bg-card/50">
                <CardHeader>
                    <CardTitle>{discovery.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {discovery.points.map((point: any) => (
                    <div key={point.title}>
                      <h4 className="font-semibold text-foreground mb-1">{point.title}</h4>
                      <p className="text-sm text-muted-foreground whitespace-pre-line">{point.description}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recommendations */}
       <section className="py-4">
        <div className="container">
          <div className='flex items-center gap-3 mb-12'>
            <Rocket className="w-8 h-8 text-primary"/>
            <h2 className="text-3xl font-bold tracking-tighter">Strategic Recommendations</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recommendations.map((rec: any) => (
              <Card key={rec.title} className="flex flex-col">
                <CardHeader>
                  <p className="text-sm text-muted-foreground">{rec.type}</p>
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-xl pt-2">{rec.title}</CardTitle>
                  </div>
                   <div className="flex gap-2 pt-2">
                    {rec.tags.map((tag: any) => (
                      <Badge key={tag} variant={tag.includes('High') ? 'default' : tag.includes('Medium') ? 'secondary' : 'outline' } 
                         className={cn({
                            'bg-green-500/20 text-green-300 border-green-500/50': tag.includes('High Impact'),
                            'bg-yellow-500/20 text-yellow-300 border-yellow-500/50': tag.includes('Medium') || tag.includes('High Effort'),
                         })}>
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                <CardContent className="flex-grow space-y-4">
                    <div>
                        <h4 className='font-semibold text-primary'>Problem Addressed</h4>
                        <p className='text-sm text-muted-foreground'>{rec.problem}</p>
                    </div>
                    <div>
                        <h4 className='font-semibold text-primary'>Proposed Solution</h4>
                        <p className='text-sm text-muted-foreground'>{rec.solution}</p>
                    </div>
                    <div>
                        <h4 className='font-semibold text-primary'>Expected Impact</h4>
                        <p className='text-sm text-muted-foreground'>{rec.impact}</p>
                    </div>
                    <div>
                        <h4 className='font-semibold text-primary'>{rec.extra.type}</h4>
                        <p className='text-sm text-muted-foreground'>{rec.extra.value}</p>
                    </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-4 bg-card/50">
        <div className="container">
            <div className='flex items-center gap-3 mb-12'>
              <BarChart3 className="w-8 h-8 text-primary"/>
              <h2 className="text-3xl font-bold tracking-tighter">Measuring Impact</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Primary Metrics</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {metrics.primary.map((metric: any) => (
                        <div key={metric.title} className='space-y-2'>
                          <div className='flex justify-between items-center'>
                            <h4 className='font-semibold'>{metric.title}</h4>
                            <Badge variant="secondary">{metric.value}</Badge>
                          </div>
                          <p className='text-sm text-muted-foreground'>{metric.details}</p>
                           {metric.subValue && <p className='text-xs text-muted-foreground/80'>{metric.subValue}</p>}
                        </div>
                      ))}
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Secondary Metrics</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {metrics.secondary.map((metric: any) => (
                        <div key={metric.title} className='space-y-2'>
                          <div className='flex justify-between items-center'>
                            <h4 className='font-semibold'>{metric.title}</h4>
                            <Badge variant="outline">{metric.value}</Badge>
                          </div>
                          <p className='text-sm text-muted-foreground'>{metric.details}</p>
                          {metric.subValue && <p className='text-xs text-muted-foreground/80'>{metric.subValue}</p>}
                        </div>
                      ))}
                    </CardContent>
                </Card>
            </div>
        </div>
      </section>

      {/* Considerations & Trade-offs */}
      <section className="py-4">
        <div className="container">
          <div className="flex items-center gap-3 mb-12">
            <Info className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-bold tracking-tighter">Considerations &amp; Trade-offs</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {tradeoffs.map((tradeoff: any) => (
              <Card key={tradeoff.title}>
                <CardHeader className="flex-row items-center gap-3">
                  <AlertTriangle className="w-6 h-6 text-primary" />
                  <CardTitle className="text-xl">{tradeoff.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Potential Pitfall</h4>
                    <p className="text-sm text-muted-foreground">{tradeoff.pitfall}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Mitigation Strategy</h4>
                    <p className="text-sm text-muted-foreground">{tradeoff.mitigation}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Full Case Study CTA */}
      <section className="py-20 text-center">
        <div className="container">
          <div className="mb-8">
          </div>
          <h2 className="text-3xl font-bold tracking-tighter mb-4">Explore the Full Case Study</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">For a complete walkthrough of the process, research, and high-fidelity designs, view the full presentation.</p>
          <Button size="lg" asChild>
            <a href={ctaUrl} target="_blank" rel="noopener noreferrer">
              View on {isReachify ? 'Canva.com' : 'Pitch.com'} <ArrowUpRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </section>

      <CtaSection 
        title="Have a similar challenge?"
        description="I'm passionate about tackling complex problems. If you have a project in mind, let's discuss how we can create something impactful together."
      />
    </>
    )
}
    

    






