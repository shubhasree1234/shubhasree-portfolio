
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PROJECTS_DATA } from '@/lib/constants';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowLeft, ArrowUpRight, Lightbulb, Search, Target, Users, AlertTriangle, Rocket, DraftingCompass, BarChart3, TrendingUp, Info, MapIcon, Trophy, CheckCircle, FileText, BarChart2, Check, Circle, UserCheck } from 'lucide-react';
import { CtaSection } from '@/components/cta-section';
import type { AccordionItemData, Persona } from '@/lib/types';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import ReactMarkdown from 'react-markdown';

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

export default function ProjectPage() {
  const slug = 'ai-note-taking-app';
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
    ctaUrl,
    researchContext,
    coreJTBD,
    researchFindings,
    targetPersonas,
    researchMethodology,
    problemPrioritization,
    customerJourneyMap,
    outcomeAndImpact,
    methodologyOverview,
    externalLinks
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

      {/* Project Details & Challenge */}
      <section className="py-16">
        <div className="container grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
                <Card className="h-full">
                    <CardHeader className='flex-row items-center gap-4'>
                        <Target className="w-6 h-6 text-primary"/>
                        <CardTitle>Project Details</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6 space-y-6">
                        <div>
                            <h3 className="font-semibold mb-2 text-primary">Category</h3>
                            <Badge variant={'secondary'}>{category}</Badge>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-2 text-primary">Summary</h3>
                            <ReactMarkdown className="text-sm text-muted-foreground whitespace-pre-line">{`Comprehensive user research study for building a next-generation AI-powered notetaker competing with Otter.ai and Fireflies.ai. Two primary research focus areas:
- To understand what users do for note-taking and what kind of major users actually takes notes
- To understand what problems users are facing while using AI Note-taking tools
As Founding Product Manager, conducted end-to-end user research combining quantitative surveys and qualitative interviews to uncover functional and emotional user needs.`}</ReactMarkdown>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-2 text-primary">Duration</h3>
                            <p className="text-sm text-muted-foreground">{duration}</p>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-2 text-primary">Skills Demonstrated</h3>
                            <div className="flex flex-wrap gap-2">
                                {skillsDemonstrated.map(skill => <Badge key={skill} variant="outline">{skill}</Badge>)}
                            </div>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-2 text-primary">Tools Used</h3>
                            <div className="flex flex-wrap gap-2">
                                {toolsUsed.map(tool => <Badge key={tool} variant="outline">{tool}</Badge>)}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-2">
                <Card className="h-full">
                    <CardHeader className='flex-row items-center gap-4'>
                        <Lightbulb className="w-6 h-6 text-primary"/>
                        <CardTitle>Project Challenge</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6 space-y-6">
                        <div>
                            <h3 className="font-semibold text-primary mb-2">Main Question</h3>
                            <p className="text-sm text-foreground">{challenge}</p>
                        </div>
                        <div>
                            <h3 className="font-semibold text-primary mb-2">Brief Description</h3>
                            <p className="text-sm text-muted-foreground">{briefDescription}</p>
                        </div>
                        {researchContext && (
                            <div>
                                <h3 className="font-semibold text-primary mb-2">Research Context</h3>
                                <ReactMarkdown className="text-sm text-muted-foreground whitespace-pre-line">{researchContext}</ReactMarkdown>
                            </div>
                        )}
                        {coreJTBD && (
                            <div>
                                <h3 className="font-semibold text-primary mb-2">Core JTBD (Job To Be Done)</h3>
                                <blockquote className="border-l-2 pl-4 italic text-muted-foreground text-sm">
                                    <ReactMarkdown className="whitespace-pre-line">{coreJTBD}</ReactMarkdown>
                                </blockquote>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
      </section>

      {/* Accordion Details */}
      <section className="py-16 bg-card/50">
        <div className="container mx-auto">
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
                            <ReactMarkdown className="text-muted-foreground leading-normal" components={{ ul: ({...props}) => <ul className="list-disc list-inside space-y-1" {...props} />, h4: ({...props}) => <h4 className="font-semibold text-primary mb-2" {...props} /> }}>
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

      {/* Research Findings */}
      {researchFindings && (
        <section className="py-16 bg-card/50">
            <div className="container">
                <div className='flex items-center gap-3 mb-12'>
                    <FileText className="w-8 h-8 text-primary"/>
                    <h2 className="text-3xl font-bold tracking-tighter">{researchFindings.title}</h2>
                </div>
                <p className="text-muted-foreground mb-8 text-center max-w-2xl mx-auto">{researchFindings.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {researchFindings.problems.map(problem => (
                        <Card key={problem.title}>
                            <CardHeader>
                                <CardTitle>{problem.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ReactMarkdown className="text-sm text-muted-foreground whitespace-pre-line">{problem.details}</ReactMarkdown>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
      )}

      {/* Target Personas */}
      {targetPersonas && (
        <section className="py-16">
          <div className="container">
            <div className='flex items-center gap-3 mb-12 justify-center'>
              <Users className="w-8 h-8 text-primary"/>
              <h2 className="text-3xl font-bold tracking-tighter">Target Personas</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {targetPersonas.map(persona => (
                <Card key={persona.name} className="flex flex-col">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <UserCheck className="w-8 h-8 text-primary"/>
                      <CardTitle>{persona.name}</CardTitle>
                    </div>
                    <p className="text-sm text-muted-foreground pt-2">{persona.demographics}</p>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-4">
                    <div>
                        <h4 className='font-semibold text-primary'>Current Behavior</h4>
                        <p className='text-sm text-muted-foreground'>{persona.currentBehavior}</p>
                    </div>
                    <div>
                        <h4 className='font-semibold text-primary'>Pain Points</h4>
                        <ul className="list-disc list-inside text-sm text-muted-foreground">
                            {persona.painPoints.map(p => <li key={p}>{p}</li>)}
                        </ul>
                    </div>
                    <div>
                        <h4 className='font-semibold text-primary'>Goals</h4>
                        <ul className="list-disc list-inside text-sm text-muted-foreground">
                            {persona.goals.map(g => <li key={g}>{g}</li>)}
                        </ul>
                    </div>
                     <div>
                        <h4 className='font-semibold text-primary'>Device Preference</h4>
                        <p className='text-sm text-muted-foreground'>{persona.devicePreference}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}
      
      {/* Research Methodology */}
      {researchMethodology && (
        <section className="py-16 bg-card/50">
          <div className="container">
            <div className='flex items-center gap-3 mb-12'>
              <Search className="w-8 h-8 text-primary"/>
              <h2 className="text-3xl font-bold tracking-tighter">Research Methodology Detail</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {researchMethodology.map(phase => (
                <Card key={phase.title}>
                  <CardHeader>
                    <CardTitle>{phase.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-primary mb-2">Process Flow</h4>
                      <p className="text-sm text-muted-foreground">{phase.processFlow}</p>
                    </div>
                    {phase.distribution && (
                      <div>
                        <h4 className="font-semibold text-primary mb-2">Survey Distribution</h4>
                        <ReactMarkdown className="text-sm text-muted-foreground whitespace-pre-line">{phase.distribution}</ReactMarkdown>
                      </div>
                    )}
                    {phase.keyFindings && (
                      <div>
                        <h4 className="font-semibold text-primary mb-2">Key Survey Findings</h4>
                        <ul className="list-disc list-inside text-sm text-muted-foreground">
                            {phase.keyFindings.map(f => <li key={f}>{f}</li>)}
                        </ul>
                      </div>
                    )}
                    {phase.structure && (
                      <div>
                        <h4 className="font-semibold text-primary mb-2">Interview Structure</h4>
                        <ReactMarkdown className="text-sm text-muted-foreground whitespace-pre-line">{phase.structure}</ReactMarkdown>
                      </div>
                    )}
                    {phase.keyInsights && (
                       <div>
                        <h4 className="font-semibold text-primary mb-2">Key Interview Insights</h4>
                        <ul className="list-disc list-inside text-sm text-muted-foreground">
                            {phase.keyInsights.map(i => <li key={i}>{i}</li>)}
                        </ul>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Customer Journey Map */}
      {customerJourneyMap && (
        <section className="py-16">
          <div className="container">
            <div className='flex items-center gap-3 mb-12'>
              <MapIcon className="w-8 h-8 text-primary"/>
              <h2 className="text-3xl font-bold tracking-tighter">Customer Journey Map</h2>
            </div>
            <div className="space-y-8">
              {customerJourneyMap.map(stage => (
                <Card key={stage.stage}>
                  <CardHeader>
                    <CardTitle>{stage.stage}</CardTitle>
                  </CardHeader>
                  <CardContent className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div><h4 className='font-semibold text-primary'>Touchpoints</h4><p className='text-sm text-muted-foreground'>{stage.touchpoints}</p></div>
                    <div><h4 className='font-semibold text-primary'>Thoughts</h4><p className='text-sm text-muted-foreground'>{stage.thoughts}</p></div>
                    <div><h4 className='font-semibold text-primary'>Emotions</h4><p className='text-sm text-muted-foreground'>{stage.emotions}</p></div>
                    <div><h4 className='font-semibold text-primary'>Pain Points</h4><p className='text-sm text-muted-foreground'>{stage.painPoints}</p></div>
                    <div><h4 className='font-semibold text-primary'>Opportunities</h4><p className='text-sm text-muted-foreground'>{stage.opportunities}</p></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Outcome & Impact */}
      {outcomeAndImpact && (
        <section className="py-16 bg-card/50">
          <div className="container">
            <div className='flex items-center gap-3 mb-12'>
              <Trophy className="w-8 h-8 text-primary"/>
              <h2 className="text-3xl font-bold tracking-tighter">Outcome & Impact</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                    <CardHeader><CardTitle>Research Deliverables</CardTitle></CardHeader>
                    <CardContent>
                        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                            {outcomeAndImpact.deliverables.map(d => <li key={d}>{d}</li>)}
                        </ul>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader><CardTitle>Key Insights for Product Strategy</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <h4 className="font-semibold text-primary">Primary Opportunity</h4>
                            <p className="text-sm text-muted-foreground">{outcomeAndImpact.keyInsights.primary}</p>
                        </div>
                         <div>
                            <h4 className="font-semibold text-primary">Critical Success Factors</h4>
                            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                                {outcomeAndImpact.keyInsights.criticalSuccessFactors.map(f => <li key={f}>{f}</li>)}
                            </ul>
                        </div>
                    </CardContent>
                </Card>
                 <Card className="lg:col-span-2">
                    <CardHeader><CardTitle>Product Implications</CardTitle></CardHeader>
                    <CardContent className="grid md:grid-cols-3 gap-6">
                        <div>
                            <h4 className="font-semibold text-primary">MVP Features (Must Have)</h4>
                             <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                                {outcomeAndImpact.productImplications.mvp.map(f => <li key={f}>{f}</li>)}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-primary">Phase 2 Features (Should Have)</h4>
                             <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                                {outcomeAndImpact.productImplications.phase2.map(f => <li key={f}>{f}</li>)}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-primary">Phase 3 Features (Nice to Have)</h4>
                             <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                                {outcomeAndImpact.productImplications.phase3.map(f => <li key={f}>{f}</li>)}
                            </ul>
                        </div>
                    </CardContent>
                </Card>
                 <Card className="lg:col-span-2">
                    <CardHeader><CardTitle>Market Positioning Recommendation</CardTitle></CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{outcomeAndImpact.marketPositioning}</p>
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
                      <CardContent className="pt-6 grid md:grid-cols-2 gap-8">
                          <div>
                            <h3 className="font-semibold text-primary mb-2">Complete Research Process</h3>
                            <ReactMarkdown className="text-sm text-muted-foreground whitespace-pre-line">{methodologyOverview.process}</ReactMarkdown>
                          </div>
                          <div>
                            <h3 className="font-semibold text-primary mb-2">Research Rigor</h3>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2">
                                {methodologyOverview.rigor.map(r => <li key={r}>{r}</li>)}
                            </ul>
                          </div>
                      </CardContent>
                  </Card>
              </div>
          </section>
      )}

      {/* Full Case Study CTA */}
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
