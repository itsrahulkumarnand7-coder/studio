import { ProjectCard } from '@/components/projects/project-card';
import { miniProjects } from '@/lib/data';

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Mini Projects</h1>
        <p className="text-muted-foreground">
          Apply your knowledge by building small, guided applications.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {miniProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
