

import { CtaSection } from "@/components/cta-section";
import { PageHeaderSection } from "@/components/page-header-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CERTIFICATIONS_DATA, EDUCATION_DATA, RESEARCH_PUBLICATION } from "@/lib/constants";
import { ArrowUpRight, BookOpen, Check, GraduationCap, LinkIcon, Calendar, Code, Laptop } from "lucide-react";
import Link from "next/link";

export default function EducationPage() {
    return (
        <>
            <PageHeaderSection 
                title="Education & Learning"
                subtitle="My academic foundation and continuous pursuit of knowledge in the fields of business, data, and product."
            />

            {/* Formal Education */}
            <section className="pb-16 md:pb-24">
                <div className="container">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-12 text-center">Formal Education</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {EDUCATION_DATA.map(edu => {
                            const [degree, specialization] = edu.degree.split(' in ');
                            return (
                                <div key={edu.degree} className="border rounded-lg p-6 flex flex-col h-full">
                                    <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4 mb-6">
                                        <div>
                                            <h3 className="text-xl font-bold">{degree}</h3>
                                            {specialization && <p className="text-primary font-semibold whitespace-nowrap">{specialization}</p>}
                                            <p className="text-muted-foreground mt-1 whitespace-pre-wrap">{edu.institution}</p>
                                        </div>
                                        <Badge variant="outline" className="whitespace-nowrap">{edu.period}</Badge>
                                    </div>
                                    <div className="mb-6 flex-grow">
                                        <h4 className="font-semibold text-sm mb-3">Topics Covered:</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {edu.description.split(' | ').filter(topic => topic).map(topic => (
                                                <Badge key={topic} variant="secondary">{topic.trim()}</Badge>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <Button variant="outline" size="sm" asChild>
                                            <a href={edu.url} target="_blank" rel="noopener noreferrer">
                                                <LinkIcon className="mr-2 h-4 w-4" /> View Certificate
                                            </a>
                                        </Button>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Certifications */}
             <section className="py-16 md:py-24 bg-card/50">
                <div className="container">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-12 text-center">Certifications & Fellowships</h2>
                    <div className="space-y-8 max-w-6xl mx-auto">
                        {CERTIFICATIONS_DATA.map(cert => (
                            <Card key={cert.name} className="border">
                                <CardHeader>
                                    <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4">
                                        <div className="flex-grow">
                                            <CardTitle className="text-xl">{cert.name}</CardTitle>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-muted-foreground whitespace-nowrap">
                                          <Calendar className="w-4 h-4"/>
                                          <span>{cert.period}</span>
                                        </div>
                                    </div>
                                    <CardDescription>{cert.issuer}</CardDescription>
                                </CardHeader>
                                <CardContent className="flex-grow space-y-4">
                                    <p className='text-sm text-muted-foreground'>{cert.description}</p>
                                    
                                    {cert.topics && cert.topics.length > 0 && (
                                      <div>
                                        <h4 className="font-semibold text-sm mb-2">Topics Covered:</h4>
                                        <div className="flex flex-wrap gap-2">
                                          {cert.topics.map(topic => <Badge key={topic} variant="secondary">{topic}</Badge>)}
                                        </div>
                                      </div>
                                    )}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                                      {cert.programmingLanguages && cert.programmingLanguages.length > 0 && (
                                        <div>
                                          <h4 className="font-semibold text-sm mb-2 flex items-center gap-2"><Code className="w-4 h-4"/>Programming Languages:</h4>
                                          <div className="flex flex-wrap gap-2">
                                            {cert.programmingLanguages.map(lang => <Badge key={lang} variant="outline">{lang}</Badge>)}
                                          </div>
                                        </div>
                                      )}
                                      {cert.visualizationTools && cert.visualizationTools.length > 0 && (
                                        <div>
                                          <h4 className="font-semibold text-sm mb-2 flex items-center gap-2"><Laptop className="w-4 h-4"/>Visualization Tools:</h4>
                                          <div className="flex flex-wrap gap-2">
                                            {cert.visualizationTools.map(tool => <Badge key={tool} variant="outline">{tool}</Badge>)}
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                </CardContent>
                                <CardContent>
                                     <Button variant="default" size="sm" asChild>
                                        <a href={cert.url} target="_blank" rel="noopener noreferrer">
                                            Verify <ArrowUpRight className="ml-2 h-4 w-4" />
                                        </a>
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Research */}
            <section className="py-16 md:py-24">
                <div className="container">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-12 text-center">Research Publication</h2>
                    <div className="max-w-4xl mx-auto">
                        <Card>
                            <CardHeader>
                                <CardTitle>{RESEARCH_PUBLICATION.title}</CardTitle>
                                <CardDescription className="text-primary pt-2">{RESEARCH_PUBLICATION.journal}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                            <p className="text-sm text-muted-foreground">{RESEARCH_PUBLICATION.description}</p>
                            <div>
                                    <h3 className="font-semibold mb-2">Citation</h3>
                                    <blockquote className="border-l-2 pl-4 italic text-muted-foreground text-sm">
                                        {RESEARCH_PUBLICATION.citation}
                                    </blockquote>
                            </div>
                            </CardContent>
                            <CardContent className="flex items-center gap-4">
                                <Button variant="default" asChild>
                                    <a href={RESEARCH_PUBLICATION.url} target="_blank" rel="noopener noreferrer">
                                        Read Publication <ArrowUpRight className="ml-2 h-4 w-4" />
                                    </a>
                                </Button>
                                {RESEARCH_PUBLICATION.peerReviewed && (
                                    <Badge variant="outline">Peer Reviewed</Badge>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
            
            <CtaSection
              title="Curious about my skills?"
              description="My education is the foundation, but my skills are where the action happens. Explore the tools and technologies I use to build and analyze."
              primaryButtonText="View My Skills"
              primaryButtonLink="/skills"
              secondaryButtonText="Get In Touch"
              secondaryButtonLink="/contact"
            />
        </>
    )
}
