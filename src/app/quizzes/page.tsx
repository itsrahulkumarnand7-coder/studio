import { QuizForm } from '@/components/quizzes/quiz-form';

export default function QuizzesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Daily Quiz</h1>
        <p className="text-muted-foreground">Test your knowledge with a short 5-question quiz.</p>
      </div>
      <QuizForm />
    </div>
  );
}
