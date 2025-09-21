import type { Lesson, QuizQuestion, MiniProject, UserStats } from '@/lib/types';
import { Trophy, Star, Zap } from 'lucide-react';

export const userStats: UserStats = {
  points: 1250,
  badges: [
    { name: 'Java Initiate', icon: Star },
    { name: 'Loop Master', icon: Zap },
    { name: 'Project Pioneer', icon: Trophy },
  ],
  streak: 12,
  progress: 45,
};

export const lessons: Lesson[] = [
  {
    id: '1',
    slug: 'variables-and-data-types',
    title: 'Variables and Data Types',
    description: 'Learn the fundamentals of storing and using data in Java.',
    category: 'Basics',
    content: [
      "In Java, a variable is a container for storing data values. There are different types of variables, for example:",
      "`String` - stores text, such as 'Hello'. String values are surrounded by double quotes.",
      "`int` - stores integers (whole numbers), without decimals, such as 123 or -123.",
      "`float` - stores floating point numbers, with decimals, such as 19.99 or -19.99.",
      "`char` - stores single characters, such as 'a' or 'B'. Char values are surrounded by single quotes.",
      "`boolean` - stores values with two states: true or false.",
      "To create a variable, you must specify the type and assign it a value:",
      "```java\nint myNum = 5;\nfloat myFloatNum = 5.99f;\nchar myLetter = 'D';\nboolean myBool = true;\nString myText = \"Hello\";\n```",
    ],
  },
  {
    id: '2',
    slug: 'control-flow-if-else',
    title: 'Control Flow (if-else)',
    description: 'Understand how to make decisions in your code.',
    category: 'Basics',
    content: [
      "The `if` statement is used to specify a block of Java code to be executed if a condition is `true`.",
      "The `else` statement is used to specify a block of code to be executed if the condition is `false`.",
      "The `else if` statement is used to specify a new condition to test, if the first condition is `false`.",
      "Here's the basic syntax:",
      "```java\nif (condition1) {\n  // block of code to be executed if condition1 is true\n} else if (condition2) {\n  // block of code to be executed if the condition1 is false and condition2 is true\n} else {\n  // block of code to be executed if the condition1 is false and condition2 is false\n}\n```",
    ],
  },
  {
    id: '3',
    slug: 'for-loops',
    title: 'For Loops',
    description: 'Master the art of repeating tasks efficiently.',
    category: 'Loops',
    content: [
      "When you know exactly how many times you want to loop through a block of code, use the `for` loop instead of a `while` loop.",
      "Syntax:",
      "```java\nfor (statement 1; statement 2; statement 3) {\n  // code block to be executed\n}\n```",
      "**Statement 1** is executed (one time) before the execution of the code block.",
      "**Statement 2** defines the condition for executing the code block.",
      "**Statement 3** is executed (every time) after the code block has been executed.",
      "The example below will print the numbers 0 to 4:",
      "```java\nfor (int i = 0; i < 5; i++) {\n  System.out.println(i);\n}\n```",
    ],
  },
  {
    id: '4',
    slug: 'object-oriented-programming',
    title: 'Object-Oriented Programming (OOP)',
    description: 'Introduction to classes, objects, and OOP principles.',
    category: 'OOP',
    content: [
      "Object-Oriented Programming is a methodology or paradigm to design a program using classes and objects.",
      "It simplifies software development and maintenance by providing some concepts:",
      "`Class`: A blueprint for creating objects.",
      "`Object`: An instance of a class.",
      "`Inheritance`: A mechanism where a new class derives from an existing class.",
      "`Polymorphism`: The ability of an object to take on many forms.",
      "`Encapsulation`: The binding of data and the methods that manipulate them.",
      "Here is a simple class definition:",
      "```java\npublic class Car {\n  String color = \"red\";\n  int maxSpeed = 200;\n\n  public void drive() {\n    System.out.println(\"The car is driving.\");\n  }\n}\n```",
    ],
  },
];

export const quizzes: QuizQuestion[] = [
  {
    id: 1,
    question: 'Which data type is used to create a variable that should store text?',
    options: ['String', 'myString', 'Txt', 'string'],
    correctAnswer: 'String',
  },
  {
    id: 2,
    question: 'How do you create a variable with the numeric value 5?',
    options: ['num x = 5;', 'float x = 5;', 'x = 5;', 'int x = 5;'],
    correctAnswer: 'int x = 5;',
  },
  {
    id: 3,
    question: 'Which operator can be used to compare two values?',
    options: ['<>', '==', '=', '><'],
    correctAnswer: '==',
  },
  {
    id: 4,
    question: 'How do you start writing a for loop in Java?',
    options: ['for (i=0; i<5; i++)', 'for x in y:', 'for (i <= 5)', 'for i=0 to 5'],
    correctAnswer: 'for (i=0; i<5; i++)',
  },
  {
    id: 5,
    question: 'Which keyword is used to create a class in Java?',
    options: ['MyClass', 'class()', 'className', 'class'],
    correctAnswer: 'class',
  },
];

export const miniProjects: MiniProject[] = [
  {
    id: '1',
    slug: 'simple-calculator',
    title: 'Simple Calculator',
    description: 'Build a command-line calculator that can perform basic arithmetic.',
    details:
      'Create a Java application that takes two numbers and an operator (+, -, *, /) from the user and performs the corresponding calculation. The program should handle user input and print the result to the console.',
  },
  {
    id: '2',
    slug: 'to-do-list',
    title: 'To-Do List',
    description: 'Develop a simple application to manage a list of tasks.',
    details:
      'Design a command-line to-do list application. Users should be able to add tasks, view all tasks, and mark tasks as complete. Use an ArrayList to store the tasks.',
  },
];
