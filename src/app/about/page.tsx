import { CtaSection } from "@/components/cta-section";
import { PageHeaderSection } from "@/components/page-header-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const quickStats = [
  { label: "Experience", value: "5.5+ Years" },
  { label: "Based In", value: "Bengaluru, India" },
  { label: "Focus", value: "Product & Data" },
  { label: "Passion", value: "Generative AI" },
];

const interests = [
  { title: "Solo Traveling", imageId: "interest-one" },
  { title: "Painting", imageId: "interest-two" },
  { title: "Cooking", imageId: "interest-three" },
  { title: "Reading", imageId: "interest-four" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeaderSection
        title="About Me"
        subtitle="Bridging the gap between data insights and impactful products."
      />

      {/* Main Content Section */}
      <section className="pb-16 md:pb-24">
        <div className="container grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: Professional Background */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">What I Do</h3>
              <p className="text-muted-foreground leading-relaxed">
                As a Decision Scientist at Fractal Analytics, I specialize in leveraging data to drive strategic business outcomes, particularly within the CPG industry. My work involves transforming complex datasets into clear, actionable insights that have influenced over $30M in media spend. I am deeply involved in the entire data lifecycle, from analysis and modeling to creating compelling narratives that guide executive-level decisions.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">My Approach</h3>
              <p className="text-muted-foreground leading-relaxed">
                I believe in a holistic approach that combines analytical rigor with creative problem-solving. My process starts with a deep dive into the user and the market landscape. By blending quantitative data with qualitative user research, I identify unmet needs and opportunities for innovation. My goal is always to build products that are not only data-informed but also intuitive, user-friendly, and aligned with business objectives.
              </p>
            </div>
             <div>
              <h3 className="text-2xl font-bold mb-4">Industries</h3>
               <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">CPG & Retail</Badge>
                    <Badge variant="secondary">FinTech</Badge>
                    <Badge variant="secondary">EdTech</Badge>
                    <Badge variant="secondary">B2B SaaS</Badge>
               </div>
            </div>
          </div>

          {/* Right Column: Quick Stats & Current Focus */}
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {quickStats.map(stat => (
                    <li key={stat.label} className="flex justify-between text-sm">
                      <span className="font-medium">{stat.label}:</span>
                      <span className="text-muted-foreground">{stat.value}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Current Focus</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  I am currently deepening my expertise in Generative AI, exploring its applications in product development and personalization. I am also focused on honing my skills in creating and managing product roadmaps from concept to launch.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Outside Work Section */}
      <section className="py-16 md:py-24 bg-card/50">
          <div className="container">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-12 text-center">Outside of Work</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {interests.map(interest => {
                      const image = PlaceHolderImages.find(p => p.id === interest.imageId);
                      return (
                          <Card key={interest.title} className="overflow-hidden">
                              {image && (
                                <Image 
                                    src={image.imageUrl}
                                    alt={interest.title}
                                    data-ai-hint={image.imageHint}
                                    width={400}
                                    height={300}
                                    className="w-full h-48 object-cover"
                                />
                              )}
                              <CardHeader>
                                  <CardTitle>{interest.title}</CardTitle>
                              </CardHeader>
                          </Card>
                      )
                  })}
              </div>
          </div>
      </section>

      <CtaSection />
    </>
  );
}
