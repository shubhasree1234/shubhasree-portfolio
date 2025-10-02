

import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PROJECTS_DATA } from '@/lib/constants';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowLeft, ArrowUpRight, Lightbulb, Search, Target, Users, AlertTriangle, Rocket, DraftingCompass, BarChart3, TrendingUp, Info, MapIcon, Trophy, Briefcase, FileText, BookOpen, BrainCircuit, Clock, Bot } from 'lucide-react';
import { CtaSection } from '@/components/cta-section';
import type { AccordionItemData } from '@/lib/types';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import ReactMarkdown from 'react-markdown';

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

export default function ProjectPage() {
  const slug = 'reachifyme-gtm-strategy';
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
    recommendations, 
    metrics, 
    tradeoffs, 
    ctaUrl,
    context,
    marketLandscape,
    swot,
    businessModel,
    outcome,
    methodology,
    externalLinks
  } = details;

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
          <Card className="max-w-sm text-center p-8 bg-card/80">
              <div className="mx-auto bg-primary/10 rounded-lg w-16 h-16 flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="7" y="2" width="10" height="20" rx="2" ry="2"></rect>
                    <circle cx="12" cy="18" r="1"></circle>
                  </svg>
              </div>
              <h2 className="text-3xl font-bold">ReachifyMe</h2>
              <p className="text-muted-foreground">Grow & monetize your personal brand</p>
          </Card>
        </div>
      </section>

      {/* Project Overview */}
      <section className="py-16">
        <div className="container">
          <div className='flex items-center gap-3 mb-8'>
              <Target className="w-8 h-8 text-primary"/>
              <h2 className="text-3xl font-bold tracking-tighter">Project Overview</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 space-y-8 flex flex-col h-full">
              <Card className="flex-1">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-primary" />
                    Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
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

            <div className="space-y-8 h-full flex flex-col">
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
      <section className='pb-16'>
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
                        <p className="text-lg text-foreground italic">{challenge}</p>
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
                        <p className="text-sm text-muted-foreground">{briefDescription}</p>
                    </CardContent>
                </Card>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {context && (
                        <Card className="flex flex-col">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <BookOpen className="w-6 h-6 text-primary"/>
                                    Context
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <ReactMarkdown className="text-sm text-muted-foreground whitespace-pre-line">{context}</ReactMarkdown>
                            </CardContent>
                        </Card>
                    )}
                    {marketLandscape && (
                        <Card className="flex flex-col">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <TrendingUp className="w-6 h-6 text-primary"/>
                                    Market Landscape
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <ReactMarkdown className="text-sm text-muted-foreground whitespace-pre-line">{marketLandscape}</ReactMarkdown>
                            </CardContent>
                        </Card>
                    )}
                </div>
             </div>
        </div>
      </section>

      {/* Accordion Details */}
      <section className="py-4">
        <div className="container mx-auto">
          <div className='flex items-center gap-3 mb-8'>
            <Rocket className="w-6 h-6 text-primary"/>
            <h2 className="text-3xl font-bold tracking-tighter">My strategic GTM framework</h2>
          </div>
          <p className="text-muted-foreground mb-8">Research & Analysis Phase</p>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {accordion.map(item => {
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
                            <ReactMarkdown className="text-muted-foreground leading-relaxed"
                              components={{ 
                                p: ({...props}) => <p className="mb-2" {...props} />,
                                ul: ({...props}) => <ul className="list-disc list-inside space-y-1" {...props} />,
                                h4: ({...props}) => <h4 className="font-semibold text-primary" {...props} />,
                              }}
                            >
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
      <section className="py-4 bg-background">
        <div className="container">
          <div className="flex items-center gap-3 mb-12">
            <TrendingUp className="w-8 h-8 text-primary"/>
            <h2 className="text-3xl font-bold tracking-tighter">What I Discovered</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
                <CardHeader>
                    <CardTitle>User Insights</CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                    <div>
                        <h4 className="font-semibold text-foreground mb-2">Who's Using It</h4>
                        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                            <li>Solopreneurs, freelancers, and consultants looking to scale personal brands.</li>
                            <li>Micro SME founders seeking cost-effective lead generation.</li>
                            <li>Content creators entering the LinkedIn professional space.</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-foreground mb-2">Core Value Proposition</h4>
                        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                            <li>Platform saves 80% of content creation time through AI-powered personalization.</li>
                            <li>Generates posts aligned to user's industry, voice, and goals.</li>
                            <li>Provides trending topic suggestions eliminating content ideation friction.</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-foreground mb-2">Pain Points</h4>
                        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                           <li>Learning curve for AI tool adoption.</li>
                           <li>Uncertainty about AI-generated content quality.</li>
                           <li>Price sensitivity among bootstrapped startups and solopreneurs.</li>
                           <li>Need for quick wins to justify investment.</li>
                        </ul>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Product Strengths</CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                    <div>
                        <h4 className="font-semibold text-foreground mb-2">What I Loved</h4>
                        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                            <li>Fast, intuitive onboarding process requiring minimal setup.</li>
                            <li>Highly relevant AI content prompts demonstrating strong SME understanding.</li>
                            <li>Proven early traction with 4,000+ users in just 3 months showing product-market fit.</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-foreground mb-2">Competitive Advantages</h4>
                        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                            <li>LinkedIn-first focus versus multi-platform generalist tools.</li>
                            <li>Deep SME-specific content understanding and personalization.</li>
                            <li>Community-driven template library providing immediate value.</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-foreground mb-2">User Satisfaction Drivers</h4>
                        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                            <li>Significant time savings on repetitive content tasks.</li>
                            <li>Measurable improvements in LinkedIn engagement metrics.</li>
                            <li>Professional-quality output matching personal voice and brand.</li>
                        </ul>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Growth Opportunities</CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                    <div>
                        <h4 className="font-semibold text-foreground mb-2">User Acquisition</h4>
                        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                            <li>Untapped solopreneur market showing 22% YoY growth.</li>
                            <li>Rising AI tool adoption creating favorable market conditions.</li>
                            <li>LinkedIn's expanding creator economy providing distribution channel.</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-foreground mb-2">Usage Optimization</h4>
                        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                            <li>Increase DAU/MAU ratio through habit-forming features.</li>
                            <li>Improve trial-to-paid conversion with tiered pricing.</li>
                            <li>Enhance viral coefficient through referral programs and challenges.</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-foreground mb-2">Revenue Enhancement</h4>
                        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                            <li>Tiered pricing creating multiple entry points and upgrade paths.</li>
                            <li>Optimized annual versus monthly billing for different user segments.</li>
                            <li>Potential for add-on feature monetization and enterprise tier.</li>
                        </ul>
                    </div>
                </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
        {/* SWOT Analysis */}
        {swot && (
            <section className="py-4">
                <div className="container">
                    <div className='flex items-center gap-3 mb-12'>
                        <Search className="w-8 h-8 text-primary"/>
                        <h2 className="text-3xl font-bold tracking-tighter">SWOT Analysis</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <Card className="border-green-500/50">
                            <CardHeader>
                                <CardTitle className="text-green-400">Strengths</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                                    {swot.strengths.map(item => <li key={item}>{item}</li>)}
                                </ul>
                            </CardContent>
                        </Card>
                         <Card className="border-red-500/50">
                            <CardHeader>
                                <CardTitle className="text-red-400">Weaknesses</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                                    {swot.weaknesses.map(item => <li key={item}>{item}</li>)}
                                </ul>
                            </CardContent>
                        </Card>
                         <Card className="border-blue-500/50">
                            <CardHeader>
                                <CardTitle className="text-blue-400">Opportunities</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                                    {swot.opportunities.map(item => <li key={item}>{item}</li>)}
                                </ul>
                            </CardContent>
                        </Card>
                         <Card className="border-yellow-500/50">
                            <CardHeader>
                                <CardTitle className="text-yellow-400">Threats</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                                    {swot.threats.map(item => <li key={item}>{item}</li>)}
                                </ul>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
        )}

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
                  <p className="text-sm text-muted-foreground">{rec.priority}</p>
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-xl pt-2">{rec.title}</CardTitle>
                  </div>
                   <div className="flex gap-2 pt-2">
                    {rec.tags.map(tag => (
                      <Badge key={tag} variant={tag.includes('High') ? 'default' : tag.includes('Medium') ? 'secondary' : 'outline' } 
                         className={cn({
                            'bg-green-500/20 text-green-300 border-green-500/50': tag.includes('High Impact'),
                            'bg-yellow-500/20 text-yellow-300 border-yellow-500/50': tag.includes('Medium'),
                         })}>
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                <CardContent className="flex-grow pt-6 space-y-4">
                    <div>
                        <h4 className='font-semibold text-primary'>Problem Addressed</h4>
                        <p className='text-sm text-muted-foreground whitespace-pre-line'>{rec.problem}</p>
                    </div>
                    <div>
                        <h4 className='font-semibold text-primary'>Proposed Solution</h4>
                        <p className='text-sm text-muted-foreground whitespace-pre-line'>{rec.solution}</p>
                    </div>
                    <div>
                        <h4 className='font-semibold text-primary'>Expected Impact</h4>
                        <p className='text-sm text-muted-foreground whitespace-pre-line'>{rec.impact}</p>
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {metrics.primary.map(metric => (
                    <Card key={metric.title}>
                        <CardHeader>
                            <CardTitle>{metric.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-2xl font-bold text-primary">{metric.value}</p>
                            <p className="text-sm text-muted-foreground">{metric.details}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
                {metrics.secondary.map(metric => (
                    <Card key={metric.title}>
                        <CardHeader>
                            <CardTitle>{metric.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                             <div className='flex justify-between items-center'>
                                <h4 className='font-semibold'>{metric.title}</h4>
                                <Badge variant="secondary">{metric.value}</Badge>
                             </div>
                             <p className='text-sm text-muted-foreground'>{metric.details}</p>
                             {metric.subValue && <p className='text-xs text-muted-foreground/80 whitespace-pre-line'>{metric.subValue}</p>}
                        </CardContent>
                    </Card>
                ))}
            </div>
            {metrics.framework && (
                <Card className="mt-8">
                    <CardHeader>
                        <CardTitle>Measurement Framework</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <p className="text-sm text-muted-foreground whitespace-pre-line">{metrics.framework}</p>
                    </CardContent>
                </Card>
            )}
        </div>
      </section>

      {/* Business Model Canvas */}
      {businessModel && (
        <section className="py-4">
            <div className="container">
                <div className='flex items-center gap-3 mb-12'>
                    <Briefcase className="w-8 h-8 text-primary"/>
                    <h2 className="text-3xl font-bold tracking-tighter">Business Model Canvas</h2>
                </div>
                <Card>
                    <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <h3 className="font-semibold text-primary mb-2">Key Activities</h3>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                {businessModel.keyActivities.map(item => <li key={item}>{item}</li>)}
                            </ul>
                        </div>
                         <div>
                            <h3 className="font-semibold text-primary mb-2">Value Proposition</h3>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                {businessModel.valueProposition.map(item => <li key={item}>{item}</li>)}
                            </ul>
                        </div>
                         <div>
                            <h3 className="font-semibold text-primary mb-2">Customer Segments</h3>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                {businessModel.customerSegments.map(item => <li key={item}>{item}</li>)}
                            </ul>
                        </div>
                         <div>
                            <h3 className="font-semibold text-primary mb-2">Channels</h3>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                {businessModel.channels.map(item => <li key={item}>{item}</li>)}
                            </ul>
                        </div>
                         <div>
                            <h3 className="font-semibold text-primary mb-2">Revenue Streams</h3>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                {businessModel.revenueStreams.map(item => <li key={item}>{item}</li>)}
                            </ul>
                        </div>
                         <div>
                            <h3 className="font-semibold text-primary mb-2">Key Metrics</h3>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                {businessModel.keyMetrics.map(item => <li key={item}>{item}</li>)}
                            </ul>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </section>
      )}

      {/* Outcome */}
      {outcome && (
          <section className="py-4 bg-card/50">
              <div className="container">
                  <div className='flex items-center gap-3 mb-12'>
                      <Trophy className="w-8 h-8 text-primary"/>
                      <h2 className="text-3xl font-bold tracking-tighter">Outcome & Recognition</h2>
                  </div>
                  <Card>
                      <CardHeader>
                          <CardTitle className="text-amber-500">🏆 {outcome.achievement}</CardTitle>
                      </CardHeader>
                      <CardContent className="pt-6 space-y-6">
                           <div>
                              <h3 className="font-semibold text-primary mb-2">Key Deliverables</h3>
                              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                  {outcome.deliverables.map(item => <li key={item as string}>{item}</li>)}
                              </ul>
                          </div>
                           <div>
                              <h3 className="font-semibold text-primary mb-2">Projected Business Impact</h3>
                              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                  {outcome.projectedImpact.map(item => <li key={item}>{item}</li>)}
                              </ul>
                          </div>
                      </CardContent>
                  </Card>
              </div>
          </section>
      )}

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
                <CardContent className="pt-6 space-y-4">
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Potential Challenge</h4>
                    <p className="text-sm text-muted-foreground">{tradeoff.potentialChallenge}</p>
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

      {/* Methodology */}
      {methodology && (
        <section className="py-4 bg-card/50">
            <div className="container">
                 <div className='flex items-center gap-3 mb-12'>
                    <FileText className="w-8 h-8 text-primary"/>
                    <h2 className="text-3xl font-bold tracking-tighter">Methodology</h2>
                </div>
                <Card>
                    <CardContent className="pt-6">
                        <p className="text-sm text-muted-foreground leading-relaxed">{methodology}</p>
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
                View on Canva.com <ArrowUpRight className="ml-2 h-4 w-4" />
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





















