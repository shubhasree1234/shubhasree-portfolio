import { CtaSection } from "@/components/cta-section";
import { PageHeaderSection } from "@/components/page-header-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CERTIFICATIONS_DATA, EDUCATION_DATA, RESEARCH_PUBLICATION } from "@/lib/constants";
import { ArrowUpRight, BookOpen, Check, GraduationCap, LinkIcon } from "lucide-react";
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
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {EDUCATION_DATA.map(edu => (
                            <Card key={edu.degree} className="flex flex-col">
                                <CardHeader>
                                    <GraduationCap className="w-8 h-8 text-primary mb-4" />
                                    <CardTitle>{edu.degree}</CardTitle>
                                    <CardDescription>{edu.institution}</CardDescription>
                                    <p className="text-xs text-muted-foreground pt-1">{edu.period}</p>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <h4 className="font-semibold text-sm mb-3">Topics Covered:</h4>
                                    <div className="grid grid-cols-2 gap-2">
                                        {edu.description.split(' | ').filter(topic => topic).map(topic => (
                                            <Badge key={topic} variant="secondary" className="text-center justify-center">{topic.trim()}</Badge>
                                        ))}
                                    </div>
                                </CardContent>
                                <CardContent>
                                    <Button variant="outline" size="sm" asChild>
                                        <a href={edu.url} target="_blank" rel="noopener noreferrer">
                                            View Certificate <ArrowUpRight className="ml-2 h-4 w-4" />
                                        </a>
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Certifications */}
             <section className="py-16 md:py-24 bg-card/50">
                <div className="container">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-12 text-center">Certifications & Fellowships</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {CERTIFICATIONS_DATA.map(cert => (
                            <Card key={cert.name}>
                                <CardHeader>
                                    <div className="flex items-center gap-2 mb-2">
                                        <Check className="w-5 h-5 text-green-500" />
                                        <Badge variant="secondary">Verified</Badge>
                                    </div>
                                    <CardTitle>{cert.name}</CardTitle>
                                    <CardDescription>Issued by {cert.issuer}</CardDescription>
                                </CardHeader>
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
                <div className="container max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-12 text-center">Research Publication</h2>
                    <Card>
                        <CardHeader>
                            <BookOpen className="w-8 h-8 text-primary mb-4" />
                            <CardTitle>{RESEARCH_PUBLICATION.title}</CardTitle>
                            <CardDescription>Published in {RESEARCH_PUBLICATION.journal}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <blockquote className="border-l-2 pl-4 italic text-muted-foreground">
                                {RESEARCH_PUBLICATION.citation}
                            </blockquote>
                        </CardContent>
                        <CardContent>
                            <Button variant="link" asChild>
                                <a href={RESEARCH_PUBLICATION.url} target="_blank" rel="noopener noreferrer">
                                    Read Paper <LinkIcon className="ml-2 h-4 w-4" />
                                </a>
                            </Button>
                        </CardContent>
                    </Card>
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
