
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PROJECTS_DATA } from '@/lib/constants';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowLeft, ArrowUpRight, Lightbulb, Search, Target, Users, AlertTriangle, Rocket, DraftingCompass, BarChart3, TrendingUp, Info, MapIcon, Trophy, CheckCircle, FileText, BarChart2, Check, Circle, UserCheck, Video, Figma, BrainCircuit, Clock, Bot, Briefcase, BookOpen } from 'lucide-react';
import { CtaSection } from '@/components/cta-section';
import type { AccordionItemData, Persona, Recommendation } from '@/lib/types';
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
  const slug = 'youtube-improvement-proposal';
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
    swot,
    successMetrics,
    outcome,
    gtmStrategy,
    methodologyOverview,
    businessModelImplications,
    platformContext,
    coreChallenge,
    strategicImportance,
    externalLinks,
    ctaUrl,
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
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              <Card>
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

            {/* Right Column */}
            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-6 h-6 text-primary" />
                    Category
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge variant={project.category === 'Hackathon' ? 'default' : 'secondary'}>{category}</Badge>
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
                    <CardHeader className="flex-row items-center gap-4">
                        <Lightbulb className="w-6 h-6 text-primary" />
                        <CardTitle>Main Question</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-lg text-foreground italic">{challenge}</p>
                    </CardContent>
                </Card>
                 <Card className="lg:col-span-3">
                    <CardHeader className="flex-row items-center gap-4">
                        <FileText className="w-6 h-6 text-primary" />
                        <CardTitle>Brief Description</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ReactMarkdown className="text-sm text-muted-foreground whitespace-pre-line">{briefDescription}</ReactMarkdown>
                    </CardContent>
                </Card>
                 {platformContext && (
                    <Card>
                        <CardHeader className="flex-row items-center gap-4">
                            <Info className="w-6 h-6 text-primary" />
                            <CardTitle>Platform Context</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ReactMarkdown className="text-sm text-muted-foreground whitespace-pre-line">{platformContext}</ReactMarkdown>
                        </CardContent>
                    </Card>
                )}
                {coreChallenge && (
                    <Card>
                        <CardHeader className="flex-row items-center gap-4">
                            <AlertTriangle className="w-6 h-6 text-primary" />
                            <CardTitle>Core Challenge</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground mb-2">Despite vast content library and sophisticated recommendation algorithms, YouTube faces challenges:</p>
                          <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                            <li>Retaining users for extended periods beyond initial intent</li>
                            <li>Encouraging continuous content consumption across multiple videos</li>
                            <li>Reducing drop-off rates between videos and maintaining momentum</li>
                            <li>Competing with platforms like Netflix and TikTok that excel at binge-watching</li>
                          </ul>
                        </CardContent>
                    </Card>
                )}
                {strategicImportance && (
                    <Card>
                        <CardHeader className="flex-row items-center gap-4">
                            <TrendingUp className="w-6 h-6 text-primary" />
                            <CardTitle>Strategic Importance</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                            <li>User satisfaction and platform stickiness</li>
                            <li>Advertising revenue through increased ad impressions</li>
                            <li>Creator ecosystem health through more views</li>
                            <li>Competitive positioning against emerging platforms</li>
                          </ul>
                        </CardContent>
                    </Card>
                )}
             </div>
        </div>
      </section>
      
      {/* My Approach */}
      <section className="py-16 bg-card/50">
        <div className="container">
            <div className='flex items-center gap-3 mb-8'>
              <Rocket className="w-6 h-6 text-primary"/>
              <h2 className="text-3xl font-bold tracking-tighter">My Approach</h2>
            </div>
            <Accordion type="single" collapsible className="w-full space-y-4">
              <AccordionItem value="item-1" className="bg-background border-none rounded-lg">
                <AccordionTrigger className="p-6 text-left hover:no-underline">
                  <div className="flex items-center gap-4">
                    <Search className="w-6 h-6 text-primary" />
                    <div>
                      <h4 className="font-semibold text-lg text-card-foreground">Understanding the Challenge & Platform</h4>
                      <p className="text-sm text-muted-foreground font-normal">YouTube's position and engagement dynamics</p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6 pt-0">
                  <div className="border-l-2 border-primary pl-6 ml-3 space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                        Analyzed YouTube's unique position as world's largest video platform with diverse content spanning education, entertainment, music, and more. Unlike Netflix's curated catalog or TikTok's infinite scroll, YouTube balances intentional search behavior with discovery-driven consumption.
                    </p>
                    <h5 className="font-semibold text-foreground mt-4 mb-2">Current State Assessment:</h5>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      <li>Average session: 40 minutes (industry benchmark)</li>
                      <li>Users often have specific intent when arriving (search-driven)</li>
                      <li>Drop-off occurs between videos when recommendation relevance declines</li>
                      <li>Interface complexity sometimes creates decision fatigue</li>
                      <li>Cross-device usage patterns fragmenting watch sessions</li>
                    </ul>
                    <p className="text-sm text-muted-foreground mt-4 font-semibold italic">Key Insight: YouTube's challenge differs from pure entertainment platforms - must balance intentional viewing with serendipitous discovery while maintaining content quality standards.</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2" className="bg-background border-none rounded-lg">
                <AccordionTrigger className="p-6 text-left hover:no-underline">
                  <div className="flex items-center gap-4">
                    <BarChart3 className="w-6 h-6 text-primary" />
                    <div>
                      <h4 className="font-semibold text-lg text-card-foreground">Market Research & Competitive Analysis</h4>
                      <p className="text-sm text-muted-foreground font-normal">Learning from competitors and market trends</p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6 pt-0">
                    <div className="border-l-2 border-primary pl-6 ml-3 text-muted-foreground space-y-4">
                        <p>Conducted comprehensive competitive analysis studying engagement strategies from leading platforms:</p>
                        <div>
                            <h5 className="font-semibold text-foreground mb-2">Netflix Insights:</h5>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Auto-play next episode creates seamless continuation</li>
                                <li>"Continue Watching" prominent placement reduces friction</li>
                                <li>Episode cliffhangers and series structure encourage binging</li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="font-semibold text-foreground mb-2">TikTok Insights:</h5>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Infinite scroll eliminating decision points</li>
                                <li>Powerful personalization algorithm learning rapidly</li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="font-semibold text-foreground mb-2">Market Trends Identified:</h5>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Users increasingly prefer personalized, seamless experiences</li>
                                <li>Decision fatigue major cause of session abandonment</li>
                                <li>Cross-platform syncing expected as standard</li>
                            </ul>
                        </div>
                    </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3" className="bg-background border-none rounded-lg">
                <AccordionTrigger className="p-6 text-left hover:no-underline">
                    <div className="flex items-center gap-4">
                        <Users className="w-6 h-6 text-primary" />
                        <div>
                            <h4 className="font-semibold text-lg text-card-foreground">User Segmentation & Persona Development</h4>
                            <p className="text-sm text-muted-foreground font-normal">Understanding different viewer behaviors</p>
                        </div>
                    </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6 pt-0">
                    <div className="border-l-2 border-primary pl-6 ml-3 text-muted-foreground space-y-2">
                        <p>Segmented YouTube users into three primary personas based on viewing behavior:</p>
                        <ul className="list-disc list-inside space-y-1">
                            <li>Casual Viewers (35%): Watch sporadically, high drop-off. Pain points: Decision fatigue, unclear next video.</li>
                            <li>Binge Watchers (40%): Consume multiple videos, frustrated by interruptions. Pain points: Losing place, irrelevant suggestions.</li>
                            <li>Niche Enthusiasts (25%): Deeply interested in specific topics, want more curation. Pain points: Limited curation tools, missing new content from favorite creators.</li>
                        </ul>
                    </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4" className="bg-background border-none rounded-lg">
                <AccordionTrigger className="p-6 text-left hover:no-underline">
                  <div className="flex items-center gap-4">
                    <MapIcon className="w-6 h-6 text-primary" />
                    <div>
                      <h4 className="font-semibold text-lg text-card-foreground">Jobs To Be Done & Journey Mapping</h4>
                      <p className="text-sm text-muted-foreground font-normal">Understanding user motivations and experience</p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6 pt-0">
                  <div className="border-l-2 border-primary pl-6 ml-3 text-muted-foreground space-y-4">
                    <div>
                      <h5 className="font-semibold text-foreground mb-2">Identified core JTBD for different contexts:</h5>
                      <ul className="list-disc list-inside space-y-1">
                        <li>Entertainment: Discover engaging content without constant decision-making.</li>
                        <li>Education: Find comprehensive content in logical sequence.</li>
                        <li>Background Content: Enjoy passive consumption without constant interaction.</li>
                      </ul>
                    </div>
                    <p>Mapped journey stages (Discovery → Engagement → Transition → Retention/Exit) and identified critical pain points, especially in the transition phase where recommendation relevance drops and friction increases.</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5" className="bg-background border-none rounded-lg">
                <AccordionTrigger className="p-6 text-left hover:no-underline">
                  <div className="flex items-center gap-4">
                    <Rocket className="w-6 h-6 text-primary" />
                    <div>
                      <h4 className="font-semibold text-lg text-card-foreground">Problem Prioritization & Solution Development</h4>
                      <p className="text-sm text-muted-foreground font-normal">Framework-based prioritization and solutions</p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6 pt-0">
                  <div className="border-l-2 border-primary pl-6 ml-3 text-muted-foreground space-y-4">
                    <p>Used problem prioritization matrix evaluating issues by impact on watch session, feasibility, user segment, and competitive differentiation.</p>
                    <div>
                      <h5 className="font-semibold text-foreground mb-2">High Priority Problems:</h5>
                      <ul className="list-disc list-inside space-y-1">
                        <li>Transition Friction: Solved with enhanced auto-play and transparent personalization.</li>
                        <li>Content Continuity: Addressed with 'Continue Watching' feature and playlist intelligence.</li>
                        <li>Discovery Overwhelming: Mitigated with mood-based content curation and simplified UI.</li>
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
            <Card className="bg-card/50">
              <CardHeader>
                  <CardTitle>User Behavior Insights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Session Patterns</h4>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>Users arrive with intent but can be converted to exploratory browsing.</li>
                    <li>Successful long sessions have smooth transitions.</li>
                    <li>Drop-offs cluster at 15 and 40-minute marks.</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Decision Fatigue</h4>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>Occurs after 3-4 manual video selections.</li>
                    <li>Automatic, trusted recommendations are essential for session extension.</li>
                    <li>Paradox of choice is a real issue.</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Cross-Device Behavior</h4>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>43% of users switch devices during extended sessions.</li>
                    <li>Lack of sync causes 67% to abandon session rather than re-find content.</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card/50">
              <CardHeader>
                  <CardTitle>Competitive Intelligence</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">What Works Elsewhere</h4>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>Netflix's 'Continue Watching' reduces re-engagement friction by 40%.</li>
                    <li>TikTok's seamless transitions achieve a 52-minute average session.</li>
                    <li>Spotify's daily mixes create habit-forming playlists.</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">YouTube Advantages</h4>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>Unmatched content diversity and volume.</li>
                    <li>Strong creator ecosystem.</li>
                    <li>Superior search and SEO.</li>
                    <li>Established cross-demographic user base.</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Differentiation Opportunities</h4>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>Uniquely blend intentional and serendipitous discovery.</li>
                    <li>Leverage educational content for natural series.</li>
                    <li>Use community features as an engagement layer.</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card/50">
              <CardHeader>
                  <CardTitle>Product Opportunities</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Quick Wins (0-3 months)</h4>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>Enhanced 'Continue Watching'</li>
                    <li>Optimized auto-play</li>
                    <li>Mood-based filtering</li>
                    <li>Cross-device sync</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Strategic Bets (3-9 months)</h4>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>Interactive playlists</li>
                    <li>Series detection</li>
                    <li>Transparent personalization</li>
                    <li>Background mode optimization</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Transformative Features (9-18 months)</h4>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>AI-powered content curation</li>
                    <li>Social co-watching</li>
                    <li>Enhanced creator tools for series</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Recommendations */}
      {recommendations && (
        <section className="py-16 bg-card/50">
          <div className="container">
            <div className='flex items-center gap-3 mb-12'>
              <Rocket className="w-8 h-8 text-primary"/>
              <h2 className="text-3xl font-bold tracking-tighter">Strategic Recommendations</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recommendations.map((rec: Recommendation) => (
                <Card key={rec.title} className="flex flex-col">
                  <CardHeader>
                    <CardTitle className="text-xl">{rec.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-2">
                      <div>
                          <h4 className='font-semibold text-primary mb-1'>Current Problem</h4>
                          <p className='text-sm text-muted-foreground'>{rec.currentProblem}</p>
                      </div>
                      <div>
                          <h4 className='font-semibold text-primary mb-1'>Proposed Solution</h4>
                           <ul className="list-disc list-inside text-sm text-muted-foreground space-y-0.5">
                            {rec.proposedSolution?.split('\n').map((line, index) => (
                                line.trim() && <li key={index}>{line.replace(/^- /, '')}</li>
                            ))}
                           </ul>
                      </div>
                      <div>
                          <h4 className='font-semibold text-primary mb-1'>Implementation Approach</h4>
                           <ul className="list-disc list-inside text-sm text-muted-foreground space-y-0.5">
                            {rec.implementationApproach?.split('\n').map((line, index) => (
                                line.trim() && <li key={index}>{line.replace(/^- /, '')}</li>
                            ))}
                           </ul>
                      </div>
                      <div>
                          <h4 className='font-semibold text-primary mb-1'>Expected Impact</h4>
                           <ul className="list-disc list-inside text-sm text-muted-foreground space-y-0.5">
                            {rec.expectedImpact?.split('\n').map((line, index) => (
                                line.trim() && <li key={index}>{line.replace(/^- /, '')}</li>
                            ))}
                           </ul>
                      </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SWOT Analysis */}
      {swot && (
          <section className="py-16">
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
                                {swot.strengths.map(item => <li key={item}><ReactMarkdown components={{p: ({...props}) => <span className="text-sm" {...props} />}}>{item}</ReactMarkdown></li>)}
                              </ul>
                          </CardContent>
                      </Card>
                       <Card className="border-red-500/50">
                          <CardHeader>
                              <CardTitle className="text-red-400">Weaknesses</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <ul className="list-disc list-inside text-muted-foreground space-y-1">
                                {swot.weaknesses.map(item => <li key={item}><ReactMarkdown components={{p: ({...props}) => <span className="text-sm" {...props} />}}>{item}</ReactMarkdown></li>)}
                              </ul>
                          </CardContent>
                      </Card>
                       <Card className="border-blue-500/50">
                          <CardHeader>
                              <CardTitle className="text-blue-400">Opportunities</CardTitle>
                          </CardHeader>
                          <CardContent>
                              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                                {swot.opportunities.map(item => <li key={item}><ReactMarkdown components={{p: ({...props}) => <span className="text-sm" {...props} />}}>{item}</ReactMarkdown></li>)}
                              </ul>
                          </CardContent>
                      </Card>
                       <Card className="border-yellow-500/50">
                          <CardHeader>
                              <CardTitle className="text-yellow-400">Threats</CardTitle>
                          </CardHeader>
                          <CardContent>
                               <ul className="list-disc list-inside text-muted-foreground space-y-1">
                                {swot.threats.map(item => <li key={item}><ReactMarkdown components={{p: ({...props}) => <span className="text-sm" {...props} />}}>{item}</ReactMarkdown></li>)}
                              </ul>
                          </CardContent>
                      </Card>
                  </div>
              </div>
          </section>
      )}

      {/* Success Metrics */}
      {successMetrics && (
        <section className="py-16 bg-card/50">
          <div className="container">
            <div className='flex items-center gap-3 mb-12'>
              <BarChart2 className="w-8 h-8 text-primary"/>
              <h2 className="text-3xl font-bold tracking-tighter">Success Metrics</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {successMetrics.primary.map(metric => (
                <Card key={metric.title}>
                  <CardHeader><CardTitle>{metric.title}</CardTitle></CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-xl font-bold text-primary">{metric.target}</p>
                    <p className="text-sm text-muted-foreground">{metric.measurement}</p>
                    <p className="text-xs text-muted-foreground/80">{metric.why}</p>
                    {metric.current && <p className="text-xs text-muted-foreground/80">Baseline: {metric.current}</p>}
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              <Card>
                <CardHeader><CardTitle>Secondary Metrics</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  {successMetrics.secondary.map(metric => (
                    <div key={metric.title}>
                      <h4 className="font-semibold">{metric.title}</h4>
                      <p className="text-sm text-muted-foreground">Target: {metric.target}</p>
                      <p className="text-xs text-muted-foreground/80">{metric.why}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>Success Criteria Timeline</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  {successMetrics.timeline.map(item => (
                     <div key={item.title}>
                      <h4 className="font-semibold">{item.title}</h4>
                      <ul className="list-disc list-inside text-sm text-muted-foreground">
                        {item.tasks.map(task => <li key={task}>{task}</li>)}
                      </ul>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* Outcome & Impact */}
      {outcome && (
        <section className="py-16">
          <div className="container">
            <div className="flex items-center gap-3 mb-12">
              <Trophy className="w-8 h-8 text-primary" />
              <h2 className="text-3xl font-bold tracking-tighter">Outcome & Impact</h2>
            </div>
            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>Strategic Deliverables</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                  <Card>
                    <CardHeader><CardTitle className="text-lg">Comprehensive Product Roadmap</CardTitle></CardHeader>
                    <CardContent>
                      <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                        <li>User-centric feature prioritization</li>
                        <li>Phased implementation plan spanning 18 months</li>
                        <li>Clear success metrics and measurement framework</li>
                        <li>Resource requirements and team allocation</li>
                      </ul>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader><CardTitle className="text-lg">Feature Specifications</CardTitle></CardHeader>
                    <CardContent>
                      <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                        <li>Detailed wireframes and user flows</li>
                        <li>Technical requirements documentation</li>
                        <li>Design system integration guidelines</li>
                        <li>Implementation complexity assessment</li>
                      </ul>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader><CardTitle className="text-lg">Go-to-Market Strategy</CardTitle></CardHeader>
                    <CardContent>
                      <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                        <li>Phased rollout plan minimizing risk</li>
                        <li>User education and communication strategy</li>
                        <li>Creator partnership programs</li>
                        <li>Marketing and PR timeline</li>
                      </ul>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Anticipated Business Impact</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 pt-6">
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Engagement Improvements</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      <li>25% increase in average session duration (40 → 50 minutes)</li>
                      <li>18% reduction in between-video drop-offs</li>
                      <li>30% improvement in recommendation relevance scores</li>
                      <li>65% increase in "Continue Watching" feature usage</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Revenue Implications</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      <li>20% increase in ad impressions per session</li>
                      <li>Higher ad revenue without increased user acquisition costs</li>
                      <li>Potential Premium conversion uplift through feature gating</li>
                      <li>Improved creator satisfaction driving content quality</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Competitive Positioning</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      <li>Market-leading session duration metrics</li>
                      <li>Differentiation through seamless experience and personalization</li>
                      <li>Reduced churn to competitors like TikTok</li>
                      <li>Enhanced platform moat through switching costs</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">User Experience</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      <li>Reduced frustration and decision fatigue</li>
                      <li>Improved content discovery and satisfaction</li>
                      <li>Seamless cross-device experience</li>
                      <li>Greater control and transparency in recommendations</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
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

