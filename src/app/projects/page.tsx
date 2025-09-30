"use client";

import { useState } from 'react';
import { CtaSection } from "@/components/cta-section";
import { PageHeaderSection } from "@/components/page-header-section";
import { ProjectCard } from "@/components/project-card";
import { PROJECTS_DATA } from "@/lib/constants";
import { Button } from '@/components/ui/button';
import type { Project } from '@/lib/types';
import { cn } from '@/lib/utils';
import { ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function ProjectsPage() {
  const [filter, setFilter] = useState<'All' | 'Academic' | 'Hackathon'>('All');

  const filteredProjects = PROJECTS_DATA.filter(p => filter === 'All' || p.category === filter);
  
  const categories: ('All' | 'Academic' | 'Hackathon')[] = ['All', 'Academic', 'Hackathon'];

  return (
    <>
      <PageHeaderSection
        title="My Projects"
        subtitle="A selection of my work, from academic deep-dives to fast-paced hackathons. Each project reflects my passion for solving complex problems with data and design."
      />

      {/* All Projects Section */}
      <section className="pb-16 md:pb-24">
        <div className="container">
          <div className="flex justify-center mb-8">
            <div className="bg-muted p-1 rounded-full flex gap-1">
              {categories.map(category => (
                <Button 
                  key={category}
                  variant={filter === category ? 'default' : 'ghost'}
                  onClick={() => setFilter(category)}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-sm font-medium",
                    filter === category ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-background/50 hover:text-foreground"
                  )}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map(project => (
              <div key={project.slug} className="group relative bg-card p-6 rounded-lg border border-transparent hover:border-primary transition-all">
                <div className="flex justify-between items-start mb-4">
                  <Badge variant={project.category === 'Hackathon' ? 'default' : 'secondary'}>{project.category}</Badge>
                  <a href={`/projects/${project.slug}`} className="text-muted-foreground group-hover:text-primary transition-colors">
                    <ArrowUpRight className="w-5 h-5"/>
                  </a>
                </div>
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 flex items-center gap-2">
                  <span>{project.duration}</span>
                </p>
                <p className="text-sm text-muted-foreground mb-6 h-20">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags?.map((tag, i) => (
                    <Badge key={i} variant="outline">{tag}</Badge>
                  ))}
                   {project.tags && project.tags.length > 2 && (
                    <Badge variant="outline">+1</Badge>
                  )}
                </div>
                 <div className="text-xs text-muted-foreground">
                  {project.tools}
                </div>
                <Link href={`/projects/${project.slug}`} className="absolute inset-0" aria-label={project.title} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Interested in My Approach?"
        description="Every project is a journey of discovery. If you're curious about my process or want to discuss a potential collaboration, I'd love to chat."
        primaryButtonText="Let's Talk"
        secondaryButtonText="View My Resume"
        secondaryButtonLink="https://drive.google.com/file/d/1mmVPWqlDcpKV84SFTg4xGeGkTbIJXCCU/view?usp=drive_link"
      />
    </>
  );
}
