import { LessonCard } from '@/components/lessons/lesson-card';
import { lessons } from '@/lib/data';

export default function LessonsPage() {
  const categories = ['Basics', 'Loops', 'OOP', 'Advanced'];

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Lessons</h1>
        <p className="text-muted-foreground">
          Step-by-step lessons from Java basics to advanced topics.
        </p>
      </div>

      {categories.map((category) => {
        const categoryLessons = lessons.filter((l) => l.category === category);
        if (categoryLessons.length === 0) return null;

        return (
          <div key={category} className="space-y-4">
            <h2 className="text-2xl font-semibold font-headline">{category}</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {categoryLessons.map((lesson) => (
                <LessonCard key={lesson.id} lesson={lesson} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
