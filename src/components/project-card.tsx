import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Project } from '@/lib/types';
import { ArrowRight, Clock } from 'lucide-react';

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const projectImage = PlaceHolderImages.find(p => p.id === project.image);

  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <Card className="h-full overflow-hidden transition-all duration-300 hover:border-primary hover:shadow-lg hover:-translate-y-1">
        {projectImage && (
          <div className="aspect-video overflow-hidden">
            <Image
              src={projectImage.imageUrl}
              alt={project.title}
              data-ai-hint={projectImage.imageHint}
              width={600}
              height={400}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        )}
        <CardHeader>
          <div className="flex items-center justify-between mb-2">
            <Badge variant={project.category === 'Hackathon' ? 'default' : 'secondary'}>
              {project.category}
            </Badge>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              <span>{project.duration}</span>
            </div>
          </div>
          <CardTitle>{project.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>{project.description}</CardDescription>
        </CardContent>
        <CardFooter>
          <p className="text-sm font-medium text-primary flex items-center">
            View Case Study <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </p>
        </CardFooter>
      </Card>
    </Link>
  );
}
