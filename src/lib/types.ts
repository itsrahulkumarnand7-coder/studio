import type { LucideIcon } from 'lucide-react';

export interface Lesson {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: string[];
  category: 'Basics' | 'Loops' | 'OOP' | 'Advanced';
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface MiniProject {
  id: string;
  slug: string;
  title: string;
  description: string;
  details: string;
}

export interface UserStats {
  points: number;
  badges: { name: string; icon: LucideIcon }[];
  streak: number;
  progress: number;
}
