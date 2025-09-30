import { CtaSection } from "@/components/cta-section";
import { PageHeaderSection } from "@/components/page-header-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EXPERIENCE_DATA } from "@/lib/constants";
import { Award, BrainCircuit, CheckCircle, Lightbulb, List, Tag } from "lucide-react";
import Link from "next/link";

const achievements = [
    { title: "GenAI Hackathon Winner", description: "Led a team to victory by developing a winning GTM strategy.", badge: "Winner" },
    { title: "Published Researcher", description: "Co-authored a study on online buying behavior, published in Springer.", badge: "Published" },
    { title: "Media Spend Influence", description: "Strategic insights influenced over $30M in media spend for CPG clients.", badge: "Impact" },
];

export default function ExperiencePage() {
    return (
        <>
            <PageHeaderSection 
                title="My Professional Journey"
                subtitle="From sales and marketing to leading data-driven decisions, my career has been a continuous path of growth and learning."
            />

            {/* Timeline Section */}
            <section className="pb-16 md:pb-24">
                <div className="container max-w-4xl mx-auto">
                    <div className="relative flex flex-col gap-12 before:content-[''] before:absolute before:inset-0 before:w-px before:bg-border before:mx-auto">
                        {EXPERIENCE_DATA.map((exp, index) => (
                            <div key={exp.company} className="relative">
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-1 h-3 w-3 rounded-full bg-primary"></div>
                                <Card className="md:w-[calc(50%-2rem)]" style={{ marginLeft: index % 2 === 0 ? 'auto' : '0', marginRight: index % 2 === 1 ? 'auto' : '0' }}>
                                    <CardHeader>
                                        <div className="flex justify-between items-start gap-4">
                                            <div>
                                                <CardTitle>{exp.role}</CardTitle>
                                                <p className="text-sm text-primary font-medium">{exp.company}</p>
                                            </div>
                                            <Badge variant="outline" className="whitespace-nowrap">{exp.period}</Badge>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex items-center gap-2 mb-4 text-muted-foreground">
                                          <List className="w-4 h-4"/>
                                          <h4 className="font-semibold text-foreground/90">Key Responsibilities</h4>
                                        </div>
                                        <ul className="space-y-2 list-disc list-inside text-sm text-muted-foreground">
                                            {exp.description.map(d => <li key={d}>{d}</li>)}
                                        </ul>
                                    </CardContent>
                                    {exp.skills && (
                                        <CardContent>
                                          <div className="flex items-center gap-2 mb-4 text-muted-foreground">
                                            <Tag className="w-4 h-4"/>
                                            <h4 className="font-semibold text-foreground/90">Skills</h4>
                                          </div>
                                          <div className="flex flex-wrap gap-2">
                                              {exp.skills.map(skill => (
                                                  <Badge key={skill} variant="secondary">{skill}</Badge>
                                              ))}
                                          </div>
                                        </CardContent>
                                    )}
                                </Card>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Achievements Section */}
            <section className="py-16 md:py-24 bg-card/50">
                <div className="container">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-12 text-center">Key Achievements</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {achievements.map(ach => (
                            <Card key={ach.title}>
                                <CardHeader>
                                    <div className="flex justify-between items-start">
                                        <Award className="w-8 h-8 text-primary" />
                                        <Badge>{ach.badge}</Badge>
                                    </div>
                                    <CardTitle className="pt-4">{ach.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">{ach.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Current Focus */}
            <section className="py-16 md:py-24">
                <div className="container">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-12 text-center">Current Focus & Interests</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-4">
                            <p className="text-muted-foreground leading-relaxed">I am committed to lifelong learning and staying at the forefront of technology and product innovation. My current efforts are concentrated on bridging the gap between advanced AI capabilities and user-friendly product experiences.</p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Card>
                                    <CardHeader className="flex-row items-center gap-3">
                                        <BrainCircuit className="w-6 h-6 text-primary"/>
                                        <CardTitle className="text-lg">Learning Goals</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <ul className="text-sm text-muted-foreground space-y-1">
                                            <li>Advanced LLM Applications</li>
                                            <li>Product Launch Strategy</li>
                                            <li>Scalable System Design</li>
                                        </ul>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex-row items-center gap-3">
                                        <Lightbulb className="w-6 h-6 text-primary"/>
                                        <CardTitle className="text-lg">Areas of Interest</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                         <ul className="text-sm text-muted-foreground space-y-1">
                                            <li>AI-native SaaS products</li>
                                            <li>Personalized EdTech</li>
                                            <li>Data Privacy in AI</li>
                                        </ul>
                                    </CardContent>
                                </Card>
                            </div>
                            <div className="flex gap-4 pt-4">
                                <Button asChild><Link href="/projects">See My Work</Link></Button>
                                <Button variant="outline" asChild><Link href="/contact">Let's Connect</Link></Button>
                            </div>
                        </div>
                        <div className="h-full">
                            <Card className="bg-primary/10 text-center h-full flex flex-col justify-center">
                                <CardContent className="pt-6">
                                    <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4"/>
                                    <h3 className="text-2xl font-bold mb-2">Open to Collaboration</h3>
                                    <p className="text-muted-foreground">Actively seeking new challenges and opportunities where I can apply my skills in data science and product management to create meaningful impact.</p>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            <CtaSection />
        </>
    );
}
