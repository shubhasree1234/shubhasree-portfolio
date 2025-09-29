import { PageHeaderSection } from "@/components/page-header-section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SKILLS_DATA } from "@/lib/constants";
import { CtaSection } from "@/components/cta-section";

export default function SkillsPage() {
    return (
        <>
            <PageHeaderSection
                title="My Skills & Expertise"
                subtitle="The tools and methodologies I use to turn ideas into reality and data into decisions."
            />

            <section className="pb-16 md:pb-24">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {SKILLS_DATA.map((category) => (
                            <Card key={category.category}>
                                <CardHeader>
                                    <CardTitle>{category.category}</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {category.skills.map((skill) => (
                                        <div key={skill.name} className="flex items-center gap-3">
                                            <div className="bg-primary/10 p-2 rounded-md">
                                                <skill.icon className="w-5 h-5 text-primary" />
                                            </div>
                                            <span className="font-medium text-foreground/90">{skill.name}</span>
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            <CtaSection
                title="Let's Build Together"
                description="If my skills align with what you're looking for, I'd be excited to learn more about your project and how I can contribute."
                primaryButtonText="Contact Me"
                primaryButtonLink="/contact"
                secondaryButtonText="View My Experience"
                secondaryButtonLink="/experience"
            />
        </>
    )
}
