
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PROJECTS_DATA } from '@/lib/constants';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowLeft, ArrowUpRight, Lightbulb, Search, Target, Users, AlertTriangle, Rocket, DraftingCompass, BarChart3, TrendingUp, Info, MapIcon, Trophy, CheckCircle, FileText, BarChart2, Check, Circle, UserCheck, Video, Figma, Briefcase, BookOpen, Clock, Bot, BrainCircuit, Building2, ListChecks } from 'lucide-react';
import { CtaSection } from '@/components/cta-section';
import type { AccordionItemData } from '@/lib/types';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import ReactMarkdown from 'react-markdown';

const iconMap: Record<string, React.ElementType> = {
  Search,
  Users,
  AlertTriangle,
  Rocket,
  DraftingCompass,
  BarChart3,
  Map: MapIcon,
  Lightbulb,
  Target,
};

export default function ProjectPage() {
  const slug = 'langys-analytics-dashboard';
  const project = PROJECTS_DATA.find(p => p.slug === slug);

  if (!project || !project.details) {
    notFound();
  }

  const { title, category, duration, details } = project;
  const {
    subtitle,
    challenge,
    briefDescription,
    summary,
    skillsDemonstrated,
    toolsUsed,
    accordion,
    discoveries,
    clientContext,
    productContext,
    whenBrandsApproach,
    projectDeliverables,
    keyMetricsDefined,
    dashboardDeliverables,
    outcomeAndImpact,
    methodologyOverview,
    externalLinks,
    ctaUrl
  } = details;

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
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mt-4">{title}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
          </div>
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
            <div className="lg:col-span-2 space-y-8 flex flex-col">
              <Card className="flex-1 flex flex-col">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-primary" />
                    Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <ReactMarkdown className="text-sm text-muted-foreground whitespace-pre-line">{summary}</ReactMarkdown>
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
                    {skillsDemonstrated.map(skill => <Badge key={skill} variant="outline">{skill}</Badge>)}
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="space-y-8 flex flex-col">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-6 h-6 text-primary" />
                    Category
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge variant={'secondary'}>{category}</Badge>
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
          <div className="space-y-8">
            <Card>
                <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Lightbulb className="w-6 h-6 text-primary"/>
                        Main Question
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-lg text-foreground font-semibold">{challenge}</p>
                </CardContent>
            </Card>
              <Card>
                <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <FileText className="w-6 h-6 text-primary"/>
                        Brief Description
                      </CardTitle>
                </CardHeader>
                <CardContent>
                    <ReactMarkdown className="text-sm text-muted-foreground whitespace-pre-line">{briefDescription}</ReactMarkdown>
                </CardContent>
            </Card>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {clientContext && (
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Building2 className="w-6 h-6 text-primary"/>
                            Client Context - Langy's
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ReactMarkdown className="text-sm text-muted-foreground whitespace-pre-line">{clientContext}</ReactMarkdown>
                    </CardContent>
                </Card>
            )}
            {productContext && (
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BarChart2 className="w-6 h-6 text-primary"/>
                            Product Context - Zomato Analytica
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ReactMarkdown className="text-sm text-muted-foreground whitespace-pre-line">{productContext}</ReactMarkdown>
                    </CardContent>
                </Card>
            )}
            {whenBrandsApproach && (
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <ListChecks className="w-6 h-6 text-primary"/>
                            Use Cases
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                          <ReactMarkdown className="text-sm text-muted-foreground whitespace-pre-line">{whenBrandsApproach}</ReactMarkdown>
                    </CardContent>
                </Card>
            )}
            </div>
              {projectDeliverables && (
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Briefcase className="w-6 h-6 text-primary"/>
                            Deliverables
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">{projectDeliverables}</p>
                    </CardContent>
                </Card>
            )}
          </div>
        </div>
      </section>
      
      {/* Accordion Details */}
      <section className="py-16 bg-card/50">
        <div className="container">
          <div className='flex items-center gap-3 mb-8'>
            <Rocket className="w-6 h-6 text-primary"/>
            <h2 className="text-3xl font-bold tracking-tighter">My Approach</h2>
          </div>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {accordion.map(item => {
                const Icon = iconMap[item.icon];
                return (
                    <AccordionItem value={item.title} key={item.title} className="bg-background border-none rounded-lg">
                        <AccordionTrigger className="p-6 text-left hover:no-underline">
                          <div className="flex items-center gap-4">
                            {Icon && <Icon className="w-6 h-6 text-primary" />}
                            <div>
                                <h4 className="font-semibold text-lg text-card-foreground">{item.title}</h4>
                                <p className="text-sm text-muted-foreground font-normal">{item.subtitle}</p>
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6 pt-0">
                          <div className="border-l-2 border-primary pl-6 ml-3">
                            <ReactMarkdown className="text-muted-foreground leading-normal" components={{ul: ({...props}) => <ul className="list-disc list-inside space-y-1" {...props} />, p: ({...props}) => <p className="mb-2" {...props} />, h4: ({...props}) => <h4 className="font-semibold text-primary mb-2" {...props} />}} >
                                {item.content}
                            </ReactMarkdown>
                          </div>
                        </AccordionContent>
                    </AccordionItem>
                )
            })}
          </Accordion>
        </div>
      </section>

      {/* Discoveries */}
      <section className="py-16">
        <div className="container">
          <div className="flex items-center gap-3 mb-12">
            <TrendingUp className="w-8 h-8 text-primary"/>
            <h2 className="text-3xl font-bold tracking-tighter">What I Discovered</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {discoveries.map(discovery => (
              <Card key={discovery.title}>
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

      {/* Key Metrics Defined */}
      {keyMetricsDefined && (
        <section className="py-16 bg-card/50">
          <div className="container">
            <div className='flex items-center gap-3 mb-12'>
              <BarChart2 className="w-8 h-8 text-primary"/>
              <h2 className="text-3xl font-bold tracking-tighter">Key Metrics Defined</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {Object.values(keyMetricsDefined).map((category: any) => (
                <Card key={category.title}>
                  <CardHeader><CardTitle>{category.title}</CardTitle></CardHeader>
                  <CardContent className="space-y-4">
                    {category.metrics.map((metric: any) => (
                      <div key={metric.title}>
                        <h4 className="font-semibold text-primary mb-2">{metric.title}</h4>
                        <ul className="list-disc list-inside text-sm text-muted-foreground">
                          {metric.items.map((item: string) => <li key={item}>{item}</li>)}
                        </ul>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Dashboard Deliverables */}
      {dashboardDeliverables && (
        <section className="py-16">
          <div className="container">
            <div className='flex items-center gap-3 mb-12'>
              <Briefcase className="w-8 h-8 text-primary"/>
              <h2 className="text-3xl font-bold tracking-tighter">Dashboard Deliverables</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {dashboardDeliverables.map(deliverable => (
                <Card key={deliverable.title}>
                  <CardHeader><CardTitle>{deliverable.title}</CardTitle></CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-primary mb-2">Key KPIs</h4>
                      <ul className="list-disc list-inside text-sm text-muted-foreground">
                        {deliverable.kpis.map(kpi => <li key={kpi}>{kpi}</li>)}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary mb-2">Visual Components</h4>
                      <ul className="list-disc list-inside text-sm text-muted-foreground">
                        {deliverable.visuals.map(visual => <li key={visual}>{visual}</li>)}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}
      
      {/* Outcome & Business Impact */}
      {outcomeAndImpact && (
        <section className="py-16 bg-card/50">
          <div className="container">
            <div className='flex items-center gap-3 mb-12'>
              <Trophy className="w-8 h-8 text-primary"/>
              <h2 className="text-3xl font-bold tracking-tighter">Outcome & Business Impact</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Card className="lg:col-span-1">
                <CardHeader><CardTitle>Project Deliverables</CardTitle></CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2">
                    {outcomeAndImpact.deliverables.map(item => <li key={item}>{item}</li>)}
                  </ul>
                </CardContent>
              </Card>
              <Card className="lg:col-span-2">
                <CardHeader><CardTitle>Business Impact for Langy's</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  {outcomeAndImpact.impact.langys.points.map(point => (
                    <div key={point.title}>
                      <h4 className="font-semibold text-primary mb-2">{point.title}</h4>
                      <p className="text-sm text-muted-foreground">{point.description}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
              <Card className="lg:col-span-3">
                 <CardHeader><CardTitle>Impact for Zomato Analytica</CardTitle></CardHeader>
                <CardContent className="space-y-4 md:columns-2">
                   {outcomeAndImpact.impact.zomato.points.map(point => (
                    <div key={point.title} className="break-inside-avoid">
                      <h4 className="font-semibold text-primary mb-2">{point.title}</h4>
                      <p className="text-sm text-muted-foreground">{point.description}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* Methodology Overview */}
      {methodologyOverview && (
        <section className="py-16">
          <div className="container">
            <div className='flex items-center gap-3 mb-12'>
              <FileText className="w-8 h-8 text-primary"/>
              <h2 className="text-3xl font-bold tracking-tighter">Methodology Overview</h2>
            </div>
            <Card>
              <CardHeader><CardTitle>Complete Project Process</CardTitle></CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{methodologyOverview.process}</p>
              </CardContent>
            </Card>
            <div className="grid md:grid-cols-2 gap-8 mt-8">
              {methodologyOverview.analyticalFramework && (
                <Card>
                  <CardHeader><CardTitle>{methodologyOverview.analyticalFramework.title}</CardTitle></CardHeader>
                  <CardContent className="space-y-4">
                    {methodologyOverview.analyticalFramework.points.map(point => (
                      <div key={point.title}>
                        <h4 className="font-semibold text-primary mb-2">{point.title}</h4>
                        <ul className="list-disc list-inside text-sm text-muted-foreground">
                          {point.items.map(item => <li key={item}>{item}</li>)}
                        </ul>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}
               {methodologyOverview.toolsAndTech && (
                <Card>
                  <CardHeader><CardTitle>{methodologyOverview.toolsAndTech.title}</CardTitle></CardHeader>
                  <CardContent className="space-y-4">
                    {methodologyOverview.toolsAndTech.tools.map(tool => (
                      <div key={tool.name}>
                        <h4 className="font-semibold text-primary mb-2">{tool.name}</h4>
                        <p className="text-sm text-muted-foreground">{tool.description}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </section>
      )}

      {/* External Links */}
      {externalLinks && (
        <section className="py-20 text-center">
            <div className="container">
            <h2 className="text-3xl font-bold tracking-tighter mb-4">{externalLinks.title}</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">{externalLinks.description}</p>
            <Button size="lg" asChild>
                <a href={externalLinks.url} target="_blank" rel="noopener noreferrer">
                View on Pitch.com <ArrowUpRight className="ml-2 h-4 w-4" />
                </a>
            </Button>
            {externalLinks.includes && (
                <div className="mt-8 text-sm text-muted-foreground">
                    <p className="font-semibold mb-2">Includes:</p>
                    <ul className="flex justify-center gap-4 flex-wrap">
                        {externalLinks.includes.map(item => <li key={item}><Badge variant="secondary">{item}</Badge></li>)}
                    </ul>
                </div>
            )}
            {externalLinks.feedbackEmail && (
                <p className="mt-8 text-sm text-muted-foreground">
                    For questions or feedback, contact: <a href={`mailto:${externalLinks.feedbackEmail}`} className="text-primary hover:underline">{externalLinks.feedbackEmail}</a>
                </p>
            )}
            </div>
        </section>
      )}

      <CtaSection 
        title="Have a similar challenge?"
        description="I'm passionate about tackling complex problems. If you have a project in mind, let's discuss how we can create something impactful together."
      />
    </>
  );
}
