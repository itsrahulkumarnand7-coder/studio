import { lessons } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LessonAudioPlayer } from '@/components/lessons/lesson-audio-player';

export async function generateStaticParams() {
  return lessons.map((lesson) => ({
    slug: lesson.slug,
  }));
}

export default function LessonDetailPage({ params }: { params: { slug: string } }) {
  const lesson = lessons.find((l) => l.slug === params.slug);

  if (!lesson) {
    notFound();
  }

  const lessonText = lesson.content.filter(p => !p.startsWith('```java')).join('\n\n');

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Badge variant="secondary" className="mb-2">{lesson.category}</Badge>
        <h1 className="text-4xl font-bold tracking-tight font-headline">{lesson.title}</h1>
        <p className="text-lg text-muted-foreground mt-2">{lesson.description}</p>
      </div>

      <LessonAudioPlayer lessonText={lessonText} />

      <Card>
        <CardContent className="p-6 space-y-4">
          {lesson.content.map((paragraph, index) => {
            if (paragraph.startsWith('```java')) {
              const code = paragraph.replace(/```java\n|```/g, '');
              return (
                <pre key={index} className="bg-muted rounded-md p-4 overflow-x-auto">
                  <code className="font-code text-sm text-muted-foreground">{code}</code>
                </pre>
              );
            }
            return (
              <p key={index} className="leading-relaxed">
                {paragraph}
              </p>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
