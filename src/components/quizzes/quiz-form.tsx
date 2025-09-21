'use client';

import { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { quizzes } from '@/lib/data';
import { CheckCircle, XCircle, Award, RefreshCw } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export function QuizForm() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = quizzes[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quizzes.length) * 100;

  const handleCheckAnswer = () => {
    if (!selectedAnswer) return;
    setIsAnswered(true);
    if (selectedAnswer === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    setIsAnswered(false);
    setSelectedAnswer(null);
    if (currentQuestionIndex < quizzes.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setIsAnswered(false);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader className="items-center">
          <Award className="w-16 h-16 text-primary" />
          <CardTitle className="text-2xl text-center">Quiz Completed!</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-4xl font-bold">
            {score} / {quizzes.length}
          </p>
          <p className="text-muted-foreground mt-2">You did great! Keep learning and practicing.</p>
        </CardContent>
        <CardFooter className="justify-center">
          <Button onClick={handleRestart}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Try Again
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <Progress value={progress} className="mb-4" />
        <CardTitle>
          {currentQuestionIndex + 1}. {currentQuestion.question}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup
          value={selectedAnswer || ''}
          onValueChange={setSelectedAnswer}
          disabled={isAnswered}
        >
          {currentQuestion.options.map((option) => {
            const isCorrect = option === currentQuestion.correctAnswer;
            const isSelected = option === selectedAnswer;
            return (
              <Label
                key={option}
                className={`flex items-center p-4 rounded-md border transition-colors ${
                  isAnswered && isCorrect
                    ? 'bg-green-100 dark:bg-green-900 border-green-500'
                    : isAnswered && isSelected && !isCorrect
                    ? 'bg-red-100 dark:bg-red-900 border-red-500'
                    : 'hover:bg-accent'
                }`}
              >
                <RadioGroupItem value={option} id={option} className="mr-3" />
                <span>{option}</span>
                {isAnswered && isCorrect && <CheckCircle className="ml-auto text-green-500" />}
                {isAnswered && isSelected && !isCorrect && <XCircle className="ml-auto text-red-500" />}
              </Label>
            );
          })}
        </RadioGroup>
      </CardContent>
      <CardFooter>
        {isAnswered ? (
          <Button onClick={handleNextQuestion} className="w-full">
            {currentQuestionIndex < quizzes.length - 1 ? 'Next Question' : 'Finish Quiz'}
          </Button>
        ) : (
          <Button onClick={handleCheckAnswer} className="w-full" disabled={!selectedAnswer}>
            Check Answer
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
