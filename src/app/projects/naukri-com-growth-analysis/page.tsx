
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PROJECTS_DATA } from '@/lib/constants';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowLeft, ArrowUpRight, Lightbulb, Search, Target, Users, AlertTriangle, Rocket, DraftingCompass, BarChart3, TrendingUp, Info, MapIcon, Trophy, CheckCircle, FileText, BarChart2, Check, Circle, UserCheck, Video, Figma } from 'lucide-react';
import { CtaSection } from '@/components/cta-section';
import type { AccordionItemData, Persona } from '@/lib/types';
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
};

export default function ProjectPage() {
  const slug = 'naukri-com-growth-analysis';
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
    context,
    keyGrowthGoals,
    aarrrFramework,
    growthStrategySnapshot,
    problemPrioritizationMatrix,
    solutionImpactAnalysis,
    wireframes,
    methodologyOverview,
    outcome,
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

      {/* Project Details & Challenge */}
      <section className="py-16">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
                <CardHeader className='flex-row items-center gap-4'>
                    <Target className="w-6 h-6 text-primary"/>
                    <CardTitle>Project Details</CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                    <div>
                        <h3 className="font-semibold text-primary mb-2">Category</h3>
                        <Badge variant={'secondary'}>{category}</Badge>
                    </div>
                    <div>
                        <h3 className="font-semibold text-primary mb-2">Summary</h3>
                        <ReactMarkdown className="text-sm text-muted-foreground whitespace-pre-line">{summary}</ReactMarkdown>
                    </div>
                     <div>
                        <h3 className="font-semibold text-primary mb-2">Duration</h3>
                        <p className="text-sm text-muted-foreground">{duration}</p>
                    </div>
                     <div>
                        <h3 className="font-semibold text-primary mb-2">Skills Demonstrated</h3>
                        <div className="flex flex-wrap gap-2">
                            {skillsDemonstrated.map(skill => <Badge key={skill} variant="outline">{skill}</Badge>)}
                        </div>
                    </div>
                     <div>
                        <h3 className="font-semibold text-primary mb-2">Tools Used</h3>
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
                <CardContent className="pt-6 space-y-6">
                     <div>
                        <h3 className="font-semibold text-primary mb-2">Main Question</h3>
                        <p className="text-sm text-foreground">{challenge}</p>
                    </div>
                    <div>
                        <h3 className="font-semibold text-primary mb-2">Brief Description</h3>
                        <ReactMarkdown className="text-sm text-muted-foreground whitespace-pre-line">{briefDescription}</ReactMarkdown>
                    </div>
                    {context && (
                        <div>
                            <h3 className="font-semibold text-primary mb-2">Business Context</h3>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                              <li>Recruiters (Startups, SMEs, Enterprises) seeking quality candidates</li>
                              <li>Job Seekers (Freshers, Experienced, Freelancers) looking for opportunities</li>
                            </ul>
                        </div>
                    )}
                    {keyGrowthGoals && (
                        <div>
                            <h3 className="font-semibold text-primary mb-2">Key Growth Goals</h3>
                            <ul className="list-disc list-inside text-sm text-muted-foreground">
                                {keyGrowthGoals.map(goal => <li key={goal}>{goal}</li>)}
                            </ul>
                        </div>
                    )}
                </CardContent>
            </Card>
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
                            <ReactMarkdown className="text-muted-foreground leading-normal" components={{ul: ({...props}) => <ul className="list-disc list-inside space-y-1" {...props} />, p: ({...props}) => <p className="mb-2" {...props} />, h4: ({...props}) => <h4 className="font-semibold text-primary" {...props} />}}>
                                {item.content}
                            </ReactMarkdown>
                          </div>
                        </AccordionContent>
                    </AccordionItem>
                )
            })}
             <AccordionItem value="item-4" className="bg-background border-none rounded-lg">
                <AccordionTrigger className="p-6 text-left hover:no-underline">
                  <div className="flex items-center gap-4">
                    <AlertTriangle className="w-6 h-6 text-primary" />
                    <div>
                      <h4 className="font-semibold text-lg text-card-foreground">Current AARRR Analysis &amp; Challenges</h4>
                      <p className="text-sm text-muted-foreground font-normal">Identifying gaps in existing growth funnel</p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6 pt-0">
                   <div className="border-l-2 border-primary pl-6 ml-3 space-y-4">
                    <p className="text-muted-foreground">Analyzed current AARRR framework performance revealing several challenges:</p>
                    <div>
                        <h4 className="font-semibold text-primary">Acquisition Challenges:</h4>
                        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                            <li>High organic traffic but low conversion to registration</li>
                            <li>Paid acquisition costs increasing with competition</li>
                            <li>Limited partnerships for co-marketing opportunities</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-primary">Activation Challenges:</h4>
                         <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                            <li>Complex onboarding for recruiters causing drop-offs</li>
                            <li>Job seekers not completing profiles reducing match quality</li>
                            <li>Unclear value proposition in first experience</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-primary">Retention Challenges:</h4>
                         <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                            <li>Low return visit rate after initial job application</li>
                            <li>Recruiters posting once then abandoning platform</li>
                            <li>No compelling reason to return daily or weekly</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-primary">Referral Challenges:</h4>
                         <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                           <li>Minimal viral mechanisms built into product</li>
                           <li>No incentives for users to share or refer others</li>
                           <li>Limited social proof and community features</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-primary">Revenue Challenges:</h4>
                         <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                           <li>Flat pricing limiting addressable market</li>
                           <li>Under-monetization of job seeker segment</li>
                           <li>Missed cross-sell and upsell opportunities</li>
                        </ul>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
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

      {/* AARRR Framework */}
      {aarrrFramework && (
        <section className="py-16 bg-card/50">
            <div className="container">
                <div className='flex items-center gap-3 mb-12'>
                    <FileText className="w-8 h-8 text-primary"/>
                    <h2 className="text-3xl font-bold tracking-tighter">AARRR Framework Breakdown</h2>
                </div>
                <div className="space-y-8">
                    {Object.values(aarrrFramework).map((stage: any) => (
                        <Card key={stage.title}>
                            <CardHeader><CardTitle>{stage.title}</CardTitle></CardHeader>
                            <CardContent className="space-y-4">
                                {stage.tactics && stage.tactics.map((tactic: any) => (
                                    <div key={tactic.title}>
                                        <h4 className="font-semibold text-primary mb-2">{tactic.title}</h4>
                                        <ReactMarkdown className="text-sm text-muted-foreground whitespace-pre-line">{tactic.description}</ReactMarkdown>
                                    </div>
                                ))}
                                {stage.recruiterTactics && stage.recruiterTactics.map((tactic: any) => (
                                    <div key={tactic.title}>
                                        <h4 className="font-semibold text-primary mb-2">{tactic.title}</h4>
                                        <ReactMarkdown className="text-sm text-muted-foreground whitespace-pre-line">{tactic.description}</ReactMarkdown>
                                    </div>
                                ))}
                                {stage.jobSeekerTactics && stage.jobSeekerTactics.map((tactic: any) => (
                                     <div key={tactic.title}>
                                        <h4 className="font-semibold text-primary mb-2">{tactic.title}</h4>
                                        <ReactMarkdown className="text-sm text-muted-foreground whitespace-pre-line">{tactic.description}</ReactMarkdown>
                                    </div>
                                ))}
                                {stage.personalization && (
                                     <div>
                                        <h4 className="font-semibold text-primary mb-2">{stage.personalization.title}</h4>
                                        <p className="text-sm text-muted-foreground">{stage.personalization.description}</p>
                                    </div>
                                )}
                                {stage.jobSeekerProgram && (
                                     <div>
                                        <h4 className="font-semibold text-primary mb-2">{stage.jobSeekerProgram.title}</h4>
                                        <p className="text-sm text-muted-foreground">{stage.jobSeekerProgram.description}</p>
                                    </div>
                                )}
                                {stage.recruiterProgram && (
                                     <div>
                                        <h4 className="font-semibold text-primary mb-2">{stage.recruiterProgram.title}</h4>
                                        <p className="text-sm text-muted-foreground">{stage.recruiterProgram.description}</p>
                                    </div>
                                )}
                                 {stage.viralMechanisms && (
                                     <div>
                                        <h4 className="font-semibold text-primary mb-2">{stage.viralMechanisms.title}</h4>
                                        <p className="text-sm text-muted-foreground">{stage.viralMechanisms.description}</p>
                                    </div>
                                )}
                                {stage.recruiterMonetization && (
                                    <div>
                                        <h4 className="font-semibold text-primary mb-2">{stage.recruiterMonetization.title}</h4>
                                        <h5 className="font-semibold mt-4 mb-2">New Pricing Tiers:</h5>
                                        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2">
                                            {stage.recruiterMonetization.newTiers.map((tier: any) => <li key={tier.title}><b>{tier.title}:</b> {tier.description}</li>)}
                                        </ul>
                                        <h5 className="font-semibold mt-4 mb-2">Value-Based Features:</h5>
                                        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                            {stage.recruiterMonetization.valueFeatures.map((feature: string) => <li key={feature}>{feature}</li>)}
                                        </ul>
                                    </div>
                                )}
                                {stage.jobSeekerMonetization && (
                                    <div>
                                        <h4 className="font-semibold text-primary mb-2">{stage.jobSeekerMonetization.title}</h4>
                                        <h5 className="font-semibold mt-4 mb-2">Freemium Model:</h5>
                                        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2">
                                            {stage.jobSeekerMonetization.freemium.map((tier: any) => <li key={tier.title}><b>{tier.title}:</b> {tier.description}</li>)}
                                        </ul>
                                         <h5 className="font-semibold mt-4 mb-2">Additional Revenue Streams:</h5>
                                        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                            {stage.jobSeekerMonetization.additionalStreams.map((stream: string) => <li key={stream}>{stream}</li>)}
                                        </ul>
                                    </div>
                                )}
                                {stage.crossSelling && (
                                     <div>
                                        <h4 className="font-semibold text-primary mb-2">{stage.crossSelling.title}</h4>
                                        <p className="text-sm text-muted-foreground">{stage.crossSelling.description}</p>
                                    </div>
                                )}
                                <div className="pt-4">
                                  <h4 className="font-semibold mb-2">Expected Impact</h4>
                                  <ul className="text-sm text-muted-foreground list-disc list-inside space-y-0.5">
                                      {stage.expectedImpact.split('\n').map((line: string, index: number) => line.trim() && <li key={index}>{line.replace(/^- /, '')}</li>)}
                                  </ul>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
      )}

      {/* Growth Strategy Snapshot */}
      {growthStrategySnapshot && (
        <section className="py-16">
          <div className="container">
            <div className='flex items-center gap-3 mb-12'>
              <BarChart2 className="w-8 h-8 text-primary"/>
              <h2 className="text-3xl font-bold tracking-tighter">Growth Strategy Snapshot</h2>
            </div>
            <div className="grid lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader><CardTitle>User Segmentation Summary</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Recruiters</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground">
                      {growthStrategySnapshot.userSegmentation.recruiters.map(r => <li key={r}>{r}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Job Seekers</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground">
                      {growthStrategySnapshot.userSegmentation.jobSeekers.map(js => <li key={js}>{js}</li>)}
                    </ul>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>Key Strategic Goals</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                   <div>
                    <h4 className="font-semibold text-primary mb-2">Conversion Optimization</h4>
                    <p className="text-sm text-muted-foreground">{growthStrategySnapshot.keyGoals.conversion}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Listing Growth</h4>
                    <p className="text-sm text-muted-foreground">{growthStrategySnapshot.keyGoals.listing}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">LTV Enhancement</h4>
                    <p className="text-sm text-muted-foreground">{growthStrategySnapshot.keyGoals.ltv}</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="lg:col-span-2">
                <CardHeader><CardTitle>Estimated Business Impact</CardTitle></CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-6 pt-6">
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Revenue Growth</h4>
                    <ReactMarkdown className="text-sm text-muted-foreground whitespace-pre-line">{growthStrategySnapshot.businessImpact.revenue}</ReactMarkdown>
                  </div>
                   <div>
                    <h4 className="font-semibold text-primary mb-2">User Metrics</h4>
                    <ReactMarkdown className="text-sm text-muted-foreground whitespace-pre-line">{growthStrategySnapshot.businessImpact.userMetrics}</ReactMarkdown>
                  </div>
                </CardContent>
              </Card>
               <Card className="lg:col-span-2">
                <CardHeader><CardTitle>Strategic Pillars</CardTitle></CardHeader>
                <CardContent className="grid md:grid-cols-3 gap-6">
                  {growthStrategySnapshot.strategicPillars.map(pillar => (
                    <div key={pillar.title}>
                      <h4 className="font-semibold text-primary mb-2">{pillar.title}</h4>
                      <p className="text-sm text-muted-foreground">{pillar.description}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* Problem Prioritization Matrix */}
      {problemPrioritizationMatrix && (
        <section className="py-16 bg-card/50">
          <div className="container">
            <div className='flex items-center gap-3 mb-12'>
              <Users className="w-8 h-8 text-primary"/>
              <h2 className="text-3xl font-bold tracking-tighter">Problem Prioritization Matrix</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <CardHeader><CardTitle>High Impact, Low Effort (Quick Wins)</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  {problemPrioritizationMatrix.quickWins.map(item => (
                    <div key={item.title}>
                      <h4 className="font-semibold">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>High Impact, High Effort (Strategic Bets)</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  {problemPrioritizationMatrix.strategicBets.map(item => (
                    <div key={item.title}>
                      <h4 className="font-semibold">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>Low Impact, Low Effort (Fill-ins)</CardTitle></CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside text-sm text-muted-foreground">
                    {problemPrioritizationMatrix.fillIns.map(item => <li key={item}>{item}</li>)}
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>Low Impact, High Effort (Avoid)</CardTitle></CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside text-sm text-muted-foreground">
                    {problemPrioritizationMatrix.avoid.map(item => <li key={item}>{item}</li>)}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}
      
      {/* Solution Impact Analysis */}
      {solutionImpactAnalysis && (
        <section className="py-16">
          <div className="container">
            <div className='flex items-center gap-3 mb-12'>
              <TrendingUp className="w-8 h-8 text-primary"/>
              <h2 className="text-3xl font-bold tracking-tighter">Solution Impact Analysis</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {solutionImpactAnalysis.map(solution => (
                <Card key={solution.title}>
                  <CardHeader><CardTitle>{solution.title}</CardTitle></CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-primary mb-2">Current Problem</h4>
                      <p className="text-sm text-muted-foreground">{solution.problem}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary mb-2">Solution</h4>
                      <p className="text-sm text-muted-foreground">{solution.solution}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary mb-2">Revenue Impact</h4>
                      <ReactMarkdown className="text-sm text-muted-foreground whitespace-pre-line">{solution.revenueImpact}</ReactMarkdown>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary mb-2">Implementation</h4>
                      <p className="text-sm text-muted-foreground">{solution.implementation}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Wireframes */}
      {wireframes && (
        <section className="py-16 bg-card/50">
          <div className="container">
            <div className='flex items-center gap-3 mb-12'>
              <DraftingCompass className="w-8 h-8 text-primary"/>
              <h2 className="text-3xl font-bold tracking-tighter">Wireframes & Prototypes</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {wireframes.map(wireframe => (
                <Card key={wireframe.title}>
                  <CardHeader><CardTitle>{wireframe.title}</CardTitle></CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{wireframe.description}</p>
                  </CardContent>
                </Card>
              ))}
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
                      <CardContent className="pt-6 grid md:grid-cols-3 gap-8">
                          <div>
                            <h3 className="font-semibold text-primary mb-2">Complete Strategic Process</h3>
                            <p className="text-sm text-muted-foreground">{methodologyOverview.process}</p>
                          </div>
                          <div>
                            <h3 className="font-semibold text-primary mb-2">Research Methods</h3>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2">
                                {methodologyOverview.researchMethods.map(r => <li key={r}>{r}</li>)}
                            </ul>
                          </div>
                          <div>
                            <h3 className="font-semibold text-primary mb-2">Framework Application</h3>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2">
                                {methodologyOverview.frameworkApplication.map(r => <li key={r}>{r}</li>)}
                            </ul>
                          </div>
                      </CardContent>
                  </Card>
              </div>
          </section>
      )}

      {/* Outcome & Recommendations */}
      {outcome && outcome.recommendations && (
        <section className="py-16 bg-card/50">
          <div className="container">
            <div className='flex items-center gap-3 mb-12'>
              <Trophy className="w-8 h-8 text-primary"/>
              <h2 className="text-3xl font-bold tracking-tighter">Outcome & Recommendations</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {outcome.recommendations.map(rec => (
                <Card key={rec.phase}>
                  <CardHeader><CardTitle>{rec.phase}</CardTitle></CardHeader>
                  <CardContent>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                      {rec.tasks.map(task => <li key={task}>{task}</li>)}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
            {outcome.expectedImpact && (
              <Card className="mt-8">
                <CardHeader><CardTitle>{outcome.expectedImpact.title}</CardTitle></CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-6 pt-6">
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Year 1 Projections</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {outcome.expectedImpact.projections.replace(/^- /gm, '').split('\n').map((line, index) => (
                        <li key={index}>{line}</li>
                      ))}
                    </ul>
                  </div>
                   <div className="space-y-1">
                    <h4 className="font-semibold text-primary mb-2">Long-term Strategic Value</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                        {outcome.expectedImpact.longTermValue.split('\n').map((line, index) => (
                            <li key={index}>{line.replace(/^- /, '')}</li>
                        ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </section>
      )}

      {/* Full Case Study CTA */}
      {externalLinks && (
        <section className="py-20 text-center">
            <div className="container">
            <h2 className="text-3xl font-bold tracking-tighter mb-4">{externalLinks.title}</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">{externalLinks.description}</p>
            <div className="flex justify-center gap-4">
              <Button size="lg" asChild className="transition-transform duration-300 hover:scale-105">
                  <a href={externalLinks.url} target="_blank" rel="noopener noreferrer">
                  View on Pitch.com <ArrowUpRight className="ml-2 h-4 w-4" />
                  </a>
              </Button>
              <Button size="lg" variant="outline" asChild className="transition-transform duration-300 hover:scale-105">
                <a href="https://drive.google.com/file/d/18JwYErgXT_v6utAOi281WEFHgdn_lSow/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                  <Video className="mr-2 h-4 w-4" /> View Video
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild className="transition-transform duration-300 hover:scale-105">
                <a href="https://www.figma.com/proto/78cW3MZKMawzjxv3aehI7L/Untitled?node-id=1-2&t=9lRTWa4q5ORBKNol-1&starting-point-node-id=1%3A2" target="_blank" rel="noopener noreferrer">
                  <Figma className="mr-2 h-4 w-4" /> View Prototype
                </a>
              </Button>
            </div>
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
