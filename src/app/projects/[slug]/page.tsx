import { miniProjects } from '@/lib/data';
import { notFound } from 'next/navigation';
import { ProjectGuidance } from '@/components/projects/project-guidance';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';

export async function generateStaticParams() {
  return miniProjects.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = miniProjects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-primary/10 rounded-lg">
            <Lightbulb className="w-8 h-8 text-primary" />
        </div>
        <div>
            <h1 className="text-4xl font-bold tracking-tight font-headline">{project.title}</h1>
            <p className="text-lg text-muted-foreground mt-1">{project.description}</p>
        </div>
      </div>
      
      <Card>
        <CardHeader>
            <CardTitle>Project Brief</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="leading-relaxed">{project.details}</p>
        </CardContent>
      </Card>
      
      <ProjectGuidance project={project} />
    </div>
  );
}
