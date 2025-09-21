import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { MiniProject } from '@/lib/types';
import { ArrowRight, Lightbulb } from 'lucide-react';

interface ProjectCardProps {
  project: MiniProject;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.slug}`} className="group">
      <Card className="h-full flex flex-col transition-all duration-300 group-hover:border-primary group-hover:shadow-lg">
        <CardHeader className="flex-1">
            <Lightbulb className="w-8 h-8 text-primary mb-2" />
            <CardTitle>{project.title}</CardTitle>
            <CardDescription>{project.description}</CardDescription>
        </CardHeader>
        <div className="p-6 pt-0">
          <Button variant="link" as="span" className="p-0 h-auto">
            Start Project <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </Card>
    </Link>
  );
}
